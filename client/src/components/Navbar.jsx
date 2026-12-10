
import React from "react";
import {
  Search,
  Bell,
  ChevronDown,
  Menu
} from "lucide-react";

import "../driving-school/styles/Navbar.css";

function Navbar({ onMenuClick }) {
  return (
    <header className="top-navbar">

      <button
        className="mobile-menu-btn"
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      <div className="navbar-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search anything..."
        />
      </div>

      <div className="navbar-actions">

        <button className="notification-btn" aria-label="Notifications">
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>

          <div className="admin-info">
            <h4>Admin</h4>
            <span>Administrator</span>
          </div>

          <ChevronDown size={16} />
        </div>

      </div>
    </header>
  );
}

export default Navbar;
