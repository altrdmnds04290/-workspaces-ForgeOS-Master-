import React, { useEffect, useState } from "react";
import { getPosts } from "../../forge-core/db/db";

export default function GlobalApparitionFeed() {
  const [messages,setMessages]=useState([]);

  useEffect(()=>{
    const interval=setInterval(()=>{
      setMessages(getPosts().slice(-10));
    },5000);
    return ()=>clearInterval(interval);
  },[]);

  return (
    <div className="bg-black text-white p-4 rounded">
      <h2 className="text-xl mb-2">🌫️ Apparition Feed</h2>
      <ul className="space-y-1">
        {messages.map((m,i)=>
          <li key={i} className="text-purple-300">{m.user}: {m.content}</li>
        )}
      </ul>
    </div>
  );
}
