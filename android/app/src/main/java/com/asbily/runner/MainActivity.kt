package com.asbily.runner

import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.net.ConnectivityManager
import android.net.Network
import android.net.NetworkCapabilities
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.Gravity
import android.view.KeyEvent
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.webkit.CookieManager
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private lateinit var bannerContainer: FrameLayout
    private lateinit var unityAdsManager: UnityAdsManager
    private var connectivityManager: ConnectivityManager? = null
    private var networkCallback: ConnectivityManager.NetworkCallback? = null
    private var lastBackPressMs: Long = 0L

    companion object {
        private const val APP_HOST = "appassets.androidplatform.net"
        private const val ENTRY_URL = "https://$APP_HOST/assets/index.html"
    }

    private fun isDeviceOnline(): Boolean {
        return try {
            val cm = getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager ?: return true
            val network = cm.activeNetwork ?: return false
            val caps = cm.getNetworkCapabilities(network) ?: return false
            caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
        } catch (_: Exception) {
            true
        }
    }

    inner class AndroidAdsBridge {
        @JavascriptInterface
        fun onScreenChanged(screen: String?) {
            unityAdsManager.onScreenChanged(screen ?: "home")
        }

        @JavascriptInterface
        fun onGameOver(level: Int) {
            unityAdsManager.onGameOver(level)
        }

        @JavascriptInterface
        fun onLevelComplete(level: Int, completedLevels: Int) {
            unityAdsManager.onLevelComplete(level, completedLevels)
        }

        @JavascriptInterface
        fun showFullScreenGiftAd() {
            unityAdsManager.showFullScreenGiftAd()
        }

        @JavascriptInterface
        fun isUnityBannerActive(): Boolean {
            return unityAdsManager.isBannerActive()
        }

        @JavascriptInterface
        fun isFullScreenAdReady(): Boolean {
            return unityAdsManager.isFullScreenAdReady()
        }

        @JavascriptInterface
        fun getAppVersion(): String {
            return BuildConfig.VERSION_NAME
        }

        @JavascriptInterface
        fun isNetworkOnline(): Boolean {
            return isDeviceOnline()
        }

        @JavascriptInterface
        fun openExternalUrl(url: String?) {
            val cleanUrl = url?.trim() ?: return
            if (!cleanUrl.startsWith("https://") && !cleanUrl.startsWith("http://")) return
            runOnUiThread {
                try {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(cleanUrl)))
                } catch (_: Exception) {}
            }
        }

        @JavascriptInterface
        fun shareApp(title: String?, text: String?) {
            val shareText = text?.trim() ?: return
            val chooserTitle = title?.trim().takeUnless { it.isNullOrEmpty() } ?: "Share Asbily Runner"
            runOnUiThread {
                try {
                    val sendIntent = Intent(Intent.ACTION_SEND).apply {
                        type = "text/plain"
                        putExtra(Intent.EXTRA_SUBJECT, chooserTitle)
                        putExtra(Intent.EXTRA_TEXT, shareText)
                    }
                    startActivity(Intent.createChooser(sendIntent, chooserTitle))
                } catch (_: Exception) {}
            }
        }

        @JavascriptInterface
        fun checkForUpdates(url: String?) {
            val targetUrl = url?.trim() ?: return
            if (!targetUrl.startsWith("https://")) return
            Thread {
                var body = ""
                var ok = false
                var conn: HttpURLConnection? = null
                try {
                    conn = (URL(targetUrl).openConnection() as HttpURLConnection).apply {
                        requestMethod = "GET"
                        connectTimeout = 6000
                        readTimeout = 6000
                        useCaches = false
                        setRequestProperty("Accept", "application/json")
                    }
                    if (conn.responseCode in 200..299) {
                        body = conn.inputStream.bufferedReader().use { it.readText() }
                        ok = body.isNotBlank()
                    }
                } catch (_: Exception) {
                    ok = false
                } finally {
                    try {
                        conn?.disconnect()
                    } catch (_: Exception) {}
                }
                val safeBody = JSONObject.quote(body)
                runOnUiThread {
                    if (!isFinishing && !isDestroyed) {
                        webView.evaluateJavascript(
                            "if (typeof window.__onAppUpdateCheckResult === 'function') { window.__onAppUpdateCheckResult($ok, $safeBody); }",
                            null
                        )
                    }
                }
            }.start()
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        enableImmersiveFullscreen()
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)

        val rootLayout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.parseColor("#ffffff"))
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        }

        webView = WebView(this).apply {
            setBackgroundColor(Color.parseColor("#ffffff"))
            isFocusable = true
            isFocusableInTouchMode = true
            overScrollMode = View.OVER_SCROLL_NEVER
            layoutParams = LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                0,
                1f
            )
        }

        bannerContainer = FrameLayout(this).apply {
            setBackgroundColor(Color.parseColor("#111111"))
            visibility = View.GONE
            layoutParams = LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
            ).apply {
                gravity = Gravity.CENTER_HORIZONTAL
            }
        }

        rootLayout.addView(webView)
        rootLayout.addView(bannerContainer)
        setContentView(rootLayout)

        unityAdsManager = UnityAdsManager(this, webView, bannerContainer)

        val assetLoader = WebViewAssetLoader.Builder()
            .setDomain(APP_HOST)
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        CookieManager.getInstance().apply {
            setAcceptCookie(true)
            setAcceptThirdPartyCookies(webView, true)
        }

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            mediaPlaybackRequiresUserGesture = false
            allowFileAccess = false
            allowContentAccess = false
            useWideViewPort = true
            loadWithOverviewMode = true
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
            setSupportMultipleWindows(true)
            cacheMode = WebSettings.LOAD_DEFAULT
            mixedContentMode = WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE
        }

        webView.addJavascriptInterface(AndroidAdsBridge(), "AndroidAds")

        webView.webChromeClient = object : WebChromeClient() {
            override fun onCreateWindow(
                view: WebView?,
                isDialog: Boolean,
                isUserGesture: Boolean,
                resultMsg: android.os.Message?
            ): Boolean {
                val href = view?.hitTestResult?.extra
                if (isUserGesture && !href.isNullOrBlank()) {
                    try {
                        startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(href)))
                    } catch (_: Exception) {}
                    return false
                }
                if (isUserGesture && resultMsg != null) {
                    val tempWebView = WebView(this@MainActivity).apply {
                        webViewClient = object : WebViewClient() {
                            override fun shouldOverrideUrlLoading(
                                wv: WebView,
                                request: WebResourceRequest
                            ): Boolean {
                                try {
                                    startActivity(Intent(Intent.ACTION_VIEW, request.url))
                                } catch (_: Exception) {}
                                wv.destroy()
                                return true
                            }
                        }
                    }
                    val transport = resultMsg.obj as? WebView.WebViewTransport
                    if (transport != null) {
                        transport.webView = tempWebView
                        resultMsg.sendToTarget()
                        return true
                    }
                    tempWebView.destroy()
                }
                return false
            }
        }

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest
            ): Boolean {
                val uri = request.url
                val scheme = uri.scheme?.lowercase() ?: ""
                if (scheme == "about" || scheme == "data" || scheme == "blob") {
                    return false
                }
                if (uri.host == APP_HOST) {
                    return false
                }
                if (!request.isForMainFrame && !request.hasGesture()) {
                    return false
                }
                return try {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(uri.toString())))
                    true
                } catch (_: Exception) {
                    true
                }
            }
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack()
                    return
                }
                val now = System.currentTimeMillis()
                if (now - lastBackPressMs < 2000L) {
                    finish()
                } else {
                    lastBackPressMs = now
                    Toast.makeText(
                        this@MainActivity,
                        getString(R.string.press_back_again),
                        Toast.LENGTH_SHORT
                    ).show()
                }
            }
        })

        registerNetworkMonitor()
        if (isDeviceOnline()) {
            unityAdsManager.initialize()
        }

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState)
        } else {
            webView.loadUrl(ENTRY_URL)
        }
    }

    private fun registerNetworkMonitor() {
        try {
            val cm = getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager ?: return
            connectivityManager = cm
            val callback = object : ConnectivityManager.NetworkCallback() {
                override fun onAvailable(network: Network) {
                    runOnUiThread {
                        if (isFinishing || isDestroyed) return@runOnUiThread
                        unityAdsManager.onConnectivityChanged(true)
                        webView.evaluateJavascript(
                            "if (typeof window.__onNativeNetworkChanged === 'function') { window.__onNativeNetworkChanged(true); }",
                            null
                        )
                    }
                }

                override fun onLost(network: Network) {
                    runOnUiThread {
                        if (isFinishing || isDestroyed) return@runOnUiThread
                        val online = isDeviceOnline()
                        unityAdsManager.onConnectivityChanged(online)
                        webView.evaluateJavascript(
                            "if (typeof window.__onNativeNetworkChanged === 'function') { window.__onNativeNetworkChanged($online); }",
                            null
                        )
                    }
                }
            }
            networkCallback = callback
            cm.registerDefaultNetworkCallback(callback)
        } catch (_: Exception) {}
    }

    private fun enableImmersiveFullscreen() {
        WindowCompat.setDecorFitsSystemWindows(window, false)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            window.attributes.layoutInDisplayCutoutMode =
                WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
        }
        val controller = WindowInsetsControllerCompat(window, window.decorView)
        controller.systemBarsBehavior =
            WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        controller.hide(WindowInsetsCompat.Type.systemBars())
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) {
            enableImmersiveFullscreen()
        }
    }

    override fun dispatchKeyEvent(event: KeyEvent): Boolean {
        if (event.keyCode != KeyEvent.KEYCODE_BACK &&
            event.keyCode != KeyEvent.KEYCODE_VOLUME_UP &&
            event.keyCode != KeyEvent.KEYCODE_VOLUME_DOWN &&
            event.keyCode != KeyEvent.KEYCODE_VOLUME_MUTE
        ) {
            if (webView.dispatchKeyEvent(event)) {
                return true
            }
        }
        return super.dispatchKeyEvent(event)
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        webView.saveState(outState)
    }

    override fun onResume() {
        super.onResume()
        webView.onResume()
        webView.resumeTimers()
        unityAdsManager.onResume()
    }

    override fun onPause() {
        webView.onPause()
        webView.pauseTimers()
        super.onPause()
    }

    override fun onDestroy() {
        try {
            networkCallback?.let { connectivityManager?.unregisterNetworkCallback(it) }
        } catch (_: Exception) {}
        networkCallback = null
        connectivityManager = null
        unityAdsManager.onDestroy()
        webView.stopLoading()
        webView.destroy()
        super.onDestroy()
    }
}
