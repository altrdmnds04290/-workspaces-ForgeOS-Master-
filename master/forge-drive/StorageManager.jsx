import React, { useEffect, useState } from "react";
import { putFile,getFile,listFiles,deleteFile,spaceUsed } from "./ForgeDrive";

export default function StorageManager() {
  const [files,setFiles]=useState([]);
  const [usage,setUsage]=useState(0);

  const refresh=async()=>{
    const f=await listFiles();
    setFiles(f);
    const u=await spaceUsed();
    setUsage(u);
  };

  useEffect(()=>{refresh();},[]);

  const upload=async e=>{
    const file=e.target.files[0];
    if(file){
      await putFile(file.name,file);
      refresh();
    }
  };

  const download=async k=>{
    const blob=await getFile(k);
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;
    a.download=k;
    a.click();
  };

  const del=async k=>{
    await deleteFile(k);
    refresh();
  };

  return (
    <div className="bg-gray-800 text-white p-4 rounded">
      <h2 className="text-xl">💾 ForgeDrive Storage</h2>
      <p>Used: {(usage/1024/1024).toFixed(2)} MB</p>
      <input type="file" onChange={upload} className="my-2"/>
      <ul>
        {files.map((k,i)=>
          <li key={i} className="flex justify-between">
            {k}
            <span>
              <button onClick={()=>download(k)} className="bg-green-600 px-2 mx-1">⬇️</button>
              <button onClick={()=>del(k)} className="bg-red-600 px-2 mx-1">🗑️</button>
            </span>
          </li>
        )}
      </ul>
    </div>
  );
}
