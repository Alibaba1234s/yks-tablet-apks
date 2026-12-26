package com.yksprogramim.app

import android.Manifest
import android.annotation.SuppressLint
import android.app.Activity
import android.app.DownloadManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.ClipData
import android.content.ClipboardManager
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.os.Message
import android.provider.MediaStore
import android.util.Base64
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.webkit.CookieManager
import android.webkit.DownloadListener
import android.webkit.JavascriptInterface
import android.webkit.JsPromptResult
import android.webkit.JsResult
import android.webkit.PermissionRequest
import android.webkit.URLUtil
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.widget.TextView
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import java.io.File
import java.io.FileOutputStream

class MainActivity : AppCompatActivity() {

    companion object {
        private const val START_URL = "https://yksprogramim.ali-kenar2008.workers.dev/"
        private const val APP_HOST = "yksprogramim.ali-kenar2008.workers.dev"
        private const val NOTIF_CHANNEL_ID = "yks_programim_alerts"
        private val IN_APP_HOSTS = setOf(
            APP_HOST,
            "firebaseapp.com",
            "web.app",
            "identitytoolkit.googleapis.com",
            "securetoken.googleapis.com",
            "accounts.google.com",
            "www.google.com"
        )
    }

    private lateinit var rootContainer: FrameLayout
    private lateinit var webView: WebView
    private lateinit var splashOverlay: LinearLayout
    private lateinit var offlineOverlay: LinearLayout
    private lateinit var fullscreenContainer: FrameLayout

    private var customView: View? = null
    private var customViewCallback: WebChromeClient.CustomViewCallback? = null

    private var filePathCallback: ValueCallback<Array<Uri>>? = null
    private var cameraPhotoUri: Uri? = null
    private var lastBackPressTime = 0L
    private var pageLoadedOnce = false

    private val fileChooserLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val callback = filePathCallback
        filePathCallback = null
        if (callback == null) return@registerForActivityResult

        if (result.resultCode != Activity.RESULT_OK) {
            callback.onReceiveValue(null)
            return@registerForActivityResult
        }

