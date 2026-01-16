@echo off
echo ========================================
echo Building Android Bundle Locally
echo ========================================
echo.

echo Creating production bundle...
npm run build:android

echo.
echo ========================================
echo Bundle created in dist folder
echo To create APK, use Android Studio or:
echo 1. Sign up at expo.dev (free)
echo 2. Run: eas login
echo 3. Run: eas build --platform android --profile preview
echo ========================================
pause
