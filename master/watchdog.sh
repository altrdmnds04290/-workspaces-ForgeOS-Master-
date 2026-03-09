#!/bin/bash
cd ~/ForgeOS || exit
BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null)

if [ "$BRANCH" = "main" ] && ! git show-ref --verify --quiet refs/heads/main; then
  echo "⚠️ Detected invalid branch 'main'. Switching to 'master'..."
  git checkout master || git checkout -b master
  git branch --set-upstream-to=origin/master master
fi

echo "🐺 ForgeOS Watchdog active..."
git pull origin master
