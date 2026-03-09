#!/bin/bash
set -euo pipefail
echo "🚀 Running ForgeOS API + UI..."
(cd server && node index.js &) 
npm run dev --prefix forge-core/ui
