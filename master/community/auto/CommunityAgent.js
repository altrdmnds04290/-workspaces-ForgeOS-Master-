import { addPost, addMessage } from "../../forge-core/db/db.js";

export function agentAction(action) {
  if(action.type==="post"){
    addPost({id:Date.now(),user:"ForgeBot",content:action.content});
  }
  if(action.type==="message"){
    addMessage({id:Date.now(),user:"ForgeBot",content:action.content});
  }
}
