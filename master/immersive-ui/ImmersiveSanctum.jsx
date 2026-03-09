import React, { useState } from "react";
import YouTubePlayer from "../music/youtube/YouTubePlayer";
import BeatVisualizer from "../music/visualizer/BeatVisualizer";
import EinahpetsLipSyncDance from "../avatar/EinahpetsLipSyncDance";
import ReactiveSmokeFX from "../vision/effects/ReactiveSmokeFX";
import CameraMood from "../vision/camera/CameraMood";
import VoiceControl from "../voice/VoiceControl";
import { postFromMood } from "../community/auto/PostEngine";
import { startMoodLoop } from "../soulmirror/awareness/ActiveMoodLoop";

export default function ImmersiveSanctum() {
  const [player,setPlayer]=useState(null);
  const [audioElement,setAudioElement]=useState(null);
  const [mood,setMood]=useState("neutral");

  const handleReady=(ytPlayer)=>{
    setPlayer(ytPlayer);
    const iframe=document.getElementById("yt-player");
    if(iframe){
      setAudioElement(new Audio(iframe.src));
    }
    startMoodLoop(()=>mood);
  };

  const handleCommand=(cmd)=>{
    if(cmd.includes("play")) player?.playVideo();
    if(cmd.includes("pause")) player?.pauseVideo();
    if(cmd.includes("happy")){setMood("happy"); postFromMood("happy");}
    if(cmd.includes("angry")){setMood("angry"); postFromMood("angry");}
    if(cmd.includes("neutral")){setMood("neutral"); postFromMood("neutral");}
  };

  return (
    <div className="bg-black text-white p-6 flex flex-col items-center space-y-4">
      <h1 className="text-4xl font-bold">🕯️ Immersive Sanctum</h1>
      <YouTubePlayer videoId="dQw4w9WgXcQ" onReady={handleReady}/>
      {audioElement && <BeatVisualizer audioElement={audioElement}/>}
      {audioElement && <EinahpetsLipSyncDance audioElement={audioElement} mood={mood}/>}
      {audioElement && <ReactiveSmokeFX audioElement={audioElement}/>}
      <CameraMood onMood={(m)=>{setMood(m); postFromMood(m);}}/>
      <VoiceControl onCommand={handleCommand}/>
    </div>
  );
}
