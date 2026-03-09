#!/bin/bash
cd ~/ForgeOS || exit
while true; do
  echo "👁️ ForgeOS Daemon: watching for changes..."
  git add -A
  git commit -m "👁️ Daemon auto-commit"
  git push origin master || echo "⚠️ Daemon: push failed"
  sleep 60
done
