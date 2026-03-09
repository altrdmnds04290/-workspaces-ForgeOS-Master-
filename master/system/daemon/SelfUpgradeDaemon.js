import { runSelfHealing } from "../../core/system/SelfHealingUpdater";
import { addPost } from "../../forge-core/db/db";
import { putFile, getFile } from "../../forge-drive/ForgeDrive";

const PATCH_LOG="patch-log.json";

async function logPatch(entry){
  let log=[];
  try {
    const blob=await getFile(PATCH_LOG);
    const txt=await blob.text();
    log=JSON.parse(txt);
  } catch {}
  log.push({...entry,timestamp:new Date().toISOString()});
  const newBlob=new Blob([JSON.stringify(log,null,2)],{type:"application/json"});
  await putFile(PATCH_LOG,newBlob);
}

export function startUpgradeDaemon() {
  setInterval(async ()=>{
    const hasPatch=Math.random()<0.1; // simulate 10% chance
    if(hasPatch){
      addPost({id:Date.now(),user:"Daemon",content:"📦 Patch detected, upgrading..."});
      await logPatch({action:"upgrade",status:"started"});
      try {
        runSelfHealing();
        await logPatch({action:"upgrade",status:"success"});
      } catch(e){
        await logPatch({action:"upgrade",status:"failed",error:e.message});
      }
    }
  },60000);
}

export async function rollbackLastPatch(){
  try {
    const blob=await getFile(PATCH_LOG);
    const txt=await blob.text();
    const log=JSON.parse(txt);
    if(log.length>0){
      const last=log.pop();
      const newBlob=new Blob([JSON.stringify(log,null,2)],{type:"application/json"});
      await putFile(PATCH_LOG,newBlob);
      addPost({id:Date.now(),user:"Daemon",content:`⏪ Rolled back patch at ${last.timestamp}`});
      return true;
    }
  } catch {}
  return false;
}
