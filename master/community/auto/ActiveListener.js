import { autoPost } from "./AutoPoster";

export function activateListener() {
  if (!("webkitSpeechRecognition" in window)) return;
  const recognition = new window.webkitSpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.lang = "en-US";

  recognition.onresult = (event) => {
    for (let i = event.resultIndex; i < event.results.length; i++) {
      if (event.results[i].isFinal) {
        const transcript = event.results[i][0].transcript.trim();
        autoPost(`Spoken: ${transcript}`);
      }
    }
  };
  recognition.start();
}
