import { postFromMood } from "../../community/auto/PostEngine";

export function startActiveMoodMic(onMood) {
  if (!("webkitSpeechRecognition" in window)) return;
  const recognition = new window.webkitSpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.lang = "en-US";

  recognition.onresult = (event) => {
    for (let i=event.resultIndex;i<event.results.length;i++){
      if(event.results[i].isFinal){
        const words=event.results[i][0].transcript.toLowerCase();
        if(words.includes("angry")){ onMood("angry"); postFromMood("angry"); }
        if(words.includes("happy")){ onMood("happy"); postFromMood("happy"); }
        if(words.includes("neutral")){ onMood("neutral"); postFromMood("neutral"); }
      }
    }
  };
  recognition.start();
}
