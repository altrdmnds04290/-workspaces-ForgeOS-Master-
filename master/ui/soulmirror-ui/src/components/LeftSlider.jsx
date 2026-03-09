import { useEffect, useState } from "react";
import axios from "axios";
import useHaptics from "../hooks/useHaptics";

export default function LeftSlider({ setTab }){
  const [open,setOpen] = useState(false);
  const { vibrate } = useHaptics();

  useEffect(()=>{
    const intv = setInterval(async()=>{
      try {
        const res = await axios.get("http://localhost:5002/slider/state");
        if(res.data.active){
          setTab(res.data.active);
        }
      }catch(e){}
    },2000);
    return ()=>clearInterval(intv);
  },[setTab]);

  return (
    <div
      className={`fixed top-0 left-0 h-full w-72 bg-zinc-900/90 shadow-xl z-40 transform transition-transform ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
      onTouchStart={()=>{setOpen(!open); vibrate([20,40,20]);}}
    >
      <div className="p-4 text-white space-y-2">
        <button onClick={()=>setTab("feed")}>Feed</button>
        <button onClick={()=>setTab("music")}>Music</button>
        <button onClick={()=>setTab("assistant")}>Assistant</button>
      </div>
    </div>
  );
}
