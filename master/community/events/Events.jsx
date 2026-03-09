import React, { useEffect, useState } from "react";

export default function Events() {
  const [events, setEvents] = useState([]);

  useEffect(()=>{
    async function fetchEvents() {
      try {
        const res = await fetch("/api/community/events");
        const data = await res.json();
        setEvents(data);
      } catch(e) {
        console.error(e);
      }
    }
    fetchEvents();
  },[]);

  return (
    <div className="p-6 bg-black text-white min-h-screen">
      <h1 className="text-3xl mb-4">📅 Smoke Circles</h1>
      {events.map(ev=>(
        <div key={ev.id} className="bg-gray-800 p-4 mb-2 rounded">
          <h2 className="text-xl">{ev.title}</h2>
          <p>{ev.date}</p>
        </div>
      ))}
    </div>
  );
}
