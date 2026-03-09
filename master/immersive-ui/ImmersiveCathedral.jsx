import React, { useState } from "react";
import ReactiveEQ from "../music/effects/ReactiveEQ";
import FullRig from "../avatar/FullRig";
import ParticleHalo from "../vision/effects/ParticleHalo";
import ProphecyRecall from "../soulmirror/memory/ProphecyRecall";
import YouTubePlayer from "../music/youtube/YouTubePlayer";

export default function ImmersiveCathedral() {
  const [player,setPlayer]=useState(null);
  const [audioElement,setAudioElement]=useState(null);

  const handleReady=(ytPlayer)=>{
    setPlayer(ytPlayer);
    const iframe=document.getElementById("yt-player");
    if(iframe){
      setAudioElement(new Audio(iframe.src));
    }
  };

  return (
    <div className="bg-black text-white p-6 flex flex-col items-center space-y-6">
      <h1 className="text-5xl font-bold">⛪ Immersive Cathedral</h1>
      <YouTubePlayer videoId="dQw4w9WgXcQ" onReady={handleReady}/>
      {audioElement && (
        <>
          <ReactiveEQ audioElement={audioElement}/>
          <FullRig audioElement={audioElement}/>
          <ParticleHalo audioElement={audioElement}/>
        </>
      )}
      <ProphecyRecall/>
    </div>
  );
}
