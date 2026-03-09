#!/usr/bin/env python3
import os, queue, threading, subprocess, speech_recognition as sr
OPENAI_KEY = os.getenv("OPENAI_API_KEY")
MODEL = os.getenv("VOICE_MODEL", "gpt-4o-mini")
def say(text): subprocess.Popen(["espeak", "-s", "175", text])
def listen_loop(q):
    r = sr.Recognizer(); mic = sr.Microphone()
    with mic as source:
        r.adjust_for_ambient_noise(source)
        while True:
            try: audio = r.listen(source, timeout=1, phrase_time_limit=10); q.put(audio)
            except sr.WaitTimeoutError: pass
def nlp_loop(q):
    import openai
    r = sr.Recognizer()
    while True:
        audio = q.get()
        try: text = r.recognize_google(audio)
        except: continue
        print(f"🦅  You: {text}")
        if not OPENAI_KEY: say(text); continue
        try:
            reply = openai.ChatCompletion.create(
                model=MODEL, messages=[{"role":"user","content":text}], api_key=OPENAI_KEY
            ).choices[0].message['content']
        except Exception as e: reply = f"ERR: {e}"
        print(f"🔥  AI: {reply}"); say(reply)
if __name__=="__main__":
    q = queue.Queue()
    threading.Thread(target=listen_loop, args=(q,), daemon=True).start()
    nlp_loop(q)
