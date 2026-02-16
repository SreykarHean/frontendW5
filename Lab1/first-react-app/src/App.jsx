import React, { useState } from "react";

const AuthorInfo = ({ user }) => (
  <div>
    <h2>{user.name}</h2>
    <p>{user.role}</p>
  </div>
);

const PostHeader = ({ user }) => <AuthorInfo user={user} />;
const PostItem = ({ user }) => <PostHeader user={user} />;
const FeedList = ({ user }) => <PostItem user={user} />;

export default function App() {
  const [user] = useState({ name: "Ronan", role: "Admin" });
  return <FeedList user={user} />;
}
