import React from "react";

export const PostActions = ({ onLike, onShare }) => (
  <div>
    <button onClick={onLike}>Like</button>
    <button onClick={onShare}>Share</button>
  </div>
);
