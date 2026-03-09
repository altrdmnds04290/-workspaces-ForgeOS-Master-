#!/usr/bin/env bash
set -euo pipefail

FORGE="$HOME/ForgeOS"
LOG="$FORGE/logs"
mkdir -p "$LOG"
cd "$FORGE" || { echo "❌ ForgeOS folder not found at $FORGE"; exit 1; }

echo ">>> [ForgeOS] Heal git & align branch…"
git rebase --abort 2>/dev/null || true
rm -rf .git/rebase-merge .git/rebase-apply || true
git fetch origin || true
if git show-ref --verify --quiet refs/remotes/origin/master; then
  BRANCH="master"
elif git show-ref --verify --quiet refs/remotes/origin/main; then
  BRANCH="main"
else
  BRANCH="$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo master)"
fi
git checkout "$BRANCH" 2>/dev/null || true
git branch --set-upstream-to="origin/$BRANCH" "$BRANCH" 2>/dev/null || true
git reset --hard "origin/$BRANCH" || true

echo ">>> Make scripts executable & clear old procs…"
chmod +x "$FORGE"/*.sh 2>/dev/null || true
pkill -f phoenix_daemon.py 2>/dev/null || true
pkill -f "npm run dev" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true

echo ">>> Start Phoenix daemon (if present)…"
if [ -f "$FORGE/phoenix_daemon.py" ]; then
  nohup python3 "$FORGE/phoenix_daemon.py" > "$LOG/phoenix.log" 2>&1 &
else
  echo "⚠ phoenix_daemon.py not found, skipping." | tee -a "$LOG/phoenix.log"
fi

echo ">>> Locate UI & arm Vite…"
UI_CANDIDATES=("$FORGE/ui/soulmirror-ui" "$FORGE/ui" "$FORGE")
UI_DIR=""
for d in "${UI_CANDIDATES[@]}"; do
  if [ -d "$d" ] && [ -f "$d/package.json" ]; then UI_DIR="$d"; break; fi
done

if [ -z "$UI_DIR" ]; then
  echo "❌ No UI with package.json found. Skipping UI." | tee -a "$LOG/ui.log"
else
  echo "📦 UI dir: $UI_DIR" | tee -a "$LOG/ui.log"
  cd "$UI_DIR"

  # Ensure npm
  if ! command -v npm >/dev/null 2>&1; then
    echo ">>> Installing nodejs+npm… (sudo required)"
    sudo apt-get update -y && sudo apt-get install -y nodejs npm
  fi

  # Clean install deps
  rm -rf node_modules 2>/dev/null || true
  if [ -f package-lock.json ]; then npm ci >> "$LOG/ui.log" 2>&1 || npm install >> "$LOG/ui.log" 2>&1
  else npm install >> "$LOG/ui.log" 2>&1
  fi

  # Ensure vite present
  if ! npx --yes vite -v >/dev/null 2>&1; then
    npm i -D vite >> "$LOG/ui.log" 2>&1
  fi

  # Safe vite config if missing
  if [ ! -f "$UI_DIR/vite.config.js" ]; then
    cat > "$UI_DIR/vite.config.js" <<'VCFG'
import { defineConfig } from 'vite';
export default defineConfig({
  server: { host: '0.0.0.0', port: 5173 }
});
VCFG
  fi

  echo ">>> Launch UI on 0.0.0.0:5173…"
  nohup npm run dev -- --host 0.0.0.0 --port 5173 > "$LOG/ui.log" 2>&1 &
  cd "$FORGE"
fi

IP=$(hostname -I | awk '{print $1}')
echo "✅ ForgeOS up. UI: http://$IP:5173" | tee "$LOG/now.txt"
