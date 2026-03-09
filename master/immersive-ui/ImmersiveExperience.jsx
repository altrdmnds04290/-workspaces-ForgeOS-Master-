import React, { useState } from "react";
import YouTubePlayer from "../music/youtube/YouTubePlayer";
import BeatVisualizer from "../music/visualizer/BeatVisualizer";
import LipSyncAvatar from "../avatar/LipSyncAvatar";
import EinahpetsAvatar from "../avatar/EinahpetsAvatar";
import CameraMood from "../vision/camera/CameraMood";
import CameraFX from "../vision/camera/CameraFX";
import VoiceControl from "../voice/VoiceControl";
import { autoPost } from "../community/auto/AutoPoster";

export default function ImmersiveExperience() {
  const [player,setPlayer] = useState(null);
  const [audioElement,setAudioElement] = useState(null);
  const [mood,setMood] = useState("neutral");
  const [lipSync,setLipSync] = useState(10);

  const handleReady = (ytPlayer) => {
    setPlayer(ytPlayer);
    const iframe = document.getElementById("yt-player");
    if (iframe) {
      setAudioElement(new Audio(iframe.src));
    }
  };

  const handleCommand = (cmd) => {
    if(cmd.includes("play")) { player?.playVideo(); autoPost("Started playback"); }
    if(cmd.includes("pause")) { player?.pauseVideo(); autoPost("Paused playback"); }
    if(cmd.includes("happy")) setMood("happy");
    if(cmd.includes("angry")) setMood("angry");
    if(cmd.includes("neutral")) setMood("neutral");
  };

  return (
    <div className="flex flex-col items-center bg-black text-white p-4 space-y-4">
      <YouTubePlayer videoId="dQw4w9WgXcQ" onReady={handleReady}/>
      {audioElement && <BeatVisualizer audioElement={audioElement}/>}
      {audioElement && <LipSyncAvatar audioElement={audioElement} mood={mood}/>}
      <EinahpetsAvatar mood={mood} lipSyncValue={lipSync}/>
      <CameraMood onMood={(m)=>{setMood(m); autoPost(`Mood shifted to ${m}`);}}/>
      <CameraFX audioElement={audioElement}/>
      <VoiceControl onCommand={handleCommand}/>
    </div>
  );
}
