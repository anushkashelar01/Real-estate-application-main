import React from "react";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>🏠 HomeSphere</h2>

      <ul>
        <li>🏡 Dashboard</li>
        <li>❤️ Wishlist</li>
        <li>📊 Analytics</li>
        <li>⚙ Settings</li>
      </ul>
    </div>
  );
}

export default Sidebar;