import { addPost } from "../forge-core/db/db";
import { autoReflect } from "../soulmirror/journal/AutoReflection";
import { dropMeme } from "../community/memes/WorldMemeBot";
import { postWorldEvent } from "../community/auto/WorldAutoPoster";
import { rollbackLastPatch } from "../system/daemon/SelfUpgradeDaemon";

export async function executeCommand(input, persona){
  let reply=null;

  if(input.startsWith("event ")){
    const title=input.slice(6);
    addPost({id:Date.now(),user:"Event",content:`📅 Scheduled: ${title}`});
    reply=`${persona}: Event '${title}' created.`;
  }
  else if(input==="reflect"){
    autoReflect();
    reply=`${persona}: Reflection added.`;
  }
  else if(input==="meme"){
    dropMeme();
    reply=`${persona}: Meme dropped.`;
  }
  else if(input.startsWith("world ")){
    const state=input.slice(6);
    postWorldEvent(state);
    reply=`${persona}: Forced world state '${state}'.`;
  }
  else if(input==="rollback"){
    const ok=await rollbackLastPatch();
    reply=ok?`${persona}: Last patch rolled back.`:`${persona}: No patch to rollback.`;
  }
  else {
    reply=`${persona} responds: ${input}`;
  }

  return reply;
}
