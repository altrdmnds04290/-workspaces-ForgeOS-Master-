import { useState,useEffect } from "react";
import axios from "axios";

export default function ProfileCard({username}){
  const [profile,setProfile]=useState(null);
  const [edit,setEdit]=useState(false);
  const [bio,setBio]=useState("");

  useEffect(()=>{
    axios.get(`http://localhost:5004/profiles/${username}`)
    .then(r=>{setProfile(r.data); setBio(r.data.bio);})
    .catch(()=>setProfile(null));
  },[username]);

  const save=async()=>{
    await axios.put(`http://localhost:5004/profiles/${username}`,{bio});
    const r=await axios.get(`http://localhost:5004/profiles/${username}`);
    setProfile(r.data); setEdit(false);
  };

  if(!profile) return <div>No profile found.</div>;
  return (
    <div className="p-4 bg-zinc-800 rounded">
      <h2 className="font-bold text-xl">{profile.display}</h2>
      {edit?(
        <div>
          <textarea value={bio} onChange={e=>setBio(e.target.value)} className="w-full text-black"/>
          <button onClick={save} className="bg-emerald-600 px-2">Save</button>
        </div>
      ):(
        <p>{profile.bio}</p>
      )}
      <button onClick={()=>setEdit(!edit)} className="mt-2 bg-indigo-600 px-2">
        {edit?"Cancel":"Edit"}
      </button>
    </div>
  );
}
