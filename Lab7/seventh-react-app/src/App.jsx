import React, { useState } from "react";

export default function App() {
  const [search, setSearch] = useState("");
  const items = ["React", "JavaScript", "Tailwind"];

  const filteredItems = items.filter(item =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input value={search} onChange={(e) => setSearch(e.target.value)} />
      {filteredItems.map((item, i) => <p key={i}>{item}</p>)}
    </>
  );
}
