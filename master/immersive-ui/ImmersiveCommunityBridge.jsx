import React, { useEffect } from "react";
import GlobalApparitionFeed from "../soulmirror/apparition/GlobalApparitionFeed";
import EventScheduler from "../community/events/EventScheduler";
import AutoReflectionPanel from "../soulmirror/journal/AutoReflectionPanel";
import { dropMeme } from "../community/memes/WorldMemeBot";

export default function ImmersiveCommunityBridge() {
  useEffect(()=>{
    const id=setInterval(()=>dropMeme(),60000*5);
    return ()=>clearInterval(id);
  },[]);

  return (
    <div className="bg-black text-white p-4 space-y-4">
      <h1 className="text-2xl font-bold">🌐 Forge Community Bridge</h1>
      <GlobalApparitionFeed/>
      <EventScheduler/>
      <AutoReflectionPanel/>
    </div>
  );
}
