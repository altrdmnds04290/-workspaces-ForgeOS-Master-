import React, { useState } from "react";
import GlitchIntro from "../../bootloader/GlitchIntro";
import BiosScreen from "../../bootloader/BiosScreen";
import PersonaSelect from "../../bootloader/PersonaSelect";
import ImmersiveUnifiedApp from "../../immersive-ui/ImmersiveUnifiedApp";

export default function BootChain() {
  const [stage,setStage]=useState("glitch");
  const [persona,setPersona]=useState(null);

  if(stage==="glitch") return <GlitchIntro onDone={()=>setStage("bios")}/>;
  if(stage==="bios") return <BiosScreen onDone={()=>setStage("persona")}/>;
  if(stage==="persona") return <PersonaSelect onChoose={id=>{
    localStorage.setItem("brand",id);
    setPersona(id);
    setStage("app");
  }}/>;
  return <ImmersiveUnifiedApp persona={persona}/>;
}
