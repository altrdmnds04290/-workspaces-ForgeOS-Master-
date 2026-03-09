#!/bin/bash
cd ~/ForgeOS || exit
echo "🚀 [ForgeOS] Bootstrap running..."
git pull origin master || echo "⚠️ Bootstrap: unable to pull latest"
