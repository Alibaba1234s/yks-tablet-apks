-keep class com.yksozet.app.MainActivity { *; }
-keep class com.yksozet.app.MainActivity$ThemeBridge { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes *Annotation*
