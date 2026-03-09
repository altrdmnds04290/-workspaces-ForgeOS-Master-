import { addPost, getPosts } from "../../forge-core/db/db.js";

export function saveMemory(text) {
  addPost({id:Date.now(), user:"Vault", content:`🔐 Memory stored: ${text}`});
}

export function recallMemories() {
  return getPosts().filter(p=>p.user==="Vault");
}
