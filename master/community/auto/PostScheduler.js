import { postFromMood } from "./PostEngine";

export function schedulePosts(moods) {
  let i=0;
  setInterval(()=>{
    const m=moods[i % moods.length];
    postFromMood(m);
    i++;
  },600000); // every 10 min
}
