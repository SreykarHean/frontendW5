import React, { useState } from "react";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [newContent, setNewContent] = useState("");

  const handleAdd = () => {
    const newPost = { id: Date.now(), text: newContent };
    setPosts([...posts, newPost]);
  };

  return (
    <>
      <input value={newContent} onChange={(e) => setNewContent(e.target.value)} />
      <button onClick={handleAdd}>Add</button>
      {posts.map(p => <p key={p.id}>{p.text}</p>)}
    </>
  );
}
