import React from "react";

export const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <nav>Navbar</nav>
      {children}
      <footer>Footer</footer>
    </div>
  );
};
