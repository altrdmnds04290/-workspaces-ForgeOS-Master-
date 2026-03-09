import React, { useState } from "react";
import { addPost } from "../../forge-core/db/db";
import { dropMeme } from "../memes/WorldMemeBot";

export default function EventScheduler() {
  const [title,setTitle]=useState("");
  const [time,setTime]=useState("");

  const schedule=()=>{
    addPost({id:Date.now(),user:"Event",content:`📅 ${title} at ${time}`});
    dropMeme();
    setTitle(""); setTime("");
  };

  return (
    <div className="bg-gray-800 text-white p-4 rounded">
      <h2 className="text-xl mb-2">📅 Schedule Event</h2>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="text-black p-1 m-1"/>
      <input value={time} onChange={e=>setTime(e.target.value)} placeholder="Time" className="text-black p-1 m-1"/>
      <button onClick={schedule} className="bg-purple-600 px-2 py-1">Add</button>
    </div>
  );
}
