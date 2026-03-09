#!/bin/bash
set -e

echo "🔥 ForgeOS: starting all workers..."

# Step 1: Bootstrap + Sync
if [ -x ~/ForgeOS/bootstrap.sh ]; then
  echo "🚀 [ForgeOS] Bootstrap running..."
  ~/ForgeOS/bootstrap.sh || echo "⚠️ Bootstrap failed, continuing..."
fi

if [ -x ~/ForgeOS/forgeSync.sh ]; then
  echo "🔄 [ForgeOS] Sync in progress..."
  ~/ForgeOS/forgeSync.sh || echo "⚠️ Sync failed, continuing..."
fi

# Step 2: Watchdog
if [ -x ~/ForgeOS/watchdog.sh ]; then
  echo "🐺 ForgeOS Watchdog active..."
  nohup ~/ForgeOS/watchdog.sh > ~/ForgeOS/logs/watchdog.log 2>&1 &
fi

# Step 3: Phoenix Daemon
if [ -f ~/ForgeOS/phoenix_daemon.py ]; then
  echo "🔥 Launching Phoenix Daemon..."
  nohup python3 ~/ForgeOS/phoenix_daemon.py > ~/ForgeOS/logs/phoenix.log 2>&1 &
else
  echo "⚠️ phoenix_daemon.py not found."
fi

# Step 4: UI (Vite dev server)
if [ -d ~/ForgeOS/ui ]; then
  echo "🌐 Starting ForgeOS UI on port 5173..."
  cd ~/ForgeOS/ui
  nohup npm run dev -- --host 0.0.0.0 --port 5173 > ~/ForgeOS/logs/ui.log 2>&1 &
  cd -
else
  echo "⚠️ UI directory not found."
fi

echo "✅ ForgeOS Empire Full-Stack Launch complete."
