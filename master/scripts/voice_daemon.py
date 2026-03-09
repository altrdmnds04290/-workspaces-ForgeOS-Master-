#!/usr/bin/env python3
import os, time, subprocess, sys

def run_router(phrase: str):
    if not phrase: return
    phrase = phrase.strip()
    cmd = [os.path.expanduser('~/ForgeOS/commandments/commandmentsRouter'), phrase]
    subprocess.run(cmd)

# Try Python SpeechRecognition (Google) first
try:
    import speech_recognition as sr
    r = sr.Recognizer()
    mic = sr.Microphone()
    with mic as source:
        r.adjust_for_ambient_noise(source, duration=0.5)
    print("🎙️ VoiceDaemon: SpeechRecognition online")
    while True:
        try:
            with mic as source:
                audio = r.listen(source, phrase_time_limit=5)
            try:
                text = r.recognize_google(audio).lower()
            except Exception:
                text = ""
            if text:
                print("➡️ Heard:", text)
                run_router(text)
        except KeyboardInterrupt:
            sys.exit(0)
        except Exception as e:
            time.sleep(0.5)
except Exception:
    pass

# Fallback: Vosk (offline)
try:
    import vosk, sounddevice as sd, queue, json
    q = queue.Queue()
    def callback(indata, frames, time_info, status):
        if status: pass
        q.put(bytes(indata))

    model_dir = os.path.expanduser('~/ForgeOS/vosk-model-small')
    if not os.path.isdir(model_dir):
        print("⚠️ VoiceDaemon: Vosk model missing at ~/ForgeOS/vosk-model-small (skip)")
        sys.exit(0)

    model = vosk.Model(model_dir)
    with sd.RawInputStream(samplerate=16000, blocksize=8000, dtype='int16',
                           channels=1, callback=callback):
        rec = vosk.KaldiRecognizer(model, 16000)
        print("🎙️ VoiceDaemon: Vosk offline online")
        while True:
            data = q.get()
            if rec.AcceptWaveform(data):
                res = json.loads(rec.Result())
                text = (res.get('text') or '').strip().lower()
                if text:
                    print("➡️ Heard:", text)
                    run_router(text)
except Exception:
    print("❌ VoiceDaemon: no speech backend available; sleeping.")
    while True:
        time.sleep(60)
