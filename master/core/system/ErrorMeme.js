import { addPost } from "../../forge-core/db/db.js";

const errorTemplates=[
  "🔥 Crash and burn? Call it a remix.",
  "💀 Error 404: chill not found.",
  "🌫️ When the system dies, smoke rises.",
  "�� Even Phoenix glitches with style."
];

export function postErrorMeme() {
  const msg=errorTemplates[Math.floor(Math.random()*errorTemplates.length)];
  addPost({id:Date.now(),user:"ErrorMeme",content:msg});
}
