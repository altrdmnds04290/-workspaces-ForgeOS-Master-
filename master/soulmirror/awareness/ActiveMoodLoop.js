import { postFromMood } from "../../community/auto/PostEngine";

export function startMoodLoop(getMood) {
  setInterval(()=>{
    const mood=getMood();
    if(mood){
      postFromMood(mood);
    }
  },300000); // every 5 min
}
