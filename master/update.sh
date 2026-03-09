#!/bin/zsh
# FINAL SCRIPT - This version uses standard commands ONLY to avoid shell errors.
set -e

echo ">> Starting ForgeOS Build Process..."

# --- Dirs ---
# Using the standard mkdir -p command instead of the custom 'mk' shortcut.
echo ">> Creating directories using standard mkdir -p..."
mkdir -p src/components src/lib src/styles public/icons .github/workflows

# --- package.json ---
echo ">> Creating package.json..."
cat > package.json <<'EOF'
{
  "name": "forgeos-master", "private": true, "version": "1.0.0", "type": "module",
  "scripts": { "dev": "vite", "build": "tsc && vite build", "preview": "vite preview" },
  "dependencies": { "react": "^18.2.0", "react-dom": "^18.2.0" },
  "devDependencies": { "@types/react": "^18.2.37", "@types/react-dom": "^18.2.15", "@vitejs/plugin-react": "^4.2.0", "typescript": "^5.2.2", "vite": "^5.0.0" }
}
EOF

# --- index.html ---
echo ">> Creating a fresh index.html..."
cat > index.html <<'EOF'
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>ForgeOS • Command Center</title>
    <link rel="stylesheet" href="/src/styles/global.css" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
EOF

# --- Verification Step ---
echo ">> VERIFYING: Checking the first line of index.html..."
if ! grep -q "<!DOCTYPE html>" "index.html"; then
    echo ">> FATAL ERROR: DOCTYPE was NOT written to index.html."
    exit 1
fi
echo ">> VERIFICATION PASSED! The file is correct."
# --- End Verification ---

# --- Create all other project files ---
# (This is a minimal set to get the app running)
echo ">> Creating core application files..."
cat > tsconfig.json <<'EOF'
{
  "compilerOptions": { "target": "ES2020", "useDefineForClassFields": true, "lib": ["ES2020", "DOM", "DOM.Iterable"], "module": "ESNext", "skipLibCheck": true, "moduleResolution": "Bundler", "resolveJsonModule": true, "isolatedModules": true, "noEmit": true, "jsx": "react-jsx", "strict": true },
  "include": ["src"]
}
EOF

cat > vite.config.ts <<'EOF'
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 5173 },
  preview: { host: true, port: 5173 }
});
EOF

cat > src/main.tsx <<'EOF'
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/global.css';
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
EOF

cat > src/App.tsx <<'EOF'
import React from 'react';

export default function App() {
  return (
    <div>
      <h1>ForgeOS Command Center</h1>
      <p>Your immersive OS is building...</p>
    </div>
  );
}
EOF

cat > src/styles/global.css <<'EOF'
body { background: #000; color: #eee; font-family: sans-serif; text-align: center; padding-top: 5rem; }
h1 { color: #ff6a00; }
EOF

# --- Final Steps ---
echo ">> Installing fresh dependencies..."
npm install

echo ">> Staging all files..."
git add -A

echo ">> Committing files to your local repository..."
git commit -m "build: initial project structure from compatible script" || echo "No new changes to commit."

echo ">> Pushing the new commit to GitHub..."
git push origin master || git push origin main

echo ">> ✅ DONE! The process is complete. The fundamental error is fixed."
echo ">> You can now run 'npm run dev' to start the server."
#!/bin/zsh
# SCRIPT v4: THE IMMERSIVE WEB OS UPGRADE
# Integrates 3D graphics with R3F, fluid animations with Framer Motion,
# and adds Music/Video player modules in a futuristic dock.
set -e

echo ">> Beginning upgrade to ForgeOS: Immersive Web OS..."

# --- Directories ---
echo ">> Ensuring directory structure..."
mkdir -p src/components src/lib src/styles src/assets public

# --- package.json (UPGRADED with new libraries) ---
echo ">> Upgrading package.json with 3D and animation libraries..."
cat > package.json <<'EOF'
{
  "name": "forgeos-web-os",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": { "dev": "vite", "build": "tsc && vite build", "preview": "vite preview" },
  "dependencies": {
    "@react-three/drei": "^9.88.17",
    "@react-three/fiber": "^8.15.11",
    "framer-motion": "^10.16.5",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "three": "^0.158.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.37",
    "@types/react-dom": "^18.2.15",
    "@types/three": "^0.158.2",
    "@vitejs/plugin-react": "^4.2.0",
    "typescript": "^5.2.2",
    "vite": "^5.0.0"
  }
}
EOF

# --- index.html (Added Google Fonts for better typography) ---
echo ">> Enhancing index.html..."
cat > index.html <<'EOF'
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>ForgeOS • Immersive Web OS</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/src/styles/global.css" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
EOF

# --- tsconfig.json ---
echo ">> Creating tsconfig.json..."
# ... (same as before, can be kept)
cat > tsconfig.json <<'EOF'
{ "compilerOptions": { "target": "ES2020", "lib": ["ES2020", "DOM", "DOM.Iterable"], "module": "ESNext", "moduleResolution": "bundler", "skipLibCheck": true, "jsx": "react-jsx", "strict": true, "isolatedModules": true, "noEmit": true }, "include": ["src"] }
EOF


# --- vite.config.ts ---
echo ">> Creating vite.config.ts..."
# ... (same as before, can be kept)
cat > vite.config.ts <<'EOF'
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins: [react()], server: { host: true, port: 5173 } });
EOF


