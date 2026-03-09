import React, { useState } from "react";
import YouTubePlayer from "../music/youtube/YouTubePlayer";
import BeatVisualizer from "../music/visualizer/BeatVisualizer";
import EinahpetsGroove from "../avatar/EinahpetsGroove";
import CameraMood from "../vision/camera/CameraMood";
import SmokyApparitionFX from "../vision/effects/SmokyApparitionFX";
import VoiceControl from "../voice/VoiceControl";
import { postFromMood, postFromSong } from "../community/auto/PostEngine";

export default function ImmersiveArena() {
  const [player,setPlayer]=useState(null);
  const [audioElement,setAudioElement]=useState(null);
  const [mood,setMood]=useState("neutral");

  const handleReady=(ytPlayer)=>{
    setPlayer(ytPlayer);
    postFromSong("YouTube track");
    const iframe=document.getElementById("yt-player");
    if(iframe){
      setAudioElement(new Audio(iframe.src));
    }
  };

  const handleCommand=(cmd)=>{
    if(cmd.includes("play")) player?.playVideo();
    if(cmd.includes("pause")) player?.pauseVideo();
    if(cmd.includes("happy")){setMood("happy"); postFromMood("happy");}
    if(cmd.includes("angry")){setMood("angry"); postFromMood("angry");}
    if(cmd.includes("neutral")){setMood("neutral"); postFromMood("neutral");}
  };

  return (
    <div className="flex flex-col items-center p-4 bg-black text-white space-y-4">
      <h1 className="text-3xl">Immersive Arena</h1>
      <YouTubePlayer videoId="dQw4w9WgXcQ" onReady={handleReady}/>
      {audioElement && <BeatVisualizer audioElement={audioElement}/>}
      {audioElement && <EinahpetsGroove audioElement={audioElement} mood={mood}/>}
      <CameraMood onMood={(m)=>{setMood(m); postFromMood(m);}}/>
      <SmokyApparitionFX message={`Mood: ${mood}`}/>
      <VoiceControl onCommand={handleCommand}/>
    </div>
  );
}
