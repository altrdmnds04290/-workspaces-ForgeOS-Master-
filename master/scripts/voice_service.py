import speech_recognition as sr
import requests, os

ASSISTANT_URL="http://localhost:5005/assistant"

def listen_and_send():
    r=sr.Recognizer()
    mic=sr.Microphone()
    with mic as source:
        print("🎙️ Speak now...")
        r.adjust_for_ambient_noise(source)
        audio=r.listen(source)
    try:
        text=r.recognize_google(audio)
        print(f"Heard: {text}")
        requests.post(ASSISTANT_URL,json={"message":text})
    except Exception as e:
        print("❌ Voice error:",e)

if __name__=="__main__":
    while True:
        listen_and_send()
