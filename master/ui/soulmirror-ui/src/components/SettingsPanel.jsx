import { useState,useEffect } from "react";
import axios from "axios";

export default function SettingsPanel({username}){
  const [settings,setSettings]=useState({});

  useEffect(()=>{
    axios.get(`http://localhost:5004/profiles/${username}`)
    .then(r=>setSettings(r.data.settings));
  },[username]);

  const toggle=(key)=>{
    const newSet={...settings,[key]:!settings[key]};
    setSettings(newSet);
    axios.put(`http://localhost:5004/profiles/${username}`,{settings:newSet});
  };

  return (
    <div className="p-4 bg-zinc-800 rounded space-y-2">
      <h2 className="font-bold text-xl">Settings</h2>
      <div>
        <label>
          <input type="checkbox" checked={settings.notifications||false} onChange={()=>toggle("notifications")}/>
          Notifications
        </label>
      </div>
      <div>
        Theme: {settings.theme}
        <button onClick={()=>toggle("theme")} className="ml-2 bg-indigo-600 px-2">Switch</button>
      </div>
    </div>
  );
}
