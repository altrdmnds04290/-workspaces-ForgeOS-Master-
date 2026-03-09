#!/bin/bash
set -euo pipefail
echo "⚒️ Building ForgeOS..."
npm install
npm run build
npx cap sync android
cd forge-core/ui/android
./gradlew assembleDebug
echo "✅ ForgeOS APK built at forge-core/ui/android/app/build/outputs/apk/debug/app-debug.apk"
