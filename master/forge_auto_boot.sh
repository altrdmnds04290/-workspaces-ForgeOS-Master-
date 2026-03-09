#!/usr/bin/env bash
set -euo pipefail

FORGE="$HOME/ForgeOS"
LOG="$FORGE/logs"
UI_DIR="$FORGE/ui/soulmirror-ui"
PORT=5173
mkdir -p "$LOG"

echo ">>> [ForgeOS] Checking Empire status…"

# 1. Is Vite already running?
if lsof -i :$PORT -sTCP:LISTEN >/dev/null 2>&1; then
  echo "✅ ForgeOS UI already running on http://127.0.0.1:$PORT"
  exit 0
fi

echo ">>> [ForgeOS] Heal git & align branch…"
cd "$FORGE"
git fetch origin || true
git checkout master || git checkout -b master
git branch --set-upstream-to=origin/master master || true
git reset --hard origin/master

echo ">>> [ForgeOS] Heal npm package conflicts…"
rm -rf "$UI_DIR/node_modules" "$UI_DIR/package-lock.json" || true

cd "$UI_DIR"
if ! npm install --force >>"$LOG/npm.log" 2>&1; then
  echo "💀 [ForgeOS ALERT] npm install failed — see $LOG/npm.log"
  exit 1
fi

echo ">>> [ForgeOS] Launching SoulMirror UI on port $PORT…"
nohup npx vite --host 0.0.0.0 --port $PORT >>"$LOG/ui.log" 2>&1 &
VITE_PID=$!

sleep 5
if ps -p $VITE_PID > /dev/null; then
  echo "✅ ForgeOS Empire running: http://127.0.0.1:$PORT"
else
  echo "💀 [ForgeOS ALERT] SoulMirror UI crashed — check $LOG/ui.log"
  exit 1
fi
