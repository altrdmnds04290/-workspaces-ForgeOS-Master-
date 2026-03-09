import React from "react";
import ImmersiveWorld from "../../immersive-ui/ImmersiveWorld";
import ImmersiveBroadcastLounge from "../../immersive-ui/ImmersiveBroadcastLounge";
import ImmersiveVaultHall from "../../immersive-ui/ImmersiveVaultHall";
import ImmersiveForgeCore from "../../immersive-ui/ImmersiveForgeCore";
import GlobalApparitionFeed from "../../soulmirror/apparition/GlobalApparitionFeed";
import EventScheduler from "../../community/events/EventScheduler";
import AutoReflectionPanel from "../../soulmirror/journal/AutoReflectionPanel";

export default function PersonaRouter({ persona, mood }) {
  return (
    <div>
      {persona==="ALT3R3D-PHO3NIX" && <ImmersiveWorld/>}
      {persona==="Altered-Minds" && <ImmersiveBroadcastLounge/>}
      {persona==="Essence" && <ImmersiveVaultHall/>}
      {persona==="ALT3R3D-PHO3NIX" && <ImmersiveForgeCore/>}
      <div className="mt-4 space-y-4">
        <GlobalApparitionFeed/>
        <EventScheduler/>
        <AutoReflectionPanel/>
        <p className="text-sm italic">Mood synced: {mood}</p>
      </div>
    </div>
  );
}
