import React, { useState } from "react";
import { join, leave, list } from "./PresenceEngine";

export default function PresencePanel() {
  const [users,setUsers]=useState(list());

  const add=()=>{join("Guest"+Date.now());setUsers(list());};
  const rem=()=>{leave(users[users.length-1]);setUsers(list());};

  return (
    <div className="bg-gray-800 p-4 text-white rounded">
      <h2 className="text-xl">👥 Presence</h2>
      <p>Online: {users.join(", ")}</p>
      <button onClick={add} className="bg-green-600 px-2 py-1 m-1">Join Guest</button>
      <button onClick={rem} className="bg-red-600 px-2 py-1 m-1">Leave Last</button>
    </div>
  );
}
