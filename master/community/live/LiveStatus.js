import { addPost } from "../../forge-core/db/db.js";

let listeners=[];

export function updateStatus(status) {
  addPost({id:Date.now(),user:"Status",content:`📡 ${status}`});
  listeners.forEach(cb=>cb(status));
}

export function onStatus(cb) {
  listeners.push(cb);
}
