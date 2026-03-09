#!/bin/bash
set -e
echo "🌐 Building ForgeOS web build..."
npm run build
echo "🚀 Deploying to Netlify (requires NETLIFY_AUTH_TOKEN + NETLIFY_SITE_ID)..."
npx netlify deploy --prod --dir=dist
echo "✅ ForgeOS web hosting deployed."
