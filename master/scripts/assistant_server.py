from flask import Flask,request,jsonify
import queue

app=Flask(__name__)
messages=queue.Queue()

@app.route("/assistant",methods=["POST"])
def add_message():
    body=request.json
    msg=body.get("message")
    if msg:
        messages.put(msg)
        return jsonify({"status":"ok","echo":msg})
    return jsonify({"error":"no message"}),400

@app.route("/assistant/next",methods=["GET"])
def get_message():
    if messages.empty():
        return jsonify({"message":None})
    return jsonify({"message":messages.get()})

if __name__=="__main__":
    app.run(host="0.0.0.0",port=5005)
