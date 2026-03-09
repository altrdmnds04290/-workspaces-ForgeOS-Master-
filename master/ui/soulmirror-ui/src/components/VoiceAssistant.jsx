import { useState, useEffect } from "react";
import axios from "axios";
import ApparitionChat from "./ApparitionChat";

export default function VoiceAssistant() {
  const [messages,setMessages] = useState([]);

  useEffect(()=>{
    const intv = setInterval(async()=>{
      try {
        const res = await axios.get("http://localhost:5001/assistant/listen");
        if(res.data.length){
          const heard = res.data[0];
          setMessages(prev=>[...prev, `🗣️ ${heard}`]);
          const reply = await axios.post("http://localhost:5001/assistant/reply",{phrase: heard});
          if(reply.data.reply){
            setMessages(prev=>[...prev, `🔥 ${reply.data.reply}`]);
          }
        }
      } catch(e){}
    }, 3000);
    return ()=>clearInterval(intv);
  },[]);

  return <ApparitionChat messages={messages}/>;
}
