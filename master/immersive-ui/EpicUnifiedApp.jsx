import React, { useState, useEffect } from "react";
import { SlideProvider } from "../slidesease/SlideProvider";
import GlobalLayout from "../overlay/GlobalLayout";
import RightDockExtras from "../overlay/RightDockExtras";
import SlideDownPanel from "../overlay/SlideDownPanel";
import QuickMenuOverlay from "../overlay/QuickMenuOverlay";
import { useMoodSync } from "../soulmirror/mood/MoodSync";
import { useAvatarLifeSim } from "../world/AvatarLifeSim";
import { useAvatarIdleExtend } from "../world/AvatarIdleExtend";
import PersonaRouter from "../system/persona-router/PersonaRouter";
import SanityReport from "../system/sanity/SanityReport";
import ImmersiveCommunityBridge from "./ImmersiveCommunityBridge";
import AvatarRigExtended from "../avatar/AvatarRigExtended";
import { igniteForge } from "../system/final/ForgeEpic";
import { sealTheForge } from "../system/final/ForgeSeal";
import CopyrightOverlay from "../overlay/CopyrightOverlay";
import GlitchIntro from "../overlay/GlitchIntro";

export default function EpicUnifiedApp({persona:bootPersona}) {
  const mood=useMoodSync();
  const state=useAvatarLifeSim();
  useAvatarIdleExtend(state);
  const persona=bootPersona||localStorage.getItem("brand")||"ALT3R3D-PHO3NIX";
  const [shortcut,setShortcut]=useState(null);
  const [booted,setBooted]=useState(false);

  useEffect(()=>{
    igniteForge();
    sealTheForge();
  },[]);

  return (
    <SlideProvider>
      <GlobalLayout mood={mood}>
        {!booted && <GlitchIntro onDone={()=>setBooted(true)}/>}
        {booted && (
          <>
            <SlideDownPanel/>
            <RightDockExtras/>
            <PersonaRouter persona={persona} mood={mood}/>
            <div className="mt-4 space-y-4 relative">
              <SanityReport/>
              <ImmersiveCommunityBridge/>
              <div className="absolute bottom-20 right-24">
                <AvatarRigExtended state={state}/>
              </div>
            </div>
            <QuickMenuOverlay onSelect={setShortcut} persona={persona}/>
            {shortcut && <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-purple-700 text-white px-3 py-1 rounded animate-pulse">Shortcut triggered: {shortcut}</p>}
            <CopyrightOverlay/>
          </>
        )}
      </GlobalLayout>
    </SlideProvider>
  );
}
