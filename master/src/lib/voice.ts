import { useEffect } from 'react';

type Commands = { [key: string]: () => void };

export function useVoiceCommands(commands: Commands) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const w = window as any;
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      console.warn('Web Speech API not supported.');
      return;
    }

    const recognition = new SR();
    recognition.lang = 'en-US';
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const last = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();
      console.log('Heard:', last);
      for (const command in commands) {
        if (last.includes(command)) {
          console.log(`Executing command: ${command}`);
          commands[command]();
        }
      }
    };

    recognition.onend = () => { try { recognition.start(); } catch {} };
    recognition.onerror = (event: any) => { console.error('Speech recognition error:', event.error); };

    try { recognition.start(); } catch (e) { console.error("Could not start recognition:", e); }
    
    return () => { try { recognition.stop(); } catch {} };
  }, [commands]);
}
