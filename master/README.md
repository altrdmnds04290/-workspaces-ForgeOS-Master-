# ForgeOS Master

An immersive, self-upgrading operating system app built with React, Capacitor, SoulMirror system, Riffusion music, Vision AI, Merch integration, and Ollama local upgrade engine.

## Features
- Persona adaptive SoulMirror UI
- Music lab with Riffusion + voice clone
- Vision lab for image/video generation
- Merch shop via Printful + Stripe
- Community profiles, feed, messaging, events
- Avatar with moods
- Voice control navigation
- Self-upgrade system with local patcher + rebuilder

---

# ForgeOS – Build & Distribution Guide

ForgeOS is sealed, signed, and distributable. This guide shows the **one-shot setup, build, signing, and deploy** flow.

## 🚀 One-Shot Setup & Build
```bash
sudo apt update
sudo apt install -y openjdk-17-jdk android-sdk adb
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

git clone https://github.com/alt3r3d-pho3nix/ForgeOS-Master.git
cd ForgeOS-Master
npm install

# sanity ≥0.99
node system/sanity/FinalizeAll.js

# full build (web + unsigned APK)
./scripts/full-build.sh

# generate keystore (first run only)
./scripts/generate-keystore.sh

# build signed APK
./scripts/sign-apk.sh

# deploy web
npx netlify deploy --prod --dir=dist
# or
vercel --prod

# install on device
adb install -r android/app/build/outputs/apk/release/app-release.apk

# verify signature
jarsigner -verify android/app/build/outputs/apk/release/app-release.apk
