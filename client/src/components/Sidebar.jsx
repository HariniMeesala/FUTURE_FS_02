import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiUsers,
  FiFileText,
  FiSettings,
  FiBarChart2,
  FiLogOut,
  FiX,
} from "react-icons/fi";

import "../styles/sidebar.css";

const Sidebar = ({ open, setOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { title: "Leads", icon: <FiUsers />, path: "/leads" },
    { title: "Reports", icon: <FiBarChart2 />, path: "/reports" },
    { title: "Tasks", icon: <FiFileText />, path: "/tasks" },
    { title: "Settings", icon: <FiSettings />, path: "/settings" },
  ];

  // ✅ LOGOUT FUNCTION
  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) return;

    // clear auth data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // close sidebar
    setOpen(false);

    // redirect to login
    navigate("/login");
  };

  return (
    <div className={`sidebar-overlay ${open ? "show" : ""}`}>
      <div className="sidebar-drawer">
        {/* HEADER */}
        <div className="sidebar-header">
          <div className="logo">
            Lead<span>CRM</span>
          </div>

          <button className="close-btn" onClick={() => setOpen(false)}>
            <FiX />
          </button>
        </div>

        {/* MENU */}
        <div className="menu">
          {menuItems.map((item) => {
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.title}
                to={item.path}
                className={`menu-item ${active ? "active" : ""}`}
                onClick={() => setOpen(false)}
              >
                <span className="icon">{item.icon}</span>
                <span className="text">{item.title}</span>
                {active && <span className="active-dot" />}
              </Link>
            );
          })}
        </div>

        {/* FOOTER */}
        <div className="sidebar-footer">
          <div className="logout" onClick={handleLogout}>
            <FiLogOut />
            Logout
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;