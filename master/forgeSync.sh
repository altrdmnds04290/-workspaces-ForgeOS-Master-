#!/bin/bash
cd ~/ForgeOS || exit
echo "🔄 [ForgeOS] Sync in progress..."
git add -A
git commit -m "🔄 Auto-sync"
git pull --rebase origin master || echo "⚠️ Sync: rebase failed"
git push origin master || echo "⚠️ Sync: push failed"
