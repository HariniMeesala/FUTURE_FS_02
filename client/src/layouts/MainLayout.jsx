import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <Sidebar open={open} setOpen={setOpen} />
      </aside>

      {/* MAIN */}
      <div className="main">

        {/* NAVBAR */}
        <Navbar setOpen={setOpen} />

        {/* PAGE CONTENT */}
        <div className="content">
          <Outlet />
        </div>

      </div>

      {/* BACKDROP */}
      {open && (
        <div className="backdrop" onClick={() => setOpen(false)} />
      )}
    </div>
  );
};

export default MainLayout;