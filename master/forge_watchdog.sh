#!/bin/bash
# ===============================================
# Forge Watchdog – demons that guard ForgeOS life
# ===============================================

REPO_DIR="$HOME/ForgeOS"
BRANCH="main"
LOGFILE="$REPO_DIR/forge_watchdog.log"

restart_service() {
  svc="$1"
  script="$REPO_DIR/scripts/$svc.sh"
  if [ -x "$script" ]; then
    echo "$(date): restarting $svc" >> "$LOGFILE"
    nohup "$script" >/dev/null 2>&1 &
  else
    echo "$(date): missing $svc script" >> "$LOGFILE"
  fi
}

cd "$REPO_DIR" || exit 1

while true; do
  # 🔄 Git self-heal
  git fetch origin "$BRANCH"
  git merge origin/"$BRANCH" >> "$LOGFILE" 2>&1

  git add -A
  if ! git diff --cached --quiet; then
    git commit -m "ForgeOS auto-sync: $(date '+%Y-%m-%d %H:%M:%S')" >> "$LOGFILE" 2>&1
    git push origin "$BRANCH" >> "$LOGFILE" 2>&1
  fi

  # 👁️ Check for demon services
  for svc in soulmirror voice smoky-messenger immersive-ui; do
    if ! pgrep -f "$svc" >/dev/null; then
      restart_service "$svc"
    fi
  done

  # 🕑 Rest a bit before next patrol
  sleep 60
done
