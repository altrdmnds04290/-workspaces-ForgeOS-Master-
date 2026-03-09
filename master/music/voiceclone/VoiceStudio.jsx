import React, { useState } from "react";

export default function VoiceStudio() {
  const [prompt, setPrompt] = useState("");
  const [audioUrl, setAudioUrl] = useState(null);

  const synthesize = async () => {
    try {
      const res = await fetch("/api/voiceclone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      setAudioUrl(data.url);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl mb-4">🎤 Voice Studio</h1>
      <textarea value={prompt} onChange={e => setPrompt(e.target.value)} className="p-2 w-full text-black" rows={3}></textarea>
      <button onClick={synthesize} className="mt-2 bg-purple-700 px-4 py-2">Clone Voice</button>
      {audioUrl && <audio controls src={audioUrl} className="mt-4"/>}
    </div>
  );
}