# --- src/main.tsx ---
echo ">> Creating main entry point..."
# ... (same as before)
cat > src/main.tsx <<'EOF'
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/global.css';
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
EOF


# --- src/App.tsx (MAJOR OVERHAUL) ---
echo ">> Overhauling App.tsx to be the OS Shell..."
cat > src/App.tsx <<'EOF'
import React, { useState } from 'react';
import { InteractiveCanvas } from './components/InteractiveCanvas';
import { Dock } from './components/Dock';
import { Terminal } from './components/Terminal';
import { MusicPlayer } from './components/MusicPlayer';
import { VideoPlayer } from './components/VideoPlayer';

type AppId = 'TERMINAL' | 'MUSIC' | 'VIDEO';

export default function App() {
  const [openApps, setOpenApps] = useState<Set<AppId>>(new Set());

  const toggleApp = (appId: AppId) => {
    setOpenApps(prev => {
      const newSet = new Set(prev);
      if (newSet.has(appId)) {
        newSet.delete(appId);
      } else {
        newSet.add(appId);
      }
      return newSet;
    });
  };

  return (
    <div className="shell">
      <InteractiveCanvas />
      <header className="topbar">
        <div className="brand-text">
          <span>🔥</span> ForgeOS
        </div>
      </header>
      
      {openApps.has('TERMINAL') && <Terminal onClose={() => toggleApp('TERMINAL')} />}
      {openApps.has('MUSIC') && <MusicPlayer onClose={() => toggleApp('MUSIC')} />}
      {openApps.has('VIDEO') && <VideoPlayer onClose={() => toggleApp('VIDEO')} />}

      <Dock onIconClick={toggleApp} />
    </div>
  );
}
EOF

# --- src/components/InteractiveCanvas.tsx (NEW - 3D Background) ---
echo ">> Building the 3D Interactive Canvas..."
cat > src/components/InteractiveCanvas.tsx <<'EOF'
import React from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { useRef } from 'react';
import { Mesh } from 'three';

function RotatingShape() {
  const meshRef = useRef<Mesh>(null!);
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.1;
      meshRef.current.rotation.y += delta * 0.15;
    }
  });
  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2, 0]} />
      <meshStandardMaterial color="#ff6a00" wireframe={true} />
    </mesh>
  );
}

export function InteractiveCanvas() {
  return (
    <div className="canvas-container">
      <Canvas>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} color="#8A2BE2" intensity={2} />
        <pointLight position={[-10, -10, -10]} color="#ff6a00" intensity={2} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <RotatingShape />
      </Canvas>
    </div>
  );
}
EOF

# --- src/components/Dock.tsx (NEW) ---
echo ">> Building the animated Dock..."
cat > src/components/Dock.tsx <<'EOF'
import React from 'react';
import { motion } from 'framer-motion';

const icons = [
  { id: 'TERMINAL', label: '📟', name: 'Terminal' },
  { id: 'MUSIC', label: '🎵', name: 'Music' },
  { id: 'VIDEO', label: '🎬', name: 'Video' },
];

