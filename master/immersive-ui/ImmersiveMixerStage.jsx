import React, { useState } from "react";
import YouTubePlayer from "../music/youtube/YouTubePlayer";
import AudioMixer from "../music/mixer/AudioMixer";
import EQVisualizer from "../music/visualizer/EQVisualizer";
import EinahpetsRig from "../avatar/EinahpetsRig";
import MirrorMode from "../vision/mirror/MirrorMode";
import HaloParticles from "../vision/effects/HaloParticles";

export default function ImmersiveMixerStage() {
  const [player,setPlayer]=useState(null);
  const [audioElement,setAudioElement]=useState(null);

  const handleReady=(ytPlayer)=>{
    setPlayer(ytPlayer);
    const iframe=document.getElementById("yt-player");
    if(iframe){
      const audio=new Audio(iframe.src);
      setAudioElement(audio);
    }
  };

  return (
    <div className="bg-black text-white p-6 flex flex-col space-y-4 items-center">
      <h1 className="text-4xl font-bold">🎶 Immersive Mixer Stage</h1>
      <YouTubePlayer videoId="dQw4w9WgXcQ" onReady={handleReady}/>
      {audioElement && (
        <>
          <AudioMixer sources={[{name:"YT",audio:audioElement}]}/>
          <EQVisualizer audioElement={audioElement}/>
          <EinahpetsRig audioElement={audioElement}/>
          <MirrorMode/>
          <HaloParticles audioElement={audioElement}/>
        </>
      )}
    </div>
  );
}
