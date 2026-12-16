package com.asbily.runner

import android.app.Activity
import android.content.Context
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.webkit.WebView
import android.widget.FrameLayout
import com.unity3d.ads.IUnityAdsInitializationListener
import com.unity3d.ads.IUnityAdsLoadListener
import com.unity3d.ads.IUnityAdsShowListener
import com.unity3d.ads.UnityAds
import com.unity3d.ads.UnityAdsLoadOptions
import com.unity3d.ads.UnityAdsShowOptions
import com.unity3d.services.banners.BannerErrorInfo
import com.unity3d.services.banners.BannerView
import com.unity3d.services.banners.UnityBannerSize
import org.json.JSONObject

class UnityAdsManager(
    private val activity: Activity,
    private val webView: WebView,
    private val bannerContainer: FrameLayout
) {
    private val mainHandler = Handler(Looper.getMainLooper())

    private var isInitializing = false
    private var isInitialized = false
    private var isDestroyed = false

    private var currentScreen = "loading"

    private var bannerView: BannerView? = null
    private var isBannerLoaded = false
    private var isBannerLoading = false
    private var bannerRetryCount = 0

    private var isRewardedReady = false
    private var isRewardedLoading = false
    private var rewardedRetryCount = 0

    private var isInterstitialReady = false
    private var isInterstitialLoading = false
    private var interstitialRetryCount = 0

    private var isFullScreenShowing = false
    private var lastPassiveInterstitialMs = 0L
    private var passiveGameOverCounter = 0

    private val bannerRetryRunnable = Runnable { loadBanner() }
    private val rewardedRetryRunnable = Runnable { loadRewarded() }
    private val interstitialRetryRunnable = Runnable { loadInterstitial() }
    private val initRetryRunnable = Runnable { initialize() }
    private val fullScreenWatchdogRunnable = Runnable {
        if (isFullScreenShowing) {
            isFullScreenShowing = false
            notifyFullScreenResult(
                granted = false,
                message = "",
                useFallback = true
            )
        }
    }

    companion object {
        private const val PASSIVE_INTERSTITIAL_COOLDOWN_MS = 120_000L
        private const val PASSIVE_GAME_OVER_FREQUENCY = 3
        private const val MAX_FAST_RETRY = 3
        private const val SLOW_RECOVERY_RETRY_MS = 45_000L
        private const val FULLSCREEN_WATCHDOG_MS = 90_000L
    }

    private fun isNetworkAvailable(): Boolean {
        return try {
            val cm = activity.getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager ?: return true
            val network = cm.activeNetwork ?: return false
            val caps = cm.getNetworkCapabilities(network) ?: return false
            caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
        } catch (_: Exception) {
            true
        }
    }

    fun onConnectivityChanged(online: Boolean) {
        mainHandler.post {
            if (isDestroyed) return@post
            if (!online) {
                mainHandler.removeCallbacks(initRetryRunnable)
                mainHandler.removeCallbacks(bannerRetryRunnable)
                mainHandler.removeCallbacks(rewardedRetryRunnable)
                mainHandler.removeCallbacks(interstitialRetryRunnable)
                isBannerLoading = false
                isRewardedLoading = false
                isInterstitialLoading = false
                updateBannerVisibility()
                return@post
            }
            if (!isInitialized) {
                initialize()
            } else {
                if (shouldShowBannerForScreen(currentScreen) && !isBannerLoaded && !isBannerLoading) {
                    bannerRetryCount = 0
                    loadBanner()
                }
                if (!isRewardedReady && !isRewardedLoading) {
                    rewardedRetryCount = 0
                    loadRewarded()
                }
                if (!isInterstitialReady && !isInterstitialLoading) {
                    interstitialRetryCount = 0
                    loadInterstitial()
                }
            }
        }
    }

    fun initialize() {
        if (isDestroyed || isInitialized || isInitializing || !isNetworkAvailable()) return
        mainHandler.removeCallbacks(initRetryRunnable)
        if (UnityAds.isInitialized) {
            isInitialized = true
            preloadAll()
            return
        }
        isInitializing = true
        UnityAds.initialize(
            activity.applicationContext,
            BuildConfig.UNITY_GAME_ID,
            BuildConfig.UNITY_TEST_MODE,
            object : IUnityAdsInitializationListener {
                override fun onInitializationComplete() {
                    mainHandler.post {
                        if (isDestroyed) return@post
                        isInitializing = false
                        isInitialized = true
                        preloadAll()
                    }
                }

                override fun onInitializationFailed(
                    error: UnityAds.UnityAdsInitializationError,
                    message: String
                ) {
                    mainHandler.post {
                        if (isDestroyed) return@post
                        isInitializing = false
                        isInitialized = false
                        updateBannerVisibility()
                        if (isNetworkAvailable()) {
                            mainHandler.removeCallbacks(initRetryRunnable)
                            mainHandler.postDelayed(initRetryRunnable, 8_000L)
                        }
                    }
                }
            }
        )
    }

    private fun dpToPx(dp: Int): Int {
        return Math.round(dp * activity.resources.displayMetrics.density)
    }

    private fun preloadAll() {
        loadBanner()
        loadRewarded()
        loadInterstitial()
    }

    fun onScreenChanged(screen: String) {
        mainHandler.post {
            if (isDestroyed) return@post
            currentScreen = screen
            updateBannerVisibility()
            if (shouldShowBannerForScreen(screen)) {
                if (!isInitialized) {
                    initialize()
                } else if (!isBannerLoaded && !isBannerLoading) {
                    bannerRetryCount = 0
                    loadBanner()
                }
            }
            if (isInitialized && !isRewardedReady && !isRewardedLoading) {
                rewardedRetryCount = 0
                loadRewarded()
            }
            if (isInitialized && !isInterstitialReady && !isInterstitialLoading) {
                interstitialRetryCount = 0
                loadInterstitial()
            }
        }
    }

    fun isBannerActive(): Boolean {
        return isBannerLoaded && shouldShowBannerForScreen(currentScreen)
    }

    fun isFullScreenAdReady(): Boolean {
        return isRewardedReady || isInterstitialReady
    }

    private fun shouldShowBannerForScreen(screen: String): Boolean {
        return screen == "home" || screen == "pause" || screen == "gameover" || screen == "modal"
    }

    private fun updateBannerVisibility() {
        val visible = isBannerLoaded && shouldShowBannerForScreen(currentScreen)
        bannerContainer.visibility = if (visible) View.VISIBLE else View.GONE
        notifyBannerStateToJs(visible)
    }

    private fun loadBanner() {
        if (isDestroyed || !isInitialized || isBannerLoaded || isBannerLoading || !isNetworkAvailable()) return
        mainHandler.removeCallbacks(bannerRetryRunnable)
        isBannerLoading = true
        bannerView?.destroy()
        bannerContainer.removeAllViews()

        val view = BannerView(activity, BuildConfig.UNITY_BANNER_ID, UnityBannerSize(320, 50))
        view.listener = object : BannerView.IListener {
            override fun onBannerLoaded(loadedView: BannerView) {
                mainHandler.post {
                    if (isDestroyed) return@post
                    isBannerLoading = false
                    isBannerLoaded = true
                    bannerRetryCount = 0
                    val lp = FrameLayout.LayoutParams(
                        dpToPx(320),
                        dpToPx(50)
                    ).apply {
                        gravity = Gravity.CENTER
                    }
                    bannerContainer.minimumHeight = dpToPx(50)
                    bannerContainer.removeAllViews()
                    bannerContainer.addView(loadedView, lp)
                    bannerContainer.requestLayout()
                    updateBannerVisibility()
                }
            }

            override fun onBannerFailedToLoad(failedView: BannerView, errorInfo: BannerErrorInfo) {
                mainHandler.post {
                    if (isDestroyed) return@post
                    isBannerLoading = false
                    isBannerLoaded = false
                    updateBannerVisibility()
                    if (isNetworkAvailable()) {
                        mainHandler.removeCallbacks(bannerRetryRunnable)
                        val delayMs = if (bannerRetryCount < MAX_FAST_RETRY) {
                            bannerRetryCount++
                            bannerRetryCount * 8_000L
                        } else {
                            SLOW_RECOVERY_RETRY_MS
                        }
                        mainHandler.postDelayed(bannerRetryRunnable, delayMs)
                    }
                }
            }

            override fun onBannerClick(clickedView: BannerView) {}

            override fun onBannerShown(shownView: BannerView) {}

            @Deprecated("Deprecated in Unity Ads SDK")
            override fun onBannerLeftApplication(leftView: BannerView) {}
        }
        bannerView = view
        view.load()
    }

    private fun loadRewarded() {
        if (isDestroyed || !isInitialized || isRewardedReady || isRewardedLoading || !isNetworkAvailable()) return
        mainHandler.removeCallbacks(rewardedRetryRunnable)
        isRewardedLoading = true
        UnityAds.load(
            BuildConfig.UNITY_REWARDED_ID,
            UnityAdsLoadOptions(),
            object : IUnityAdsLoadListener {
                override fun onUnityAdsAdLoaded(placementId: String) {
                    mainHandler.post {
                        if (isDestroyed) return@post
                        isRewardedLoading = false
                        isRewardedReady = true
                        rewardedRetryCount = 0
                    }
                }

                override fun onUnityAdsFailedToLoad(
                    placementId: String,
                    error: UnityAds.UnityAdsLoadError,
                    message: String
                ) {
                    mainHandler.post {
                        if (isDestroyed) return@post
                        isRewardedLoading = false
                        isRewardedReady = false
                        if (isNetworkAvailable()) {
                            mainHandler.removeCallbacks(rewardedRetryRunnable)
                            val delayMs = if (rewardedRetryCount < MAX_FAST_RETRY) {
                                rewardedRetryCount++
                                rewardedRetryCount * 6_000L
                            } else {
                                SLOW_RECOVERY_RETRY_MS
                            }
                            mainHandler.postDelayed(rewardedRetryRunnable, delayMs)
                        }
                    }
                }
            }
        )
    }

    private fun loadInterstitial() {
        if (isDestroyed || !isInitialized || isInterstitialReady || isInterstitialLoading || !isNetworkAvailable()) return
        mainHandler.removeCallbacks(interstitialRetryRunnable)
        isInterstitialLoading = true
        UnityAds.load(
            BuildConfig.UNITY_INTERSTITIAL_ID,
            UnityAdsLoadOptions(),
            object : IUnityAdsLoadListener {
                override fun onUnityAdsAdLoaded(placementId: String) {
                    mainHandler.post {
                        if (isDestroyed) return@post
                        isInterstitialLoading = false
                        isInterstitialReady = true
                        interstitialRetryCount = 0
                    }
                }

                override fun onUnityAdsFailedToLoad(
                    placementId: String,
                    error: UnityAds.UnityAdsLoadError,
                    message: String
                ) {
                    mainHandler.post {
                        if (isDestroyed) return@post
                        isInterstitialLoading = false
                        isInterstitialReady = false
                        if (isNetworkAvailable()) {
                            mainHandler.removeCallbacks(interstitialRetryRunnable)
                            val delayMs = if (interstitialRetryCount < MAX_FAST_RETRY) {
                                interstitialRetryCount++
                                interstitialRetryCount * 8_000L
                            } else {
                                SLOW_RECOVERY_RETRY_MS
                            }
                            mainHandler.postDelayed(interstitialRetryRunnable, delayMs)
                        }
                    }
                }
            }
        )
    }

    private fun clearFullScreenShowing() {
        mainHandler.removeCallbacks(fullScreenWatchdogRunnable)
        isFullScreenShowing = false
    }

    private fun armFullScreenWatchdog() {
        mainHandler.removeCallbacks(fullScreenWatchdogRunnable)
        mainHandler.postDelayed(fullScreenWatchdogRunnable, FULLSCREEN_WATCHDOG_MS)
    }

    fun showFullScreenGiftAd() {
        mainHandler.post {
            if (isDestroyed) return@post
            if (isFullScreenShowing) {
                notifyFullScreenResult(
                    granted = false,
                    message = "Ad is already open. Please finish it first.",
                    useFallback = false
                )
                return@post
            }

            if (!isInitialized) {
                initialize()
                notifyFullScreenResult(granted = false, message = "", useFallback = true)
                return@post
            }

            if (isRewardedReady) {
                isRewardedReady = false
                isFullScreenShowing = true
                armFullScreenWatchdog()
                UnityAds.show(
                    activity,
                    BuildConfig.UNITY_REWARDED_ID,
                    UnityAdsShowOptions(),
                    object : IUnityAdsShowListener {
                        override fun onUnityAdsShowStart(placementId: String) {}
                        override fun onUnityAdsShowClick(placementId: String) {}

                        override fun onUnityAdsShowComplete(
                            placementId: String,
                            state: UnityAds.UnityAdsShowCompletionState
                        ) {
                            mainHandler.post {
                                clearFullScreenShowing()
                                lastPassiveInterstitialMs = System.currentTimeMillis()
                                rewardedRetryCount = 0
                                loadRewarded()
                                if (state == UnityAds.UnityAdsShowCompletionState.COMPLETED) {
                                    notifyFullScreenResult(
                                        granted = true,
                                        message = "Reward unlocked!",
                                        useFallback = false
                                    )
                                } else {
                                    notifyFullScreenResult(
                                        granted = false,
                                        message = "Please watch the full ad to claim your coins or gift.",
                                        useFallback = false
                                    )
                                }
                            }
                        }

                        override fun onUnityAdsShowFailure(
                            placementId: String,
                            error: UnityAds.UnityAdsShowError,
                            message: String
                        ) {
                            mainHandler.post {
                                clearFullScreenShowing()
                                rewardedRetryCount = 0
                                loadRewarded()
                                if (isInterstitialReady) {
                                    showInterstitialForGift()
                                } else {
                                    notifyFullScreenResult(granted = false, message = "", useFallback = true)
                                }
                            }
                        }
                    }
                )
                return@post
            }

            if (isInterstitialReady) {
                showInterstitialForGift()
                return@post
            }

            rewardedRetryCount = 0
            interstitialRetryCount = 0
            loadRewarded()
            loadInterstitial()
            notifyFullScreenResult(granted = false, message = "", useFallback = true)
        }
    }

    private fun showInterstitialForGift() {
        if (isDestroyed || isFullScreenShowing || !isInterstitialReady) {
            notifyFullScreenResult(granted = false, message = "", useFallback = true)
            return
        }
        isInterstitialReady = false
        isFullScreenShowing = true
        armFullScreenWatchdog()
        UnityAds.show(
            activity,
            BuildConfig.UNITY_INTERSTITIAL_ID,
            UnityAdsShowOptions(),
            object : IUnityAdsShowListener {
                override fun onUnityAdsShowStart(placementId: String) {}
                override fun onUnityAdsShowClick(placementId: String) {}

                override fun onUnityAdsShowComplete(
                    placementId: String,
                    state: UnityAds.UnityAdsShowCompletionState
                ) {
                    mainHandler.post {
                        clearFullScreenShowing()
                        lastPassiveInterstitialMs = System.currentTimeMillis()
                        interstitialRetryCount = 0
                        rewardedRetryCount = 0
                        loadInterstitial()
                        loadRewarded()
                        notifyFullScreenResult(
                            granted = true,
                            message = "Reward unlocked!",
                            useFallback = false
                        )
                    }
                }

                override fun onUnityAdsShowFailure(
                    placementId: String,
                    error: UnityAds.UnityAdsShowError,
                    message: String
                ) {
                    mainHandler.post {
                        clearFullScreenShowing()
                        interstitialRetryCount = 0
                        loadInterstitial()
                        notifyFullScreenResult(granted = false, message = "", useFallback = true)
                    }
                }
            }
        )
    }

    fun onGameOver(level: Int) {
        mainHandler.post {
            if (isDestroyed || currentScreen != "gameover") return@post
            passiveGameOverCounter++
            if (passiveGameOverCounter < PASSIVE_GAME_OVER_FREQUENCY) return@post
            showPassiveInterstitialIfEligible()
        }
    }

    fun onLevelComplete(level: Int, completedLevels: Int) {
        mainHandler.post {
            if (isDestroyed || currentScreen != "gameover") return@post
            passiveGameOverCounter++
            if (completedLevels <= 0 || passiveGameOverCounter < 2) return@post
            showPassiveInterstitialIfEligible()
        }
    }

    private fun showPassiveInterstitialIfEligible() {
        if (isDestroyed || !isInitialized || isFullScreenShowing || !isInterstitialReady) return
        val now = System.currentTimeMillis()
        if (now - lastPassiveInterstitialMs < PASSIVE_INTERSTITIAL_COOLDOWN_MS) return

        passiveGameOverCounter = 0
        isInterstitialReady = false
        isFullScreenShowing = true
        armFullScreenWatchdog()
        UnityAds.show(
            activity,
            BuildConfig.UNITY_INTERSTITIAL_ID,
            UnityAdsShowOptions(),
            object : IUnityAdsShowListener {
                override fun onUnityAdsShowStart(placementId: String) {}
                override fun onUnityAdsShowClick(placementId: String) {}

                override fun onUnityAdsShowComplete(
                    placementId: String,
                    state: UnityAds.UnityAdsShowCompletionState
                ) {
                    mainHandler.post {
                        clearFullScreenShowing()
                        lastPassiveInterstitialMs = System.currentTimeMillis()
                        interstitialRetryCount = 0
                        loadInterstitial()
                    }
                }

                override fun onUnityAdsShowFailure(
                    placementId: String,
                    error: UnityAds.UnityAdsShowError,
                    message: String
                ) {
                    mainHandler.post {
                        clearFullScreenShowing()
                        interstitialRetryCount = 0
                        loadInterstitial()
                    }
                }
            }
        )
    }

    private fun notifyBannerStateToJs(active: Boolean) {
        val js = "if (typeof window.__onUnityBannerStateChanged === 'function') { window.__onUnityBannerStateChanged($active); }"
        webView.evaluateJavascript(js, null)
    }

    private fun notifyFullScreenResult(granted: Boolean, message: String, useFallback: Boolean) {
        val safeMsg = JSONObject.quote(message)
        val js = "if (typeof window.__onUnityFullScreenAdResult === 'function') { window.__onUnityFullScreenAdResult($granted, $safeMsg, $useFallback); }"
        webView.evaluateJavascript(js, null)
    }

    fun onResume() {
        if (!isNetworkAvailable()) {
            updateBannerVisibility()
            return
        }
        if (!isInitialized) {
            initialize()
            return
        }
        if (!isBannerLoaded && !isBannerLoading && shouldShowBannerForScreen(currentScreen)) {
            bannerRetryCount = 0
            loadBanner()
        }
        if (!isRewardedReady && !isRewardedLoading) {
            rewardedRetryCount = 0
            loadRewarded()
        }
        if (!isInterstitialReady && !isInterstitialLoading) {
            interstitialRetryCount = 0
            loadInterstitial()
        }
    }

    fun onDestroy() {
        isDestroyed = true
        mainHandler.removeCallbacksAndMessages(null)
        bannerView?.destroy()
        bannerView = null
        bannerContainer.removeAllViews()
    }
}
