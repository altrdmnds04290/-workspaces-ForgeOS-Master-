import { useState } from "react";
import axios from "axios";

export default function MusicForge() {
  const [album,setAlbum] = useState("Phoenix Rising");
  const [track,setTrack] = useState("");
  const [prompt,setPrompt] = useState("");
  const [status,setStatus] = useState("");

  const generate = async () => {
    setStatus("Generating...");
    try {
      await axios.post("http://localhost:5002/music/generate", {
        album, track, prompt
      });
      setStatus("✅ Done");
    } catch(e) {
      setStatus("❌ Error");
      console.error(e);
    }
  };

  return (
    <div className="p-4 bg-zinc-900/80 h-full flex flex-col space-y-4">
      <h2 className="text-xl font-bold">🎵 Music Forge</h2>
      <input value={album} onChange={e=>setAlbum(e.target.value)} placeholder="Album" className="p-2 rounded bg-zinc-800"/>
      <input value={track} onChange={e=>setTrack(e.target.value)} placeholder="Track" className="p-2 rounded bg-zinc-800"/>
      <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Beat / vibe prompt" className="p-2 rounded bg-zinc-800 h-24"/>
      <button onClick={generate} className="bg-emerald-600 px-4 py-2 rounded">Forge Track</button>
      <div>{status}</div>
    </div>
  );
}
