import React, { useState, useEffect } from "react";

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    async function fetchMessages() {
      try {
        const res = await fetch("/api/community/messages");
        const data = await res.json();
        setMessages(data);
      } catch (e) {
        console.error(e);
      }
    }
    fetchMessages();
  }, []);

  const sendMessage = async () => {
    try {
      const res = await fetch("/api/community/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: input })
      });
      const msg = await res.json();
      setMessages([...messages, msg]);
      setInput("");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-black text-white">
      <h1 className="text-3xl mb-4">💬 Messages</h1>
      <div className="space-y-2 mb-4">
        {messages.map((m, i) => (
          <div key={i} className="bg-gray-800 p-2 rounded">
            {m.content}
          </div>
        ))}
      </div>
      <div className="flex">
        <input value={input} onChange={e => setInput(e.target.value)} className="p-2 flex-grow text-black"/>
        <button onClick={sendMessage} className="ml-2 px-4 py-2 bg-purple-700">Send</button>
      </div>
    </div>
  );
}
