import React from "react";

export const DeleteBtn = ({ id, onConfirm }) => (
  <button onClick={() => onConfirm(id)}>Delete</button>
);
