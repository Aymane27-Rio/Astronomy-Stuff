# Cosmic Phenomena mobile app

The Android and iOS app is built with Expo and React Native. It shares the astronomy project's visual direction and chapter facts, but keeps a native codebase separate from the static website.

## Run locally

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go on a phone, or press `a` to open an Android emulator. Android Studio is only needed for the emulator. The iOS Simulator requires macOS and Xcode; an Expo cloud build can create installable iOS builds from Windows when needed.

Saved chapters are stored on the device. Accounts, sign-in, cloud sync, and live sky predictions are intentionally out of scope for this guest-first starting version.
