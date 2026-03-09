import { execSync } from "child_process";
import { addPost } from "../../forge-core/db/db.js";

export function runSelfHealing() {
  try {
    execSync("npm run build", {stdio:"inherit"});
    addPost({id:Date.now(),user:"System",content:"✅ ForgeOS rebuilt successfully."});
  } catch (err) {
    addPost({id:Date.now(),user:"System",content:"❌ Build failed, retrying..."});
    try {
      execSync("npm install && npm run build", {stdio:"inherit"});
      addPost({id:Date.now(),user:"System",content:"�� Self-healing rebuild complete."});
    } catch(e) {
      addPost({id:Date.now(),user:"System",content:"💀 Self-healing failed. Manual patch required."});
    }
  }
}
