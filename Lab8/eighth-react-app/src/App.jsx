import React, { useState } from "react";

export default function App() {
  const [posts, setPosts] = useState([{ id: 1, text: "Hello", isEdited: false }]);

  const markAsEdited = (id) => {
    setPosts(posts.map(post =>
      post.id === id ? { ...post, isEdited: !post.isEdited } : post
    ));
  };

  return (
    <>
      {posts.map(p => (
        <div key={p.id}>
          <p>{p.text} {p.isEdited ? "(Edited)" : ""}</p>
          <button onClick={() => markAsEdited(p.id)}>Toggle Edit</button>
        </div>
      ))}
    </>
  );
}
