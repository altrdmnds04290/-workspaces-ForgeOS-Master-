#!/bin/bash
set -e

echo "🚀 ForgeOS startup sequence initiated..."

# always land in repo root
cd "$(dirname "$0")"

# ensure subscripts are executable
chmod +x forgeBoot.sh empire.sh || true

# run forge boot
echo "⚡ Running forgeBoot..."
./forgeBoot.sh

# launch autoCommitDaemon
echo "🛠️ Starting autoCommitDaemon..."
python3 autoCommitDaemon.py &

# empire last
echo "🔥 Running empire.sh..."
./empire.sh

echo "✅ ForgeOS startup complete."
