from flask import Flask, request, jsonify
import json, os

app = Flask(__name__)
DB_PATH = os.path.expanduser("~/ForgeOS/data/profiles.json")
os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
if not os.path.exists(DB_PATH):
    with open(DB_PATH,"w") as f: json.dump({"users":[]}, f)

def load_db():
    with open(DB_PATH) as f: return json.load(f)

def save_db(db):
    json.dump(db, open(DB_PATH,"w"))

@app.route("/profiles", methods=["GET"])
def list_profiles():
    return jsonify(load_db()["users"])

@app.route("/profiles/<username>", methods=["GET"])
def get_profile(username):
    db = load_db()
    for u in db["users"]:
        if u["username"]==username: return jsonify(u)
    return jsonify({"error":"not found"}),404

@app.route("/profiles", methods=["POST"])
def new_profile():
    db = load_db()
    body = request.json
    profile = {
        "username": body.get("username"),
        "display": body.get("display", body.get("username")),
        "bio": body.get("bio",""),
        "settings": {"theme":"dark","notifications":True}
    }
    db["users"].append(profile)
    save_db(db)
    return jsonify(profile)

@app.route("/profiles/<username>", methods=["PUT"])
def update_profile(username):
    db = load_db()
    body = request.json
    for u in db["users"]:
        if u["username"]==username:
            u["display"]=body.get("display",u["display"])
            u["bio"]=body.get("bio",u["bio"])
            if "settings" in body: u["settings"].update(body["settings"])
            save_db(db)
            return jsonify(u)
    return jsonify({"error":"not found"}),404

if __name__=="__main__":
    app.run(host="0.0.0.0",port=5004)
