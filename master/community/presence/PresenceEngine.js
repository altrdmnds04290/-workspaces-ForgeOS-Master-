import { addPost } from "../../forge-core/db/db.js";

let onlineUsers=["Phoenix"];
export function join(user) {
  onlineUsers.push(user);
  addPost({id:Date.now(),user:"System",content:`👥 ${user} entered Forge`});
}
export function leave(user) {
  onlineUsers=onlineUsers.filter(u=>u!==user);
  addPost({id:Date.now(),user:"System",content:`👥 ${user} left Forge`});
}
export function list() { return onlineUsers; }
