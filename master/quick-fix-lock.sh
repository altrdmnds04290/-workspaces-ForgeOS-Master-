#!/bin/bash
# Auto-resolve merge conflicts in package-lock.json by keeping local changes

FILE="package-lock.json"

if [ -f "$FILE" ]; then
  if grep -q "<<<<<<<" "$FILE"; then
    echo "⚡ Conflicts found in $FILE. Cleaning..."
    awk '
      BEGIN {keep=1}
      /^<<<<<<< / {keep=1; next}
      /^=======/  {keep=0; next}
      /^>>>>>>>/  {keep=1; next}
      { if (keep) print }
    ' "$FILE" > "$FILE.fixed"
    mv "$FILE.fixed" "$FILE"
    echo "✅ Cleaned $FILE, keeping local changes."
  else
    echo "No conflicts found in $FILE."
  fi
  git add "$FILE"
  git rebase --continue 2>/dev/null || echo "⚠️ No rebase in progress, skipping."
  git push origin main && echo "🚀 Push complete."
else
  echo "❌ $FILE not found."
  exit 1
fi
