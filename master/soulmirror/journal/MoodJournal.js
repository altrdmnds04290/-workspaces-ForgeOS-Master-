import { addPost } from "../../forge-core/db/db.js";

export function logMood(mood) {
  const entry = {
    id: Date.now(),
    user: "Phoenix",
    content: `📝 Mood Journal Entry: ${mood} at ${new Date().toLocaleString()}`
  };
  return addPost(entry);
}
