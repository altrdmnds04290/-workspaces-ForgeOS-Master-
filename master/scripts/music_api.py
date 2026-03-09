from flask import Flask, request, jsonify, send_file
import os, time, subprocess, uuid

MUSIC_DIR = os.path.expanduser("~/ForgeOS/music")
os.makedirs(MUSIC_DIR, exist_ok=True)

app = Flask(__name__)

def track_path(album, track):
    folder = os.path.join(MUSIC_DIR, album)
    os.makedirs(folder, exist_ok=True)
    return os.path.join(folder, f"{track}.wav")

@app.route("/music/generate", methods=["POST"])
def generate():
    data = request.json
    album = data.get("album","Untitled")
    track = data.get("track",f"track_{int(time.time())}")
    prompt = data["prompt"]
    voice = data.get("voice","ALT3R3D-PHO3NIX")
    out = track_path(album,track)

    # ⚡ Riffusion (example command; replace with actual call if API key)
    cmd = ["riffusion-cli", "--prompt", prompt, "--output", out]
    try:
        subprocess.run(cmd, check=True)
    except Exception as e:
        return jsonify({"error":str(e)}), 500

    # TODO: integrate voice clone render (Ollama / TTS engine)
    # stubbed: just touch file
    open(out,"ab").close()

    return jsonify({"ok": True, "file": out})

@app.route("/music/play", methods=["GET"])
def play():
    album = request.args.get("album")
    track = request.args.get("track")
    out = track_path(album,track)
    if not os.path.exists(out):
        return jsonify({"error":"missing"}), 404
    return send_file(out, mimetype="audio/wav")

@app.route("/music/albums", methods=["GET"])
def albums():
    return jsonify([f for f in os.listdir(MUSIC_DIR) if os.path.isdir(os.path.join(MUSIC_DIR,f))])

@app.route("/music/tracks/<album>", methods=["GET"])
def tracks(album):
    folder = os.path.join(MUSIC_DIR, album)
    if not os.path.exists(folder):
        return jsonify([])
    return jsonify([t.replace(".wav","") for t in os.listdir(folder) if t.endswith(".wav")])

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5002)
