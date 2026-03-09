#!/bin/bash
set -e

echo "🚀 ForgeOS Booting..."

# Go to project root
cd "$(dirname "$0")"

# Update repo
echo "🔄 Pulling latest ForgeOS..."
git pull --rebase origin main || echo "⚠️ No changes to pull."

# Run auto-sync (just in case local edits exist)
./forgeSync.sh "ForgeOS boot sync" || echo "⚠️ Sync skipped."

# Run SoulMirror check
echo "🪞 Running SoulMirror sanity..."
node -e "
  import('./config/index.js').then(m => {
    const active = m.getBrandConfig('ALT3R3D-PHO3NIX');
    console.log('🔥 Active brand:', active.brand);
    console.log('SoulMirror rules:', m.soulmirror.rules);
  });
"

# Start auto-commit daemon in background
python3 ~/-workspaces-ForgeOS-Master/autoCommitDaemon.py &
echo "📡 AutoCommit Daemon launched..."

echo "✅ ForgeOS Boot Complete."
