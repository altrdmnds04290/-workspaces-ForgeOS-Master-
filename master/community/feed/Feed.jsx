import React, { useState, useEffect } from "react";

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch("/api/community/feed");
        const data = await res.json();
        setPosts(data);
      } catch (e) {
        console.error(e);
      }
    }
    fetchPosts();
  }, []);

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <h1 className="text-3xl font-bold mb-4">🔥 Forge Feed</h1>
      {posts.map(post => (
        <div key={post.id} className="bg-gray-800 p-4 mb-2">
          <h2 className="text-xl">{post.user}</h2>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}
