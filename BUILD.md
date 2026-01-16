# Build Instructions

## Quick Start
Run the build script:
```bash
build.bat
```

## Manual Steps

### 1. Login to Expo
```bash
eas login
```

### 2. Build Android APK
```bash
eas build --platform android --profile preview
```

### 3. Build iOS (Mac only)
```bash
eas build --platform ios --profile production
```

### 4. Build Both Platforms
```bash
eas build --platform all
```

## Notes
- First build will take 10-15 minutes
- You'll get a download link when complete
- APK can be installed directly on Android devices
- iOS requires Apple Developer account ($99/year)
