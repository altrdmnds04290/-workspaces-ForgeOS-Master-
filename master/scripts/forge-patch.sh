#!/bin/bash
set -euo pipefail
PATCH_DIR="/sdcard/ForgePatches"
APP_DIR="$HOME/ForgeOS-Master/forge-core/ui/src"
if [ -f "$PATCH_DIR/update.json" ]; then
  echo "Applying patch from $PATCH_DIR/update.json..."
  cp "$PATCH_DIR/update.json" "$APP_DIR/patch.json"
else
  echo "No patch found."
fi
