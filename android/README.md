# Asbily Runner — Android Project (Kotlin + Gradle)

This folder (`/android/`) contains the Android Studio Kotlin + Gradle project (`com.asbily.runner`).

The compiled `.apk` binaries are stored separately in `/APK/`:
- `/APK/asbily-runner.apk` — Minified release APK (signed, ready to install)
- `/APK/asbily-runner-debug.apk` — Debug APK

## Rebuilding the APK
From inside the `/android/` directory (with JDK 17 and Android SDK configured):
```bash
./gradlew assembleDebug assembleRelease
cp app/build/outputs/apk/release/app-release.apk ../APK/asbily-runner.apk
cp app/build/outputs/apk/debug/app-debug.apk ../APK/asbily-runner-debug.apk
```

## Included Game Assets
Whenever you update the root game files (`index.html`, `style.css`, `script.js`, `asbily.svg`, `logo.png`, `type.png`), copy them into `/android/app/src/main/assets/` before rebuilding.
