import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Signing key and password stay outside the repo. Override the location with YKS_SIGNING_PROPS.
val signingProps = Properties().apply {
    val f = file(System.getenv("YKS_SIGNING_PROPS") ?: "${System.getProperty("user.home")}/YKS-Imza-Anahtari/signing.properties")
    if (f.exists()) f.inputStream().use { load(it) }
}

android {
    namespace = "com.yksozet.app"
    compileSdk = 35

    defaultConfig {
        // v4.2+ uses a new key, so it needs its own id: it installs next to com.yksozet.app (v4.1 and older)
        // and leaves that app's saved progress untouched.
        applicationId = "com.yksozet.app2"
        minSdk = 24
        targetSdk = 35
        versionCode = 7
        versionName = "4.2.0"
    }

    signingConfigs {
        create("release") {
            signingProps.getProperty("storeFile")?.let { storeFile = file(it) }
            storePassword = signingProps.getProperty("storePassword")
            keyAlias = signingProps.getProperty("keyAlias")
            keyPassword = signingProps.getProperty("keyPassword")
            enableV1Signing = false
            enableV2Signing = true
            enableV3Signing = true
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            signingConfig = signingConfigs.getByName("release")
        }
        debug {
            applicationIdSuffix = ".debug"
        }
    }

    packaging {
        resources {
            excludes += setOf(
                "META-INF/*.version",
                "META-INF/com/android/build/**",
                "META-INF/version-control-info.textproto",
                "META-INF/services/kotlinx.coroutines.*",
                "kotlin/**",
                "DebugProbesKt.bin"
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.activity:activity-ktx:1.9.2")
    implementation("androidx.webkit:webkit:1.11.0")
}
