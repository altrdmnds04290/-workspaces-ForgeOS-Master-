import React, { useState } from "react";

export default function AlbumManager() {
  const [albums, setAlbums] = useState([{name:"Phoenix Rising",tracks:["Intro","Flame"]}]);
  const [newAlbum, setNewAlbum] = useState("");

  const addAlbum = () => {
    if (!newAlbum.trim()) return;
    setAlbums([...albums, {name:newAlbum, tracks:[]}]);
    setNewAlbum("");
  };

  return (
    <div className="p-6 min-h-screen bg-gradient-to-r from-black to-purple-950 text-white">
      <h1 className="text-3xl mb-4">📀 Album Manager</h1>
      <div className="mb-4">
        <input value={newAlbum} onChange={e=>setNewAlbum(e.target.value)} placeholder="New Album" className="p-2 text-black"/>
        <button onClick={addAlbum} className="ml-2 px-4 py-2 bg-purple-700">Add</button>
      </div>
      {albums.map((a,i)=>(
        <div key={i} className="bg-gray-800 p-4 mb-2 rounded">
          <h2 className="text-xl font-bold">{a.name}</h2>
          <ul>{a.tracks.map((t,j)=><li key={j}>{t}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}
