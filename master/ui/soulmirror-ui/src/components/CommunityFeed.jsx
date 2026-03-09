import { useState,useEffect } from "react";
import axios from "axios";

export default function CommunityFeed(){
  const [posts,setPosts]=useState([]);
  const [text,setText]=useState("");

  const load=()=>axios.get("http://localhost:5003/community/posts").then(r=>setPosts(r.data));
  useEffect(()=>{load();},[]);

  const submit=async()=>{
    if(!text.trim()) return;
    await axios.post("http://localhost:5003/community/posts",{author:"me",text});
    setText(""); load();
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex space-x-2">
        <input className="flex-1 p-2 text-black" value={text} onChange={e=>setText(e.target.value)} placeholder="Say something..."/>
        <button onClick={submit} className="bg-emerald-600 px-4">Post</button>
      </div>
      <div className="space-y-4">
        {posts.map(p=>(
          <div key={p.id} className="p-3 bg-zinc-800 rounded">
            <p className="font-bold">{p.author}</p>
            <p>{p.text}</p>
            <div className="ml-4 mt-2 space-y-1">
              {p.comments.map((c,i)=><p key={i}><span className="font-bold">{c.author}: </span>{c.text}</p>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
