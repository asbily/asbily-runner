# Keep WebView JS interfaces
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# Keep Unity Ads SDK classes and callbacks
-keep class com.unity3d.** { *; }
-dontwarn com.unity3d.**
