import { executeCommand } from "../dock-ai/CommandMap";
import { addPost } from "../forge-core/db/db";

export function startVoiceControl(setOutput, persona){
  if(!("webkitSpeechRecognition" in window)) return;

  const recog=new webkitSpeechRecognition();
  recog.continuous=true;
  recog.interimResults=false;
  recog.lang="en-US";

  recog.onresult=async (e)=>{
    const transcript=e.results[e.results.length-1][0].transcript.trim();
    addPost({id:Date.now(),user:"Voice",content:`🎤 Heard: ${transcript}`});
    const reply=await executeCommand(transcript,persona);
    setOutput(`Voice → ${reply}`);
  };

  recog.onerror=(e)=>{
    console.error("Voice error",e);
  };

  recog.start();
}
