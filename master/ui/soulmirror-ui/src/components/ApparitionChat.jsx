<<<<<<< HEAD
<<<<<<< HEAD
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ApparitionChat({ messages }) {
  return (
    <div className="fixed bottom-4 left-4 space-y-4 z-50">
      <AnimatePresence>
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
            className="bg-black/70 text-white px-4 py-2 rounded-lg shadow-lg"
          >
            {msg}
          </motion.div>
        ))}
      </AnimatePresence>
=======
=======
>>>>>>> 5a89ddc (🔥 initial live-sync bootstrap 2025-09-21-10:56:17)
import { useEffect,useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

export default function ApparitionChat(){
  const [messages,setMessages]=useState([]);

  useEffect(()=>{
    const poll=setInterval(async()=>{
      const r=await axios.get("http://localhost:5005/assistant/next");
      if(r.data.message){
        setMessages(m=>[...m,{id:Date.now(),text:r.data.message}]);
      }
    },2000);
    return ()=>clearInterval(poll);
  },[]);

  return (
    <div className="fixed bottom-4 left-4 space-y-2 z-50">
      {messages.map(m=>(
        <motion.div key={m.id}
          initial={{opacity:0,y:20,scale:0.8}}
          animate={{opacity:1,y:0,scale:1}}
          exit={{opacity:0,y:-20,scale:0.8}}
          transition={{duration:0.4}}
          className="bg-zinc-900/80 text-white px-3 py-2 rounded shadow-lg border border-emerald-500">
          {m.text}
        </motion.div>
      ))}
<<<<<<< HEAD
>>>>>>> 5a89ddc (🔥 initial live-sync bootstrap 2025-09-21-10:56:17)
=======
>>>>>>> 5a89ddc (🔥 initial live-sync bootstrap 2025-09-21-10:56:17)
    </div>
  );
}
