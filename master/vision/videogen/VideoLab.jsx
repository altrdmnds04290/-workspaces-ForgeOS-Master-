import React, { useState } from "react";

export default function VideoLab() {
  const [prompt, setPrompt] = useState("");
  const [videoUrl, setVideoUrl] = useState(null);

  const generateVideo = async () => {
    try {
      const res = await fetch("/api/vision/video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      setVideoUrl(data.url);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-black text-white">
      <h1 className="text-3xl mb-4">🎥 Video Lab</h1>
      <input value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Scene description..." className="p-2 text-black"/>
      <button onClick={generateVideo} className="ml-2 bg-purple-600 px-4 py-2">Generate</button>
      {videoUrl && <video controls src={videoUrl} className="mt-4" />}
    </div>
  );
}
