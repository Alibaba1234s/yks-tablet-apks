plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.yksozet.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.yksozet.app"
        minSdk = 24
        targetSdk = 35
        versionCode = 6
        versionName = "4.1.0"
    }

    signingConfigs {
        create("release") {
            storeFile = file("../../keystore/yks-release.jks")
            storePassword = System.getenv("YKS_STORE_PASS") ?: "yksrelease2026"
            keyAlias = "yksrelease"
            keyPassword = System.getenv("YKS_KEY_PASS") ?: "yksrelease2026"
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
