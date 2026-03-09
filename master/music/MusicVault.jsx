import React, { useEffect, useState } from "react";
import { listFiles, getFile } from "../forge-drive/ForgeDrive";
import { addPost } from "../forge-core/db/db";

export default function MusicVault() {
  const [tracks,setTracks]=useState([]);

  useEffect(()=>{
    listFiles().then(keys=>{
      setTracks(keys.filter(k=>k.startsWith("music-")));
    });
  },[]);

  const play=async key=>{
    const blob=await getFile(key);
    const url=URL.createObjectURL(blob);
    const audio=new Audio(url);
    audio.play();
  };

  const share=async key=>{
    addPost({id:Date.now(),user:"Music",content:`🎶 New track unlocked: ${key}`});
  };

  return (
    <div className="bg-gray-800 text-white p-4 rounded">
      <h2 className="text-xl font-bold">🎶 Music Vault</h2>
      <p>Saved albums and loops offline</p>
      <ul>
        {tracks.map((t,i)=>
          <li key={i} className="flex justify-between my-1">
            {t}
            <span>
              <button onClick={()=>play(t)} className="bg-green-600 px-2 mx-1">▶️</button>
              <button onClick={()=>share(t)} className="bg-purple-600 px-2 mx-1">Share</button>
            </span>
          </li>
        )}
      </ul>
    </div>
  );
}
