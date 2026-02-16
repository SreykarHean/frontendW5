import React, { useState } from "react";

export default function App() {
  const [list, setList] = useState([{ id: 1 }, { id: 2 }, { id: 3 }]);

  const removeItem = (id) => {
    setList(list.filter(item => item.id !== id));
  };

  return (
    <>
      {list.map(item => (
        <div key={item.id}>
          <span>Item {item.id}</span>
          <button onClick={() => removeItem(item.id)}>Delete</button>
        </div>
      ))}
    </>
  );
}
