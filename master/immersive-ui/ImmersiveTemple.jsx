import React, { useState } from "react";
import YouTubePlayer from "../music/youtube/YouTubePlayer";
import Einahpets3D from "../avatar/Einahpets3D";
import CameraAuraFX from "../vision/effects/CameraAuraFX";
import VoiceControl from "../voice/VoiceControl";
import { startActiveMoodMic } from "../soulmirror/awareness/ActiveListenerMood";
import { schedulePosts } from "../community/auto/PostScheduler";

export default function ImmersiveTemple() {
  const [player,setPlayer]=useState(null);
  const [audioElement,setAudioElement]=useState(null);
  const [mood,setMood]=useState("neutral");

  const handleReady=(ytPlayer)=>{
    setPlayer(ytPlayer);
    const iframe=document.getElementById("yt-player");
    if(iframe){
      setAudioElement(new Audio(iframe.src));
    }
    startActiveMoodMic(setMood);
    schedulePosts(["happy","neutral","angry"]);
  };

  const handleCommand=(cmd)=>{
    if(cmd.includes("play")) player?.playVideo();
    if(cmd.includes("pause")) player?.pauseVideo();
    if(cmd.includes("happy")) setMood("happy");
    if(cmd.includes("angry")) setMood("angry");
    if(cmd.includes("neutral")) setMood("neutral");
  };

  return (
    <div className="bg-black text-white p-6 flex flex-col items-center space-y-4">
      <h1 className="text-5xl font-bold">⛩️ Immersive Temple</h1>
      <YouTubePlayer videoId="dQw4w9WgXcQ" onReady={handleReady}/>
      {audioElement && <Einahpets3D audioElement={audioElement} mood={mood}/>}
      <CameraAuraFX mood={mood}/>
      <VoiceControl onCommand={handleCommand}/>
    </div>
  );
}
