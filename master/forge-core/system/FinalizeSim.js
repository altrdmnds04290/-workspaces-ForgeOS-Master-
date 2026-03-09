import { runSanityCheck } from "../../system/sanity/ForgeSanityCheck";
import { addPost } from "../db/db";

export async function finalizeSimulation(){
  const report=await runSanityCheck();
  if(report.pass){
    addPost({id:Date.now(),user:"System",content:"✅ ForgeOS simulation complete. Ready to package."});
  } else {
    addPost({id:Date.now(),user:"System",content:"⚠️ ForgeOS simulation below threshold."});
  }
  return report;
}
