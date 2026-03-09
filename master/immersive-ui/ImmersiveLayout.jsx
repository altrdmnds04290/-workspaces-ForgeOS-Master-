import React from "react";
import SmokeApparition from "../soulmirror/apparition/SmokeApparition";
import Avatar from "../avatar/Avatar";
import VoiceControl from "../voice/VoiceControl";

export default function ImmersiveLayout({children, mood, onCommand}) {
  return (
    <div className="relative min-h-screen bg-gradient-to-tr from-black via-purple-950 to-black overflow-hidden">
      <div className="absolute top-4 left-4">
        <Avatar mood={mood}/>
      </div>
      <div className="absolute top-4 right-4">
        <SmokeApparition text="ForgeOS Immersion Active"/>
      </div>
      <div className="absolute bottom-4 right-4">
        <VoiceControl onCommand={onCommand}/>
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
