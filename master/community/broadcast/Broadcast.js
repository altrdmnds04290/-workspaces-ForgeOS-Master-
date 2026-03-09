import { addPost } from "../../forge-core/db/db.js";

export function broadcast(message) {
  addPost({id:Date.now(),user:"Phoenix",content:`📣 Broadcast: ${message}`});
}
