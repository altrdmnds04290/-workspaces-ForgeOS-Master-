import React, { useState, useEffect } from "react";
import { putFile, listFiles, getFile } from "../forge-drive/ForgeDrive";
import { addPost } from "../forge-core/db/db";

export default function ForgeStoreSpace() {
  const [items,setItems]=useState([]);

  useEffect(()=>{
    listFiles().then(keys=>{
      setItems(keys.filter(k=>k.startsWith("merch-")));
    });
  },[]);

  const preview=async key=>{
    const blob=await getFile(key);
    const url=URL.createObjectURL(blob);
    window.open(url,"_blank");
  };

  const share=async key=>{
    addPost({id:Date.now(),user:"Merch",content:`🛒 Check this out: ${key}`});
  };

  return (
    <div className="bg-gray-900 text-white p-4 rounded">
      <h2 className="text-xl font-bold">🛒 Forge Store</h2>
      <p>Offline merch stored inside ForgeDrive</p>
      <ul>
        {items.map((k,i)=>
          <li key={i} className="flex justify-between my-1">
            {k}
            <span>
              <button onClick={()=>preview(k)} className="bg-purple-600 px-2 mx-1">Preview</button>
              <button onClick={()=>share(k)} className="bg-green-600 px-2 mx-1">Share</button>
            </span>
          </li>
        )}
      </ul>
    </div>
  );
}
