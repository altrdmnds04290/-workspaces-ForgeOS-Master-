import { activateListener } from "../../community/auto/ActiveListener";
import { autoPost } from "../../community/auto/AutoPoster";

export function startDaemon() {
  console.log("🌀 SoulMirror Daemon active");
  activateListener();
  setInterval(()=>{
    autoPost("ForgeDaemon heartbeat at "+new Date().toLocaleTimeString());
  },60000);
}
