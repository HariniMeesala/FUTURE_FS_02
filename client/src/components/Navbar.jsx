import React, { useEffect, useRef, useState } from "react";
import {
  FiBell,
  FiSearch,
  FiSun,
  FiMoon,
  FiMenu,
  FiUser,
  FiSettings,
  FiLogOut,
  FiX,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = ({ setOpen, onSearch }) => {
  const [showProfile, setShowProfile] = useState(false);
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState("dark");
  const [notifCount] = useState(3);

  const [user, setUser] = useState(null);

  const profileRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // ✅ FIX 1: Load user on mount (IMPORTANT)
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error("Invalid user in localStorage", err);
      setUser(null);
    }
  }, []);

  // optional sync if login updates in same app
  useEffect(() => {
    const syncUser = () => {
      try {
        const storedUser = localStorage.getItem("user");
        setUser(storedUser ? JSON.parse(storedUser) : null);
      } catch {
        setUser(null);
      }
    };

    window.addEventListener("storage", syncUser);
    return () => window.removeEventListener("storage", syncUser);
  }, []);

  // SEARCH debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch?.(query.trim());
    }, 200);

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  // close profile outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // keyboard shortcuts
  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }

      if (e.key === "Escape") {
        setShowProfile(false);
        setQuery("");
        onSearch?.("");
        inputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onSearch]);

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
  };

  const toggleTheme = () => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
    document.body.classList.toggle("light-theme");
  };

  const clearSearch = () => {
    setQuery("");
    onSearch?.("");
    inputRef.current?.focus();
  };

  // safe initials
  const getInitials = () => {
    if (user?.initials) return user.initials;

    if (user?.name) {
      return user.name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
    }

    return "U";
  };

  return (
    <header className="navbar">

      {/* LEFT */}
      <div className="navbar-left">
        <button className="menu-btn" onClick={() => setOpen(true)}>
          <FiMenu size={20} />
        </button>

        <div className="brand-wrapper">
          <div className="brand-icon">
            <span>LC</span>
          </div>

          <div className="brand-info">
            <h1>LeadCRM</h1>

            <div className="brand-sub">
              <p>Enterprise Sales OS</p>
              <span className="brand-dot" />
              <span className="brand-status">LIVE</span>
            </div>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="navbar-search premium-search">
        <FiSearch size={18} className="search-icon" />

        <input
          ref={inputRef}
          type="text"
          placeholder="Search leads, companies, email... (Ctrl + K)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {query && (
          <button className="clear-btn" onClick={clearSearch}>
            <FiX />
          </button>
        )}

        <div className="search-shortcut">Ctrl K</div>

        {query && <div className="search-glow-border" />}
      </div>

      {/* RIGHT */}
      <div className="navbar-right premium-right">

        {/* ACTIONS */}
        <div className="action-group">

          <button className="icon-btn glow-btn" onClick={toggleTheme}>
            {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          <button className="icon-btn notif-btn glow-btn">
            <FiBell size={18} />
            {notifCount > 0 && (
              <span className="notif-dot pulse">{notifCount}</span>
            )}
          </button>

          <button
            className="icon-btn glow-btn"
            onClick={() => navigate("/settings")}
            title="Settings"
          >
            <FiSettings size={18} />
          </button>

        </div>

        <div className="nav-divider" />

        {/* PROFILE */}
        <div className="profile premium-profile" ref={profileRef}>

          <button
            className="profile-btn avatar-glow"
            onClick={() => setShowProfile((p) => !p)}
          >
            {getInitials()}
          </button>

          <span className="online-dot" />

          {showProfile && (
            <div className="profile-dropdown premium-dropdown">

              {/* HEADER */}
              <div className="profile-header">
                <div className="avatar-big">{getInitials()}</div>

                <div>
                  <h4>{user?.name || "Guest User"}</h4>
                  <p>{user?.email || "No email found"}</p>
                </div>
              </div>

              <div className="dropdown-divider" />

              <button
  onClick={() =>
    navigate("/settings/profile")
  }
>
  <FiUser /> Profile
</button>

              <button onClick={() => navigate("/settings")}>
                <FiSettings /> Settings
              </button>

              <button className="logout" onClick={handleLogout}>
                <FiLogOut /> Logout
              </button>

            </div>
          )}
        </div>

      </div>

    </header>
  );
};

export default Navbar;