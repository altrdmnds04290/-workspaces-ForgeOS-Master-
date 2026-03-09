import React, { useState } from "react";
import { broadcast } from "./Broadcast";

export default function BroadcastPanel() {
  const [msg,setMsg]=useState("");

  const send=()=>{
    broadcast(msg);
    setMsg("");
  };

  return (
    <div className="bg-gray-900 p-4 text-white rounded">
      <h2 className="text-xl">📣 Broadcast</h2>
      <input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Message" className="text-black p-1"/>
      <button onClick={send} className="bg-purple-600 px-3 py-1 ml-2">Send</button>
    </div>
  );
}
