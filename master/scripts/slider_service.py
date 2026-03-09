from flask import Flask, jsonify
import os

app = Flask(__name__)
active_tab = "feed"

@app.route("/slider/open/<tab>")
def open_tab(tab):
    global active_tab
    active_tab = tab
    return jsonify({"ok": True, "active": tab})

@app.route("/slider/state")
def state():
    return jsonify({"active": active_tab})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5002)
