import React, { useState } from "react";
import { logMood } from "./MoodJournal";

export default function DailyJournal() {
  const [entries,setEntries]=useState([]);
  const moods=["happy","angry","neutral"];

  const writeEntry=(m)=>{
    const entry=logMood(m);
    setEntries([...entries,entry]);
  };

  return (
    <div className="bg-gray-900 text-white p-4 rounded">
      <h2 className="text-xl font-bold">📖 Daily Journal</h2>
      {moods.map(m=>
        <button key={m} onClick={()=>writeEntry(m)} className="px-3 py-1 bg-purple-700 m-1">{m}</button>
      )}
      <ul>
        {entries.map((e,i)=><li key={i}>{e.content}</li>)}
      </ul>
    </div>
  );
}
