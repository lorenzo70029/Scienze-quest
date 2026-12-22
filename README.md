# Scienze Quest

Scienze Quest is a static web app and installable Progressive Web App (PWA). The original `index.html`, `manifest.json`, `sw.js`, and `icon.svg` remain at the repository root, so the browser PWA can still be hosted as a static site over HTTPS. This iteration packages Android and Windows with Tauri 2; iOS is deferred.

## Requirements

- Node.js LTS (with npm) and Rust stable (with rustup).
- Windows builds: Microsoft C++ Build Tools with the Desktop development with C++ workload. WebView2 is built into Windows 10 version 1803 and later; otherwise install the WebView2 Runtime.
- Android builds: Android Studio, JDK 17, and the Android SDK Platform, Platform-Tools, Build-Tools, Command-line Tools, and an NDK (Side by side).

For Android, set `JAVA_HOME` to Android Studio's bundled JDK, and set `ANDROID_HOME` and `NDK_HOME` to the SDK and installed NDK directories. `npm run init:android` installs the Rust Android targets unless already configured.

Install the JavaScript dependency once from the repository root:

```sh
npm install
```

## Windows

Create installable NSIS and MSI packages:

```sh
npm run build:windows
```

The installers are written under `src-tauri/target/release/bundle/`. MSI creation may require enabling the optional **VBScript** Windows feature if it is disabled.

## Android

Initialize the Android project once, then build an APK/AAB:

```sh
npm run init:android
npm run build:android
```

The Android artifacts are written under `src-tauri/gen/android/app/build/outputs/`.

## PWA

Host the repository root as static files over HTTPS. The web app remains installable through supported browsers and continues to use its manifest and service worker independently of the native builds.

## Didattica e privacy

La PWA include quiz originali per il quinquennio del Liceo scientifico – Scienze applicate, compresa Informatica. Geostoria è presentata come materia integrata nel biennio; nel triennio proseguono Storia e Filosofia. Le Indicazioni nazionali del MIM definiscono obiettivi ampi, non una sequenza annuale vincolante: la ripartizione dei temi per anno è una proposta editoriale e i quiz non sono materiale ufficiale del Ministero. Religione cattolica e attività alternativa sono facoltative.

I riferimenti e la nota editoriale sono nella sezione **Info e fonti** dell’app. Includono il profilo MIM, il DPR 89/2010 e il DM 211/2010 (Allegato F).

I progressi dei quiz restano nel record `sq1` già usato dall’app. L’immagine scelta come sfondo viene salvata in IndexedDB nel browser, non viene caricata online e si può rimuovere da **Aspetto**. Dopo la prima apertura online, il service worker memorizza curriculum e app per l’uso offline.
