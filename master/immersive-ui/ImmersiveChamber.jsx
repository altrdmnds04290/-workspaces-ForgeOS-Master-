import React, { useState } from "react";
import YouTubePlayer from "../music/youtube/YouTubePlayer";
import BeatVisualizer from "../music/visualizer/BeatVisualizer";
import EinahpetsAvatar from "../avatar/EinahpetsAvatar";
import EinahpetsDance from "../avatar/EinahpetsDance";
import CameraMood from "../vision/camera/CameraMood";
import CameraFX from "../vision/camera/CameraFX";
import VoiceControl from "../voice/VoiceControl";
import { startDaemon } from "../soulmirror/daemon/ForgeDaemon";

export default function ImmersiveChamber() {
  const [player,setPlayer] = useState(null);
  const [audioElement,setAudioElement] = useState(null);
  const [mood,setMood] = useState("neutral");

  const handleReady=(ytPlayer)=>{
    setPlayer(ytPlayer);
    const iframe=document.getElementById("yt-player");
    if(iframe){
      setAudioElement(new Audio(iframe.src));
    }
    startDaemon();
  };

  const handleCommand=(cmd)=>{
    if(cmd.includes("play")) player?.playVideo();
    if(cmd.includes("pause")) player?.pauseVideo();
    if(cmd.includes("happy")) setMood("happy");
    if(cmd.includes("angry")) setMood("angry");
    if(cmd.includes("neutral")) setMood("neutral");
  };

  return (
    <div className="flex flex-col items-center bg-black text-white space-y-4 p-4">
      <h1 className="text-4xl font-bold">🌌 Immersive Chamber</h1>
      <YouTubePlayer videoId="dQw4w9WgXcQ" onReady={handleReady}/>
      {audioElement && <BeatVisualizer audioElement={audioElement}/>}
      <EinahpetsAvatar mood={mood} lipSyncValue={20}/>
      {audioElement && <EinahpetsDance audioElement={audioElement}/>}
      <CameraMood onMood={(m)=>setMood(m)}/>
      <CameraFX audioElement={audioElement}/>
      <VoiceControl onCommand={handleCommand}/>
    </div>
  );
}