        val data = result.data
        val uris = mutableListOf<Uri>()
        if (data == null || (data.data == null && data.clipData == null)) {
            cameraPhotoUri?.let { uris.add(it) }
        } else {
            data.clipData?.let { clip ->
                for (i in 0 until clip.itemCount) {
                    clip.getItemAt(i).uri?.let { uris.add(it) }
                }
            } ?: data.data?.let { uris.add(it) }
        }
        cameraPhotoUri = null
        callback.onReceiveValue(if (uris.isEmpty()) null else uris.toTypedArray())
    }

    private val notifPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { /* optional notification permission */ }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        WindowCompat.setDecorFitsSystemWindows(window, true)
        window.statusBarColor = Color.parseColor("#09090D")
        window.navigationBarColor = Color.parseColor("#09090D")

        createNotificationChannel()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED
            ) {
                notifPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
            }
        }

        buildUi()
        configureWebView()
        setupBackNavigation()

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState)
        } else {
            webView.loadUrl(START_URL)
        }
    }

    private fun buildUi() {
        rootContainer = FrameLayout(this).apply {
            setBackgroundColor(Color.parseColor("#09090D"))
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        }

        webView = WebView(this).apply {
            setBackgroundColor(Color.parseColor("#09090D"))
            layoutParams = FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        }
        rootContainer.addView(webView)

        splashOverlay = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setBackgroundColor(Color.parseColor("#09090D"))
            layoutParams = FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
            val title = TextView(context).apply {
                text = "YKS Programım"
                textSize = 24f
                setTextColor(Color.WHITE)
                gravity = Gravity.CENTER
            }
            val sub = TextView(context).apply {
                text = "Çalışma programın yükleniyor..."
                textSize = 14f
                setTextColor(Color.parseColor("#A1A1AA"))
                gravity = Gravity.CENTER
                setPadding(0, 12, 0, 32)
            }
            val progress = ProgressBar(context).apply {
                isIndeterminate = true
            }
            addView(title)
            addView(sub)
            addView(progress)
        }
        rootContainer.addView(splashOverlay)

        offlineOverlay = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setBackgroundColor(Color.parseColor("#09090D"))
            setPadding(64, 64, 64, 64)
            visibility = View.GONE
            layoutParams = FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
            val title = TextView(context).apply {
                text = "Bağlantı Kurulamadı"
                textSize = 22f
                setTextColor(Color.WHITE)
                gravity = Gravity.CENTER
            }
            val desc = TextView(context).apply {
                text = "İnternet bağlantını kontrol edip tekrar dene. Oturumun ve bulut verilerin güvende."
                textSize = 15f
                setTextColor(Color.parseColor("#A1A1AA"))
                gravity = Gravity.CENTER
                setPadding(0, 20, 0, 36)
            }
            val retryBtn = Button(context).apply {
                text = "Tekrar Dene"
                setBackgroundColor(Color.parseColor("#6656E8"))
                setTextColor(Color.WHITE)
                setPadding(48, 24, 48, 24)
                setOnClickListener {
                    visibility = View.GONE
                    splashOverlay.visibility = View.VISIBLE
                    webView.loadUrl(webView.url ?: START_URL)
                }
            }
            addView(title)
            addView(desc)
            addView(retryBtn)
        }
        rootContainer.addView(offlineOverlay)

        fullscreenContainer = FrameLayout(this).apply {
            setBackgroundColor(Color.BLACK)
            visibility = View.GONE
            layoutParams = FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        }
        rootContainer.addView(fullscreenContainer)

        ViewCompat.setOnApplyWindowInsetsListener(rootContainer) { view, insets ->
            val bars = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or
                    WindowInsetsCompat.Type.displayCutout() or
                    WindowInsetsCompat.Type.ime()
            )
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            insets
        }

        setContentView(rootContainer)
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun configureWebView() {
        val cookieManager = CookieManager.getInstance()
        cookieManager.setAcceptCookie(true)
        cookieManager.setAcceptThirdPartyCookies(webView, true)

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            allowFileAccess = true
            allowContentAccess = true
            javaScriptCanOpenWindowsAutomatically = true
            setSupportMultipleWindows(true)
            mediaPlaybackRequiresUserGesture = false
            mixedContentMode = WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE
            cacheMode = WebSettings.LOAD_DEFAULT
            useWideViewPort = true
            loadWithOverviewMode = true
            textZoom = 100
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
            // Clean Chrome-like UA (remove "; wv") for full compatibility
            userAgentString = userAgentString.replace("; wv", "")
        }

        webView.isFocusable = true
        webView.isFocusableInTouchMode = true
        webView.overScrollMode = View.OVER_SCROLL_NEVER

        webView.addJavascriptInterface(AndroidBridge(), "AndroidBridge")

        webView.setDownloadListener(DownloadListener { url, userAgent, contentDisposition, mimeType, _ ->
            when {
                url.startsWith("blob:") -> {
                    val safeName = URLUtil.guessFileName(url, contentDisposition, mimeType)
                    fetchBlobViaJs(url, safeName, mimeType ?: "application/octet-stream")
                }
                url.startsWith("data:") -> {
                    val safeName = URLUtil.guessFileName(url, contentDisposition, mimeType)
                    saveDataUrl(url, safeName, mimeType ?: "application/octet-stream")
                }
                else -> {
                    downloadHttpFile(url, userAgent, contentDisposition, mimeType)
                }
            }
        })

        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val uri = request?.url ?: return false
                return handleNavigationUri(uri)
            }

            override fun onPageStarted(view: WebView?, url: String?, favicon: Bitmap?) {
                super.onPageStarted(view, url, favicon)
                offlineOverlay.visibility = View.GONE
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                pageLoadedOnce = true
                splashOverlay.visibility = View.GONE
                CookieManager.getInstance().flush()
                if (url != null && Uri.parse(url).host == APP_HOST) {
                    injectAndroidWebPolyfills()
                }
            }

            override fun onReceivedError(
                view: WebView?,
                request: WebResourceRequest?,
                error: WebResourceError?
            ) {
                super.onReceivedError(view, request, error)
                if (request?.isForMainFrame == true) {
                    splashOverlay.visibility = View.GONE
                    offlineOverlay.visibility = View.VISIBLE
                }
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                webView: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                this@MainActivity.filePathCallback?.onReceiveValue(null)
                this@MainActivity.filePathCallback = filePathCallback

                val acceptTypes = fileChooserParams?.acceptTypes
                    ?.filter { it.isNotBlank() }
                    ?: emptyList()
                val wantsImage = acceptTypes.isEmpty() ||
                    acceptTypes.any { it.startsWith("image/") || it == "*/*" }

                val contentIntent = Intent(Intent.ACTION_GET_CONTENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = if (acceptTypes.size == 1) acceptTypes[0] else "*/*"
                    if (acceptTypes.size > 1) {
                        putExtra(Intent.EXTRA_MIME_TYPES, acceptTypes.toTypedArray())
                    }
                    if (fileChooserParams?.mode == FileChooserParams.MODE_OPEN_MULTIPLE) {
                        putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
                    }
                }

                val extraIntents = mutableListOf<Intent>()
                if (wantsImage && packageManager.hasSystemFeature(PackageManager.FEATURE_CAMERA_ANY)) {
                    createCameraIntent()?.let { extraIntents.add(it) }
                }

                val chooser = Intent(Intent.ACTION_CHOOSER).apply {
                    putExtra(Intent.EXTRA_INTENT, contentIntent)
                    putExtra(Intent.EXTRA_TITLE, "Dosya veya Fotoğraf Seç")
                    if (extraIntents.isNotEmpty()) {
                        putExtra(Intent.EXTRA_INITIAL_INTENTS, extraIntents.toTypedArray())
                    }
                }

                return try {
                    fileChooserLauncher.launch(chooser)
                    true
                } catch (_: Exception) {
                    this@MainActivity.filePathCallback = null
                    false
                }
            }

            override fun onCreateWindow(
                view: WebView?,
                isDialog: Boolean,
                isUserGesture: Boolean,
                resultMsg: Message?
            ): Boolean {
                val transport = resultMsg?.obj as? WebView.WebViewTransport ?: return false
                val tempWebView = WebView(this@MainActivity)
                tempWebView.webViewClient = object : WebViewClient() {
                    override fun shouldOverrideUrlLoading(v: WebView?, req: WebResourceRequest?): Boolean {
                        val uri = req?.url ?: return true
                        if (!handleNavigationUri(uri)) {
                            webView.loadUrl(uri.toString())
                        }
                        tempWebView.destroy()
                        return true
                    }
                }
                transport.webView = tempWebView
                resultMsg.sendToTarget()
                return true
            }

            override fun onShowCustomView(view: View?, callback: CustomViewCallback?) {
                if (customView != null) {
                    callback?.onCustomViewHidden()
                    return
                }
                customView = view
                customViewCallback = callback
                fullscreenContainer.addView(
                    view,
                    FrameLayout.LayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT,
                        ViewGroup.LayoutParams.MATCH_PARENT
                    )
                )
                fullscreenContainer.visibility = View.VISIBLE
                WindowInsetsControllerCompat(window, rootContainer).apply {
                    hide(WindowInsetsCompat.Type.systemBars())
                    systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
                }
            }

            override fun onHideCustomView() {
                customView?.let { fullscreenContainer.removeView(it) }
                customView = null
                fullscreenContainer.visibility = View.GONE
                customViewCallback?.onCustomViewHidden()
                customViewCallback = null
                WindowInsetsControllerCompat(window, rootContainer)
                    .show(WindowInsetsCompat.Type.systemBars())
            }

            override fun onPermissionRequest(request: PermissionRequest?) {
                runOnUiThread {
                    request?.grant(request.resources)
                }
            }

            override fun onJsAlert(view: WebView?, url: String?, message: String?, result: JsResult?): Boolean {
                AlertDialog.Builder(this@MainActivity)
                    .setTitle("YKS Programım")
                    .setMessage(message ?: "")
                    .setPositiveButton("Tamam") { _, _ -> result?.confirm() }
                    .setOnCancelListener { result?.cancel() }
                    .show()
                return true
            }

            override fun onJsConfirm(view: WebView?, url: String?, message: String?, result: JsResult?): Boolean {
                AlertDialog.Builder(this@MainActivity)
                    .setTitle("Onay")
                    .setMessage(message ?: "")
                    .setPositiveButton("Evet") { _, _ -> result?.confirm() }
                    .setNegativeButton("İptal") { _, _ -> result?.cancel() }
                    .setOnCancelListener { result?.cancel() }
                    .show()
                return true
            }

            override fun onJsPrompt(
                view: WebView?,
                url: String?,
                message: String?,
                defaultValue: String?,
                result: JsPromptResult?
            ): Boolean {
                val input = EditText(this@MainActivity).apply {
                    setText(defaultValue ?: "")
                }
                AlertDialog.Builder(this@MainActivity)
                    .setTitle("YKS Programım")
                    .setMessage(message ?: "")
                    .setView(input)
                    .setPositiveButton("Tamam") { _, _ -> result?.confirm(input.text.toString()) }
                    .setNegativeButton("İptal") { _, _ -> result?.cancel() }
                    .setOnCancelListener { result?.cancel() }
                    .show()
                return true
            }
        }
    }

    private fun handleNavigationUri(uri: Uri): Boolean {
        val scheme = uri.scheme?.lowercase() ?: return false
        if (scheme != "http" && scheme != "https") {
            return openExternal(uri)
        }
        val host = uri.host?.lowercase() ?: return false
        val isInternal = IN_APP_HOSTS.any { host == it || host.endsWith(".$it") }
        if (isInternal) {
            return false
        }
        return openExternal(uri)
    }

    private fun openExternal(uri: Uri): Boolean {
        return try {
            val intent = Intent(Intent.ACTION_VIEW, uri).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            startActivity(intent)
            true
        } catch (_: Exception) {
            Toast.makeText(this, "Bağlantı açılamadı", Toast.LENGTH_SHORT).show()
            true
        }
    }

    private fun createCameraIntent(): Intent? {
        return try {
            val cameraDir = File(cacheDir, "camera").apply { mkdirs() }
            val photoFile = File(cameraDir, "soru_${System.currentTimeMillis()}.jpg")
            val photoUri = FileProvider.getUriForFile(
                this,
                "$packageName.fileprovider",
                photoFile
            )
            cameraPhotoUri = photoUri
            Intent(MediaStore.ACTION_IMAGE_CAPTURE).apply {
                putExtra(MediaStore.EXTRA_OUTPUT, photoUri)
                addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION or Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
        } catch (_: Exception) {
            null
        }
    }

    private fun injectAndroidWebPolyfills() {
        val js = """
            (function() {
                if (window.__yksAndroidBridgeInstalled) return;
                window.__yksAndroidBridgeInstalled = true;

                // 1. Intercept blob: / data: anchor downloads
                function handleDownloadAnchor(el) {
                    if (!el || !el.href) return false;
                    var href = el.href;
                    var fname = el.getAttribute('download') || 'yks-yedek.json';
                    if (href.startsWith('blob:')) {
                        fetch(href).then(function(r) {
                            var mime = r.headers.get('content-type') || 'application/octet-stream';
                            return r.blob().then(function(b) { return { b: b, mime: b.type || mime }; });
                        }).then(function(obj) {
                            var reader = new FileReader();
                            reader.onloadend = function() {
                                var res = String(reader.result || '');
                                var idx = res.indexOf(',');
                                var b64 = idx >= 0 ? res.slice(idx + 1) : res;
                                window.AndroidBridge.saveBlob(b64, fname, obj.mime);
                            };
                            reader.readAsDataURL(obj.b);
                        }).catch(function() {});
                        return true;
                    }
                    if (href.startsWith('data:')) {
                        var comma = href.indexOf(',');
                        var meta = href.slice(5, comma);
                        var mime = (meta.split(';')[0]) || 'application/octet-stream';
                        var b64 = href.slice(comma + 1);
                        window.AndroidBridge.saveBlob(b64, fname, mime);
                        return true;
                    }
                    return false;
                }

                var origClick = HTMLAnchorElement.prototype.click;
                HTMLAnchorElement.prototype.click = function() {
                    if (this.hasAttribute('download') && handleDownloadAnchor(this)) return;
                    return origClick.apply(this, arguments);
                };

                document.addEventListener('click', function(e) {
                    var a = e.target && e.target.closest ? e.target.closest('a[download]') : null;
                    if (a && handleDownloadAnchor(a)) {
                        e.preventDefault();
                    }
                }, true);

                // 2. Polyfill navigator.share
                if (!navigator.share) {
                    navigator.share = function(data) {
                        return new Promise(function(resolve) {
                            window.AndroidBridge.share(
                                (data && data.title) || 'YKS Programım',
                                (data && data.text) || '',
                                (data && data.url) || ''
                            );
                            resolve();
                        });
                    };
                }

                // 3. Polyfill Notification API for timers
                if (typeof window.Notification === 'undefined' || window.Notification.permission === 'denied') {
                    function NativeNotification(title, opts) {
                        window.AndroidBridge.showNotification(String(title || 'YKS Programım'), String((opts && opts.body) || ''));
                    }
                    NativeNotification.permission = 'granted';
                    NativeNotification.requestPermission = function(cb) {
                        if (typeof cb === 'function') cb('granted');
                        return Promise.resolve('granted');
                    };
                    window.Notification = NativeNotification;
                }
            })();
        """.trimIndent()
        webView.evaluateJavascript(js, null)
    }

    private fun fetchBlobViaJs(blobUrl: String, fileName: String, mimeType: String) {
        val escapedUrl = blobUrl.replace("'", "\\'")
        val escapedName = fileName.replace("'", "\\'")
        val escapedMime = mimeType.replace("'", "\\'")
        val js = """
            fetch('$escapedUrl').then(r => r.blob()).then(b => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    const res = String(reader.result || '');
                    const b64 = res.slice(res.indexOf(',') + 1);
                    window.AndroidBridge.saveBlob(b64, '$escapedName', b.type || '$escapedMime');
                };
                reader.readAsDataURL(b);
            }).catch(() => {});
        """.trimIndent()
        webView.evaluateJavascript(js, null)
    }

    private fun saveDataUrl(dataUrl: String, fileName: String, mimeType: String) {
        val idx = dataUrl.indexOf(',')
        if (idx < 0) return
        val b64 = dataUrl.substring(idx + 1)
        saveBytesToDownloads(Base64.decode(b64, Base64.DEFAULT), fileName, mimeType)
    }

    private fun downloadHttpFile(
        url: String,
        userAgent: String?,
        contentDisposition: String?,
        mimeType: String?
    ) {
        try {
            val fileName = URLUtil.guessFileName(url, contentDisposition, mimeType)
            val request = DownloadManager.Request(Uri.parse(url)).apply {
                setMimeType(mimeType)
                addRequestHeader("User-Agent", userAgent ?: webView.settings.userAgentString)
                CookieManager.getInstance().getCookie(url)?.let { addRequestHeader("Cookie", it) }
                setTitle(fileName)
                setDescription("YKS Programım indiriliyor")
                setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, fileName)
            }
            val dm = getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
            dm.enqueue(request)
            Toast.makeText(this, "İndiriliyor: $fileName", Toast.LENGTH_SHORT).show()
        } catch (_: Exception) {
            Toast.makeText(this, "İndirme başlatılamadı", Toast.LENGTH_SHORT).show()
        }
    }

    private fun saveBytesToDownloads(bytes: ByteArray, rawName: String, mimeType: String) {
        val safeName = rawName.replace(Regex("[^a-zA-Z0-9._-]"), "_").ifBlank { "yks_dosya.bin" }
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                val values = ContentValues().apply {
                    put(MediaStore.Downloads.DISPLAY_NAME, safeName)
                    put(MediaStore.Downloads.MIME_TYPE, mimeType)
                    put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS)
                }
                val uri = contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                if (uri != null) {
                    contentResolver.openOutputStream(uri)?.use { it.write(bytes) }
                }
            } else {
                val dir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS)
                dir.mkdirs()
                FileOutputStream(File(dir, safeName)).use { it.write(bytes) }
            }
            runOnUiThread {
                Toast.makeText(this, "İndirilenler'e kaydedildi: $safeName", Toast.LENGTH_LONG).show()
            }
        } catch (_: Exception) {
            runOnUiThread {
                Toast.makeText(this, "Dosya kaydedilemedi", Toast.LENGTH_SHORT).show()
            }
        }
    }

    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                NOTIF_CHANNEL_ID,
                "YKS Programım Bildirimleri",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "Zamanlayıcı ve çalışma hatırlatmaları"
            }
            val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            nm.createNotificationChannel(channel)
        }
    }

    inner class AndroidBridge {
        @JavascriptInterface
        fun saveBlob(base64Data: String, fileName: String, mimeType: String) {
            try {
                val bytes = Base64.decode(base64Data, Base64.DEFAULT)
                saveBytesToDownloads(bytes, fileName, mimeType.ifBlank { "application/octet-stream" })
            } catch (_: Exception) {
                runOnUiThread {
                    Toast.makeText(this@MainActivity, "Dosya dışa aktarılamadı", Toast.LENGTH_SHORT).show()
                }
            }
        }

        @JavascriptInterface
        fun share(title: String, text: String, url: String) {
            runOnUiThread {
                val body = listOf(text, url).filter { it.isNotBlank() }.joinToString("\n")
                val intent = Intent(Intent.ACTION_SEND).apply {
                    type = "text/plain"
                    putExtra(Intent.EXTRA_SUBJECT, title)
                    putExtra(Intent.EXTRA_TEXT, body.ifBlank { title })
                }
                startActivity(Intent.createChooser(intent, "Paylaş"))
            }
        }

        @JavascriptInterface
        fun showNotification(title: String, body: String) {
            val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            val notif = NotificationCompat.Builder(this@MainActivity, NOTIF_CHANNEL_ID)
                .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
                .setContentTitle(title.ifBlank { "YKS Programım" })
                .setContentText(body)
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setAutoCancel(true)
                .build()
            nm.notify((System.currentTimeMillis() % 100000).toInt(), notif)
        }

        @JavascriptInterface
        fun copyText(text: String) {
            runOnUiThread {
                val cm = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                cm.setPrimaryClip(ClipData.newPlainText("YKS Programım", text))
                Toast.makeText(this@MainActivity, "Panoya kopyalandı", Toast.LENGTH_SHORT).show()
            }
        }
    }

    private fun setupBackNavigation() {
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (customView != null) {
                    webView.webChromeClient?.onHideCustomView()
                    return
                }
                if (webView.canGoBack()) {
                    webView.goBack()
                    return
                }
                val now = System.currentTimeMillis()
                if (now - lastBackPressTime < 2000L) {
                    finish()
                } else {
                    lastBackPressTime = now
                    Toast.makeText(this@MainActivity, "Çıkmak için tekrar geri basın", Toast.LENGTH_SHORT).show()
                }
            }
        })
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        webView.saveState(outState)
    }

    override fun onPause() {
        super.onPause()
        CookieManager.getInstance().flush()
        webView.onPause()
    }

    override fun onResume() {
        super.onResume()
        webView.onResume()
    }

    override fun onStop() {
        super.onStop()
        CookieManager.getInstance().flush()
    }

    override fun onDestroy() {
        webView.destroy()
        super.onDestroy()
    }
}
