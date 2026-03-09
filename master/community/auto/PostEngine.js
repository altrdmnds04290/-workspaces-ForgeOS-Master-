import { addPost } from "../../forge-core/db/db.js";

export function postFromMood(mood) {
  const phrases={
    happy:"🌞 Feeling high vibes",
    angry:"🔥 Rage turned into fuel",
    neutral:"🌫️ Balanced in smoke"
  };
  const content=phrases[mood]||"🌌 Lost in thought";
  return addPost({id:Date.now(),user:"Phoenix",content});
}

export function postFromSong(song) {
  const content=`🎶 Listening to ${song} in ForgeOS`;
  return addPost({id:Date.now(),user:"Phoenix",content});
}
