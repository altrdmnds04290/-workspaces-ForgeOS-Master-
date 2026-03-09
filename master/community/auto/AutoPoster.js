import { addPost } from "../../forge-core/db/db.js";

export function autoPost(event) {
  const content = `✨ ForgeOS sensed: ${event}`;
  const post = {id:Date.now(), user:"Phoenix", content};
  return addPost(post);
}
