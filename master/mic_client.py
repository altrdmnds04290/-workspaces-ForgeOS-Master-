#!/usr/bin/env python3
import sounddevice as sd, soundfile as sf, queue, sys, time, json, websocket

URL = "ws://127.0.0.1:5051/socket.io/?transport=websocket"

BUFF  = queue.Queue()               # 2-3 sec local buffer
RATE  = 16000
BLOCK = 1024

def callback(indata, frames, time_, status):
    if status: sys.stderr.write(str(status) + "\n")
    BUFF.put(indata.copy())

def send_loop(ws):
    while True:
        chunk = BUFF.get()
        ws.send(chunk.tobytes(), opcode=websocket.ABNF.OPCODE_BINARY)

def run():
    ws = None
    while True:
        try:
            ws = websocket.WebSocketApp(
                URL,
                on_open=lambda w: print("🔗 voice socket up"),
                on_close=lambda w,a,b: print("❌ socket closed"),
                on_error=lambda w,e:  print("⚠️", e),
                ping_interval=20, ping_timeout=10,
            )
            # thread for audio->socket
            import threading, numpy as np
            threading.Thread(target=send_loop, args=(ws,), daemon=True).start()
            ws.run_forever()
        except Exception as e:
            print("reconnecting in 3 s:", e)
            time.sleep(3)

if __name__ == "__main__":
    with sd.InputStream(samplerate=RATE, blocksize=BLOCK,
                        channels=1, dtype="int16",
                        callback=callback):
        run()
