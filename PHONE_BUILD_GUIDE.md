# Build Zema Reader APK using only an Android phone

This project is configured for a cloud build with GitHub Actions. The Android APK is built on GitHub's servers, not on your phone.

## Steps
1. Sign in to GitHub in your phone browser and create a new repository named `zema-reader`. Choose Private if you want the source private.
2. Extract this ZIP using your phone's file manager or an archive app.
3. Open the new GitHub repository in Chrome. Use the repository's Add file > Upload files option and upload the extracted project files and folders. Make sure `.github/workflows/build-android.yml` is included. If hidden files are not shown, enable show hidden files in the archive/file manager.
4. Commit the uploaded files to the `main` branch.
5. In the repository, open Actions, select `Build Zema Reader APK`, choose Run workflow, then Run workflow again.
6. Wait for the workflow to finish successfully. Open the completed run, find Artifacts, and download `Zema-Reader-debug-APK`.
7. Extract the downloaded artifact ZIP. It contains `app-debug.apk`. Tap it to install. Android may ask you to allow installs from your browser or file manager; only enable this for the app you used to download the APK, then turn it off again after installation.

## Important app features
The project uses a separate server for Gemini-powered AI assistance, OCR, and generated voice. Building the APK alone does not deploy that server. Those online features will not work until the API server is deployed to an HTTPS host and its URL is added in the GitHub repository under Settings > Secrets and variables > Actions > Variables as `VITE_API_BASE_URL`. Keep `GEMINI_API_KEY` only in the server's private environment variables. Never put it in this Android project or in a `VITE_` variable.

The APK is a debug build for personal testing, not a signed release build for Play Store publishing. Test it with TalkBack before relying on it.
