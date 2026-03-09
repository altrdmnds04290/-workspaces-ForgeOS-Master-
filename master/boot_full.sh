#!/bin/bash
# ============================================================
# 🔥 ForgeOS Full Boot: Apparition + Voice + SoulMirror + Ollama
# One-shot copy-paste build script
# Master Phoenix Edition
# ============================================================

set -e

echo "🚀 ForgeOS Full Bootstrap"

# --- 1. Core system deps ---
sudo apt-get update -y
sudo apt-get install -y build-essential python3-dev python3-pip git portaudio19-dev ffmpeg curl

# --- 2. Upgrade Python build tools ---
python3 -m pip install --upgrade --user pip setuptools wheel

# --- 3. Node.js + Vite UI ---
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# --- 4. Voice / Speech packages ---
python3 -m pip install --user speechrecognition pyaudio
python3 -m pip install --user git+https://github.com/cdown/srt.git@master || true

# --- 5. Ollama local AI ---
curl -fsSL https://ollama.com/download/ollama-linux-arm64 -o ollama.tgz
mkdir -p ~/ForgeOS/ollama && tar -xvzf ollama.tgz -C ~/ForgeOS/ollama --strip-components=1
~/ForgeOS/ollama/bin/ollama serve &

# --- 6. SoulMirror UI scaffold ---
mkdir -p ~/ForgeOS/ui
cd ~/ForgeOS/ui
rm -rf soulmirror-ui
npm create vite@latest soulmirror-ui -- --template react
cd soulmirror-ui
npm install
npm install tailwindcss postcss autoprefixer framer-motion @tensorflow-models/speech-commands @tensorflow/tfjs

# Tailwind init
npx tailwindcss init -p

# Inject Tailwind config defaults
cat > tailwind.config.js <<'EOF'
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ember: "#ff4500",
        smoke: "#333333",
      },
    },
  },
  plugins: [],
}
EOF

# --- 7. React Apparition Component ---
mkdir -p src/components

cat > src/components/ApparitionChat.jsx <<'EOF'
import React from "react";
import { motion } from "framer-motion";

export default function ApparitionChat({ messages }) {
  return (
    <div className="fixed bottom-4 left-4 space-y-4 z-50">
      {messages.map((msg, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="bg-smoke text-white px-4 py-2 rounded-lg shadow-lg border border-ember"
        >
          {msg}
        </motion.div>
      ))}
    </div>
  );
}
EOF

# --- 8. Hook into App.jsx ---
cat > src/App.jsx <<'EOF'
import React, { useState, useEffect } from "react";
import ApparitionChat from "./components/ApparitionChat";

function App() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if ("webkitSpeechRecognition" in window) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.onresult = (event) => {
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            const phrase = event.results[i][0].transcript.trim();
            setMessages((prev) => [...prev, `Heard: ${phrase}`]);
            fetch("/api/ollama", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ prompt: phrase }),
            })
              .then((res) => res.json())
              .then((data) => {
                if (data.response) {
                  setMessages((prev) => [...prev, `🔥 ${data.response}`]);
                }
              });
          }
        }
      };
      recognition.start();
    }
  }, []);

  return (
    <div className="w-full h-screen bg-black text-white">
      <h1 className="p-4 text-ember text-2xl font-bold">🪞 SoulMirror Active</h1>
      <ApparitionChat messages={messages} />
    </div>
  );
}

export default App;
EOF

# --- 9. Simple Ollama API bridge ---
mkdir -p ~/ForgeOS/ui/soulmirror-ui/api
cat > ~/ForgeOS/ui/soulmirror-ui/api/ollama.js <<'EOF'
import express from "express";
import bodyParser from "body-parser";
import { spawn } from "child_process";

const app = express();
app.use(bodyParser.json());

app.post("/api/ollama", (req, res) => {
  const { prompt } = req.body;
  let output = "";
  const ollama = spawn("~/ForgeOS/ollama/bin/ollama", ["run", "llama3", prompt], { shell: true });
  ollama.stdout.on("data", (data) => (output += data.toString()));
  ollama.on("close", () => res.json({ response: output.trim() }));
});

app.listen(3001, () => console.log("⚡ Ollama API on :3001"));
EOF

# --- 10. Boot info ---
echo "✅ ForgeOS wired: Voice hotword + Apparition + Ollama"
echo "Run UI with:"
echo "  cd ~/ForgeOS/ui/soulmirror-ui && npm run dev"
echo "Backend API:"
echo "  node ~/ForgeOS/ui/soulmirror-ui/api/ollama.js"
