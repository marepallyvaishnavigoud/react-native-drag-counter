@echo off
echo ========================================
echo React App - EAS Build Script
echo ========================================
echo.

echo Step 1: Logging in to Expo...
eas login
echo.

echo Step 2: Building Android APK...
eas build --platform android --profile preview
echo.

echo ========================================
echo Build complete! Check the link above to download your APK.
echo ========================================
pause
