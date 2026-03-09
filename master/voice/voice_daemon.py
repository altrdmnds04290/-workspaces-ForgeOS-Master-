import speech_recognition as sr, websocket, json, time

def send(msg):
    try:
        ws.send(json.dumps({"type":"voice","text":msg}))
    except:
        pass

ws = websocket.WebSocket()
try: ws.connect("ws://localhost:8765")
except: pass

r = sr.Recognizer()
mic = sr.Microphone()
with mic as source:
    r.adjust_for_ambient_noise(source)

print("🎙️ Voice daemon ready…")
while True:
    with mic as source:
        audio = r.listen(source, phrase_time_limit=5)
    try:
        text = r.recognize_google(audio)
        print("Heard:", text)
        send(text)
    except Exception as e:
        print("❌", e)
    time.sleep(0.2)