export function Dock({ onIconClick }) {
  return (
    <div className="dock-container">
      <motion.div className="dock">
        {icons.map(icon => (
          <motion.div
            key={icon.id}
            className="dock-icon"
            onClick={() => onIconClick(icon.id)}
            whileHover={{ scale: 1.2, y: -10 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <span role="img" aria-label={icon.name}>{icon.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
EOF

# --- src/components/AppWindow.tsx (NEW - Reusable Draggable Window) ---
echo ">> Building the reusable App Window component..."
cat > src/components/AppWindow.tsx <<'EOF'
import React from 'react';
import { motion } from 'framer-motion';

export function AppWindow({ title, children, onClose }) {
  return (
    <motion.div
      className="app-window"
      drag
      dragConstraints={{ left: 0, right: window.innerWidth - 350, top: 0, bottom: window.innerHeight - 250 }}
      dragMomentum={false}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
    >
      <div className="window-header">
        <div className="title">{title}</div>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      <div className="window-content">
        {children}
      </div>
    </motion.div>
  );
}
EOF

# --- src/components/Terminal.tsx (UPDATED to use AppWindow) ---
echo ">> Upgrading Terminal to use AppWindow..."
cat > src/components/Terminal.tsx <<'EOF'
import React from 'react';
import { AppWindow } from './AppWindow';

export function Terminal({ onClose }) {
  return (
    <AppWindow title="ForgeOS Terminal" onClose={onClose}>
      <div className="terminal-body">
        <p>ForgeOS [Version 1.0.0]</p>
        <p>(c) Altered Phoenix. All rights reserved.</p>
        <p className="prompt">root@forgeos:~# <span className="cursor">█</span></p>
      </div>
    </AppWindow>
  );
}
EOF

# --- src/components/MusicPlayer.tsx (NEW) ---
echo ">> Creating the Music Player module..."
cat > src/components/MusicPlayer.tsx <<'EOF'
import React from 'react';
import { AppWindow } from './AppWindow';

export function MusicPlayer({ onClose }) {
  // In a real app, you'd load a track and use the Web Audio API for a visualizer.
  return (
    <AppWindow title="ForgeOS Music" onClose={onClose}>
      <div className="media-player">
        <h3>Now Playing: Cybernetic Dreams</h3>
        <p>Artist: Synthwave Sorcerer</p>
        <div className="visualizer-placeholder">
          {/* A real visualizer would render to a canvas here */}
          <div className="bar"></div><div className="bar"></div><div className="bar"></div>
        </div>
        <audio controls style={{width: '100%'}} />
      </div>
    </AppWindow>
  );
}
EOF

# --- src/components/VideoPlayer.tsx (NEW) ---
echo ">> Creating the Video Player module..."
cat > src/components/VideoPlayer.tsx <<'EOF'
import React from 'react';
import { AppWindow } from './AppWindow';

export function VideoPlayer({ onClose }) {
  return (
    <AppWindow title="ForgeOS Video" onClose={onClose}>
      <div className="media-player">
        {/* Replace with a real video source or an API like YouTube */}
        <video controls style={{width: '100%', borderRadius: '8px'}} />
        <p>Loading video...</p>
      </div>
    </AppWindow>
  );
}
EOF

# --- src/styles/global.css (MAJOR OVERHAUL) ---
echo ">> Applying futuristic Web OS theme..."
cat > src/styles/global.css <<'EOF'
:root {
  --bg: #000; --fg: #eee; --accent: #ff6a00; --primary-glow: #ff6a00; --secondary-glow: #8A2BE2;
  --glass: rgba(20, 20, 20, 0.6); --stroke: rgba(255, 255, 255, 0.1);
}
* { box-sizing: border-box; }
html, body, #root { height: 100%; margin: 0; padding: 0; background: var(--bg); color: var(--fg); font-family: 'Inter', sans-serif; overflow: hidden; }

.shell { position: relative; width: 100%; height: 100%; }
.canvas-container { position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: -1; }

.topbar { position: fixed; top: 0; left: 0; right: 0; padding: 1rem 1.5rem; z-index: 10; }
.brand-text { font-weight: 900; font-size: 1.5rem; background: linear-gradient(90deg, var(--primary-glow), var(--secondary-glow)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.brand-text span { font-size: 1.2rem; }

.dock-container { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 100; }
.dock { display: flex; gap: 10px; padding: 10px; background: var(--glass); backdrop-filter: blur(10px); border: 1px solid var(--stroke); border-radius: 20px; }
.dock-icon { width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; font-size: 2rem; cursor: pointer; }

.app-window {
  position: absolute; top: 20%; left: 25%; width: 500px; max-width: 90vw; background: var(--glass);
  backdrop-filter: blur(15px); border: 1px solid var(--stroke); border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5); z-index: 50; overflow: hidden;
}
.window-header { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: rgba(0,0,0,0.2); cursor: grab; }
.window-header:active { cursor: grabbing; }
.window-header .title { font-weight: bold; }
.window-header .close-btn { background: #ff5f57; border: none; width: 12px; height: 12px; border-radius: 50%; cursor: pointer; }
.window-content { padding: 1rem; }

.terminal-body { font-family: 'Courier New', Courier, monospace; color: #0f0; }
.terminal-body .prompt { display: flex; align-items: center; }
.terminal-body .cursor { background: #0f0; width: 10px; height: 1.2em; display: inline-block; animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { background: transparent; } }

.media-player h3 { margin-top: 0; }
.visualizer-placeholder { display: flex; align-items: flex-end; justify-content: center; height: 80px; gap: 4px; border: 1px solid var(--stroke); border-radius: 8px; margin-bottom: 1rem; }
.visualizer-placeholder .bar { width: 10px; background: var(--primary-glow); animation: dance 1s ease-in-out infinite alternate; }
.visualizer-placeholder .bar:nth-child(2) { height: 60%; animation-delay: 0.2s; }
.visualizer-placeholder .bar:nth-child(1) { height: 80%; animation-delay: 0.4s; }
@keyframes dance { from { height: 10%; } to { height: 90%; } }
EOF

# --- Final Steps ---
echo ">> Installing all new dependencies..."
npm install

echo ">> Staging all files for the new Web OS..."
git add -A

echo ">> Committing the upgrade to your local repository..."
git commit -m "feat: upgrade to immersive web os with 3d, framer motion, and media apps" || echo "No new changes to commit."

echo ">> Pushing the Web OS to GitHub..."
git push origin master || git push origin main

echo ">> ✅ UPGRADE COMPLETE! ForgeOS is now an Immersive Web OS."
echo ">> Run 'npm run dev' and witness the future."
