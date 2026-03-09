import React, { useEffect } from "react";

export default function VoiceControl({ onCommand }) {
  useEffect(() => {
    if (!("webkitSpeechRecognition" in window)) return;
    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          const command = event.results[i][0].transcript.trim().toLowerCase();
          onCommand(command);
        }
      }
    };
    recognition.start();
    return () => recognition.stop();
  }, [onCommand]);

  return (
    <div className="fixed bottom-2 right-2 p-2 bg-purple-900 text-white rounded shadow-lg">
      ��️ Listening
    </div>
  );
}
