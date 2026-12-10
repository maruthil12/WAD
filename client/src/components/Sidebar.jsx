
import React from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Car,
  CalendarDays,
  CreditCard,
  FileText,
  Settings,
  LogOut
} from "lucide-react";

import "../driving-school/styles/Sidebar.css";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Students", icon: Users },
  { name: "Instructors", icon: GraduationCap },
  { name: "Vehicles", icon: Car },
  { name: "Lessons", icon: CalendarDays },
  { name: "Payments", icon: CreditCard },
  { name: "Reports", icon: FileText }
];

function Sidebar({ activePage = "Dashboard", onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Car size={24} />
        </div>
        <div>
          <h2>DrivePro</h2>
          <span>Driving School</span>
        </div>
      </div>

      <div className="sidebar-menu">
        <p className="menu-heading">MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`sidebar-link ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => onNavigate?.(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-bottom">
        <button className="sidebar-link">
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <button className="sidebar-link">
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
