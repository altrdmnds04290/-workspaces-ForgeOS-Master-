import React, { useState } from "react";
import MicLipSync from "../music/mic/MicLipSync";
import EinahpetsRig2D from "../vision/
cd /workspaces/ForgeOS-Master/

# === community/memes/MemeGenerator.js ===
mkdir -p community/memes
cat > community/memes/MemeGenerator.js <<'EOF'
import { addPost } from "../../forge-core/db/db.js";

const templates=[
  "🔥 When the bass drops, my soul does too.",
  "🌫️ Lost in smoke, found in vibe.",
  "🦅 Phoenix never dies, just remixes.",
  "🦄 Altered minds, altered times."
];

export function generateMeme() {
  const t=templates[Math.floor(Math.random()*templates.length)];
  const post={id:Date.now(),user:"MemeBot",content:t};
  return addPost(post);
}
