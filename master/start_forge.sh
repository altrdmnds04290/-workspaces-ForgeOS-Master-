#!/bin/bash
echo "🚀 Starting Forge..."
cd ~/ForgeOS/scripts
python3 assistant_server.py > ../logs/assistant.log 2>&1 &
python3 voice_service.py > ../logs/voice.log 2>&1 &
cd ~/ForgeOS/ui/soulmirror-ui
pnpm run dev > ~/ForgeOS/logs/ui.log 2>&1 &
echo "✅ Forge running. UI: http://localhost:5173/"
