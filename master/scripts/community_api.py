from flask import Flask, request, jsonify
import json, os, time

app = Flask(__name__)
DB_PATH = os.path.expanduser("~/ForgeOS/data/community.json")
os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
if not os.path.exists(DB_PATH): json.dump({"posts":[]}, open(DB_PATH,"w"))

def load_db():
    with open(DB_PATH) as f: return json.load(f)

def save_db(db):
    json.dump(db, open(DB_PATH,"w"))

@app.route("/community/posts", methods=["GET"])
def list_posts():
    db = load_db()
    return jsonify(db["posts"])

@app.route("/community/posts", methods=["POST"])
def new_post():
    db = load_db()
    body = request.json
    post = {
        "id": int(time.time()*1000),
        "author": body.get("author","anon"),
        "text": body.get("text",""),
        "comments":[]
    }
    db["posts"].insert(0,post)
    save_db(db)
    return jsonify(post)

@app.route("/community/comment/<int:pid>", methods=["POST"])
def add_comment(pid):
    db = load_db()
    body = request.json
    for p in db["posts"]:
        if p["id"]==pid:
            c={"author":body.get("author","anon"),"text":body.get("text","")}
            p["comments"].append(c)
            save_db(db)
            return jsonify(c)
    return jsonify({"error":"not found"}),404

if __name__=="__main__":
    app.run(host="0.0.0.0",port=5003)
