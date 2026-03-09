import React, { useEffect, useState } from "react";
import { analyzePersona } from "../persona/PersonaEngine";
import ApparitionUI from "../apparition/ApparitionUI";

export default function SoulMirrorImmersive() {
  const [persona, setPersona] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const inputs = ["music","vision","community"];
    const result = analyzePersona(inputs);
    setPersona(result);
    setMessages([
      "🌀 Your essence is detected...",
      `Mood aligned: ${result.mood}`,
      "ForgeOS adapts to your soul signature."
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center space-y-4">
      <h1 className="text-4xl font-bold">SoulMirror Immersion</h1>
      {messages.map((m,i)=><ApparitionUI key={i} message={m}/>)}
    </div>
  );
}
