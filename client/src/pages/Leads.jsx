import React, { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
function Leads() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
   const [open, setOpen] = useState(false);

   const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 });
const buttonRef = React.useRef(null);

const defaultLeads = [
  {
    _id: "1",
    name: "John Smith",
    email: "john.smith@gmail.com",
    phone: "+1 9876543210",
    company: "TechNova Inc",
    status: "New",
  },
  {
    _id: "2",
    name: "Sarah Johnson",
    email: "sarah.johnson@gmail.com",
    phone: "+1 9123456780",
    company: "Bright Solutions",
    status: "Qualified",
  },
  {
    _id: "3",
    name: "Michael Brown",
    email: "michael.brown@gmail.com",
    phone: "+1 9988776655",
    company: "FutureSoft",
    status: "Proposal",
  },
  {
    _id: "4",
    name: "Emily Davis",
    email: "emily.davis@gmail.com",
    phone: "+1 9871234567",
    company: "Global Ventures",
    status: "Won",
  },
  {
    _id: "5",
    name: "David Wilson",
    email: "david.wilson@gmail.com",
    phone: "+1 9765432109",
    company: "Skyline Technologies",
    status: "New",
  },
];

  useEffect(() => {
  const saved = localStorage.getItem("leads");

  if (saved) {
    const parsed = JSON.parse(saved);

    if (parsed.length > 0) {
      setLeads(parsed);
    } else {
      setLeads(defaultLeads);
      localStorage.setItem(
        "leads",
        JSON.stringify(defaultLeads)
      );
    }
  } else {
    setLeads(defaultLeads);
    localStorage.setItem(
      "leads",
      JSON.stringify(defaultLeads)
    );
  }  
}, []);

  useEffect(() => {
    localStorage.setItem("leads", JSON.stringify(leads));
  }, [leads]);

  const handleAddLead = () => {
    const name = prompt("Enter Lead Name");
    if (!name) return;

    const email = prompt("Enter Email");
    if (!email) return;

    const phone = prompt("Enter Phone Number");
    if (!phone) return;

    const company = prompt("Enter Company");
    if (!company) return;

  const status =
  (prompt("New / Qualified / Proposal / Won") || "New").trim();

    const newLead = {
      _id: Date.now().toString(),
      name,
      email,
      phone,
      company,
      status,
    };

    setLeads((prev) => [newLead, ...prev]);
  };


  const handleReset = () => {
  const confirmReset = window.confirm(
    "Reset all filters and search?"
  );

  if (!confirmReset) return;

  setSearch("");
  setStatusFilter("All");
};

  const handleDeleteLead = (id) => {
    if (!window.confirm("Delete this lead?")) return;
    setLeads((prev) => prev.filter((l) => l._id !== id));
  };

 const handleStatusChange = (id, status) => {
  setLeads((prev) =>
    prev.map((l) =>
      l._id === id
        ? { ...l, status: status.trim() }
        : l
    )
  );
};

  const filteredLeads = useMemo(() => {
  return leads.filter((lead) => {
    const q = search.toLowerCase();

    const matchSearch =
      lead.name?.toLowerCase().includes(q) ||
      lead.company?.toLowerCase().includes(q);

    const matchStatus =
      statusFilter === "All" ||
      lead.status?.trim().toLowerCase() === statusFilter.toLowerCase();

    return matchSearch && matchStatus;
  });
}, [leads, search, statusFilter]);

  const stats = {
    total: leads.length,
    new: leads.filter((l) => l.status === "New").length,
    qualified: leads.filter((l) => l.status === "Qualified").length,
    proposal: leads.filter((l) => l.status === "Proposal").length,
    won: leads.filter((l) => l.status === "Won").length,
  };


const chipStyle = (color) => ({
  padding: "6px 10px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 700,
  color,
  background: `${color}12`,
  border: `1px solid ${color}33`,
});

const premiumPrimaryBtn = {
  padding: "12px 16px",
  borderRadius: 14,
  border: "none",
  fontWeight: 800,
  cursor: "pointer",
  color: "#111827",

  background: "linear-gradient(135deg,#FBBF24,#F59E0B,#F97316)",
  boxShadow: "0 20px 50px rgba(245,158,11,.35)",
  transition: "0.25s",
};

const premiumGhostBtn = {
  padding: "12px 16px",
  borderRadius: 14,
  border: "1px solid rgba(255,255,255,.08)",
  background: "rgba(255,255,255,.03)",
  color: "#94A3B8",
  fontWeight: 700,
  cursor: "pointer",
};


const premiumAddLeadBtn = {
  padding: "14px 20px",
  borderRadius: 14,
  border: "1px solid rgba(251,191,36,.35)",
  fontWeight: 800,
  cursor: "pointer",
  color: "#FCD34D",

  background:
    "rgba(251,191,36,.08)",

  backdropFilter: "blur(20px)",

  boxShadow:
    "0 15px 40px rgba(251,191,36,.15)",

  transition: "all .25s ease",
};

const premiumResetBtn = {
  padding: "14px 18px",
  borderRadius: 14,
  border: "1px solid rgba(255,255,255,.1)",
  background: "rgba(255,255,255,.04)",
  color: "#CBD5E1",
  fontWeight: 700,
  cursor: "pointer",
  transition: "all .25s ease",
};
  const getColor = (s) => {
    switch (s) {
      case "New":
        return "#38BDF8";
      case "Qualified":
        return "#22C55E";
      case "Proposal":
        return "#F59E0B";
      case "Won":
        return "#A855F7";
      default:
        return "#94A3B8";
    }
  };
const StatCard = ({ label, value, color, icon }) => {
  return (
    <div
      style={{
        position: "relative",
        padding: 18,
        borderRadius: 20,
        overflow: "hidden",
        cursor: "pointer",

        background:
          "linear-gradient(135deg, rgba(255,255,255,.07), rgba(255,255,255,.02))",

        border: "1px solid rgba(255,255,255,.08)",
        boxShadow: "0 25px 70px rgba(0,0,0,.35)",
        backdropFilter: "blur(20px)",

        transition: "all 0.35s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-10px) scale(1.02)";
        e.currentTarget.style.boxShadow =
          `0 35px 90px rgba(0,0,0,.5), 0 0 25px ${color}55`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "0 25px 70px rgba(0,0,0,.35)";
      }}
    >
      {/* glow background blob */}
      <div
        style={{
          position: "absolute",
          top: -40,
          right: -40,
          width: 120,
          height: 120,
          background: color,
          filter: "blur(60px)",
          opacity: 0.25,
          borderRadius: "50%",
        }}
      />

      {/* top row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: `${color}22`,
            border: `1px solid ${color}55`,
            fontSize: 18,
          }}
        >
          {icon}
        </div>

        <span
          style={{
            fontSize: 12,
            color: "#94A3B8",
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
      </div>

      {/* value */}
      <div
        style={{
          fontSize: 34,
          fontWeight: 900,
          marginTop: 14,
          color: "#fff",
        }}
      >
        {value}
      </div>

      {/* bottom accent line */}
      <div
        style={{
          marginTop: 12,
          height: 3,
          width: "60%",
          borderRadius: 10,
          background: `linear-gradient(90deg, ${color}, transparent)`,
        }}
      />
    </div>
  );
};
  

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 30,
        color: "#E2E8F0",
        background:
          "radial-gradient(circle at top left, rgba(59,130,246,.15), transparent 40%)," +
          "radial-gradient(circle at bottom right, rgba(251,191,36,.12), transparent 50%)," +
          "#060A12",
        fontFamily: "Inter, sans-serif",
      }}
    >
    {/* PREMIUM HEADER */}
<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
    padding: "22px 26px",
    borderRadius: 24,

    position: "relative",
    overflow: "hidden",

    background:
      "linear-gradient(135deg, rgba(255,255,255,.07), rgba(255,255,255,.02))",

    border: "1px solid rgba(255,255,255,.10)",
    backdropFilter: "blur(25px)",
    boxShadow: "0 35px 90px rgba(0,0,0,.45)",
  }}
>
  {/* animated glow */}
  <div
    style={{
      position: "absolute",
      top: -120,
      left: -80,
      width: 260,
      height: 260,
      background:
        "radial-gradient(circle, rgba(251,191,36,.25), transparent 60%)",
      filter: "blur(50px)",
    }}
  />

  <div style={{ position: "relative", zIndex: 2 }}>
    {/* top badge row */}
    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <span
        style={{
          padding: "6px 12px",
          borderRadius: 999,
          fontSize: 12,
          fontWeight: 800,
          color: "#FBBF24",
          background: "rgba(251,191,36,.12)",
          border: "1px solid rgba(251,191,36,.25)",
        }}
      >
        ⚡ LIVE CRM
      </span>

      <span
        style={{
          fontSize: 12,
          color: "#94A3B8",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#22C55E",
            boxShadow: "0 0 10px #22C55E",
            display: "inline-block",
          }}
        />
        System Online
      </span>
    </div>

    {/* title */}
    <h1
      style={{
        fontSize: 42,
        fontWeight: 900,
        margin: "10px 0 6px",
        letterSpacing: "-1px",

        background: "linear-gradient(135deg,#fff,#94A3B8)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      CRM Leads Dashboard
    </h1>

    {/* subtitle */}
    <p style={{ color: "#94A3B8", margin: 0, fontSize: 14 }}>
      Track, analyze, and convert leads with real-time pipeline intelligence
    </p>

    {/* info chips */}
    <div
      style={{
        marginTop: 12,
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
      }}
    >
      <span style={chipStyle("#38BDF8")}>
        📊 Total: {leads.length}
      </span>

      <span style={chipStyle("#22C55E")}>
        ✅ Won: {stats.won}
      </span>

      <span style={chipStyle("#F59E0B")}>
        📈 Conversion: {stats.won && leads.length ? Math.round((stats.won / leads.length) * 100) : 0}%
      </span>

      <span style={chipStyle("#A855F7")}>
        ⚙️ Status: Active
      </span>
    </div>
  </div>

  {/* RIGHT ACTIONS */}
  <div style={{ display: "flex", gap: 10, zIndex: 2 }}>
    <button
  onClick={handleAddLead}
  style={premiumAddLeadBtn}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform =
      "translateY(-3px)";
    e.currentTarget.style.boxShadow =
      "0 25px 60px rgba(59,130,246,.45)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform =
      "translateY(0)";
    e.currentTarget.style.boxShadow =
      "0 15px 40px rgba(59,130,246,.35)";
  }}
>
  ➕ Add Lead
</button>

   <button
  onClick={handleReset}
  style={premiumResetBtn}
  onMouseEnter={(e) => {
    e.currentTarget.style.background =
      "rgba(239,68,68,.12)";
    e.currentTarget.style.border =
      "1px solid rgba(239,68,68,.35)";
    e.currentTarget.style.color = "#fff";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background =
      "rgba(255,255,255,.04)";
    e.currentTarget.style.border =
      "1px solid rgba(255,255,255,.1)";
    e.currentTarget.style.color = "#CBD5E1";
  }}
>
  🔄 Reset
</button>
  </div>
</div>
      {/* STATS GRID */}
     <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(5,1fr)",
    gap: 18,
    marginBottom: 25,
  }}
>
  <StatCard label="Total Leads" value={stats.total} color="#FBBF24" icon="📊" />
  <StatCard label="New" value={stats.new} color="#38BDF8" icon="🆕" />
  <StatCard label="Qualified" value={stats.qualified} color="#22C55E" icon="✅" />
  <StatCard label="Proposal" value={stats.proposal} color="#F59E0B" icon="📄" />
  <StatCard label="Won" value={stats.won} color="#A855F7" icon="🏆" />
</div>

   {/* SEARCH BAR */}
<div
  style={{
    display: "flex",
    gap: 12,
    marginBottom: 22,
    padding: 14,
    borderRadius: 18,
    background:
      "linear-gradient(135deg, rgba(255,255,255,.05), rgba(255,255,255,.02))",
    border: "1px solid rgba(255,255,255,.08)",
    backdropFilter: "blur(25px)",
    boxShadow: "0 20px 60px rgba(0,0,0,.35)",
    alignItems: "center",
  }}
>
  {/* SEARCH INPUT */}
  <div style={{ position: "relative", flex: 1 }}>
    <span
      style={{
        position: "absolute",
        left: 14,
        top: "50%",
        transform: "translateY(-50%)",
        color: "#94A3B8",
        fontSize: 14,
      }}
    >
      🔍
    </span>

    <input
      placeholder="Search leads, company, email..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        width: "100%",
        padding: "14px 14px 14px 38px",
        borderRadius: 14,
        border: "1px solid rgba(255,255,255,.08)",
        background:
          "rgba(15,23,42,.6)",
        color: "#fff",
        fontSize: 14,
        outline: "none",
        transition: "0.25s",
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,.02)",
      }}
      onFocus={(e) => {
  e.currentTarget.style.boxShadow =
    "0 0 0 3px rgba(251,191,36,.35), inset 0 0 0 1px rgba(255,255,255,.05)";
  e.currentTarget.style.border =
    "1px solid rgba(251,191,36,.6)";
}}
     onBlur={(e) => {
  e.currentTarget.style.boxShadow =
    "inset 0 0 0 1px rgba(255,255,255,.02)";
  e.currentTarget.style.border =
    "1px solid rgba(255,255,255,.08)";
}}
    />
  </div>

  {/* FILTER DROPDOWN */}
 <div
  style={{
    position: "relative",
    minWidth: 180,
    zIndex: 9999,
    isolation: "isolate", 
  }}
>
  {/* BUTTON */}
  <div
  ref={buttonRef}
  onClick={() => {
    const rect = buttonRef.current.getBoundingClientRect();

    setDropdownPos({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
    });

    setOpen((prev) => !prev);
  }}
  style={{
    padding: "14px 16px",
    borderRadius: 14,
    background: "rgba(255,255,255,.06)",
    border: "1px solid rgba(251,191,36,.3)",
    color: "#fff",
    cursor: "pointer",
  }}
>
  {statusFilter} ▼
</div>

  {/* LIST */}
 {open &&
  createPortal(
    <div
      style={{
        position: "absolute",
        top: dropdownPos.top,
        left: dropdownPos.left,
        width: 180,
        background: "#0B1220",
        border: "1px solid rgba(255,255,255,.08)",
        borderRadius: 14,
        zIndex: 999999999,
        boxShadow: "0 25px 60px rgba(0,0,0,.6)",
      }}
    >
      {["All", "New", "Qualified", "Proposal", "Won"].map((item) => (
        <div
          key={item}
          onClick={() => {
            setStatusFilter(item);
            setOpen(false);
          }}
          style={{
            padding: 12,
            cursor: "pointer",
            color: "#fff",
            background:
              statusFilter === item
                ? "rgba(251,191,36,.18)"
                : "transparent",
          }}
        >
          {item}
        </div>
      ))}
    </div>,
    document.body
  )}
</div>

  {/* CLEAR BUTTON */}
  <button
    onClick={() => {
      setSearch("");
      setStatusFilter("All");
    }}
    style={{
      padding: "14px 16px",
      borderRadius: 14,
      border: "1px solid rgba(255,255,255,.08)",
      background:
        "rgba(255,255,255,.03)",
      color: "#94A3B8",
      fontWeight: 700,
      cursor: "pointer",
      transition: "0.2s",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background =
        "rgba(239,68,68,.15)";
      e.currentTarget.style.color = "#fff";
      e.currentTarget.style.border =
        "1px solid rgba(239,68,68,.4)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background =
        "rgba(255,255,255,.03)";
      e.currentTarget.style.color = "#94A3B8";
      e.currentTarget.style.border =
        "1px solid rgba(255,255,255,.08)";
    }}
  >
    Reset
  </button>
</div>   

      {/* TABLE CARD */}
<div
  style={{
  background: "rgba(255,255,255,.03)",
  border: "1px solid rgba(255,255,255,.08)",
  borderRadius: 22,
  overflow: "visible",   // important
  position: "relative",
  isolation: "isolate",  // ⭐ FIX
  backdropFilter: "none", // ⭐ IMPORTANT
  boxShadow: "0 30px 80px rgba(0,0,0,.4)",
}}
>
  {/* TABLE */}
  <table
    style={{
      width: "100%",
      borderCollapse: "separate",
      borderSpacing: 0,
      fontSize: 14,
    }}
  >
    {/* HEADER */}
    <thead>
      <tr
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,.02))",
        }}
      >
        {["Name", "Email", "Phone", "Company", "Status", "Actions"].map(
          (h) => (
            <th
              key={h}
              style={{
                padding: "16px 14px",
                textAlign: "left",
                fontSize: 12,
                letterSpacing: 1.2,
                color: "#94A3B8",
                textTransform: "uppercase",
                borderBottom: "1px solid rgba(255,255,255,.08)",
              }}
            >
              {h}
            </th>
          )
        )}
      </tr>
    </thead>

    {/* BODY */}
    <tbody>
      {filteredLeads.map((lead, index) => (
        <tr
          key={lead._id}
          style={{
            background:
              index % 2 === 0
                ? "rgba(255,255,255,.015)"
                : "transparent",
            transition: "all 0.25s ease",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background =
              "rgba(251,191,36,.06)";
            e.currentTarget.style.transform = "scale(1.01)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background =
              index % 2 === 0
                ? "rgba(255,255,255,.015)"
                : "transparent";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          {/* NAME */}
          <td style={{ padding: "16px 14px", fontWeight: 600 }}>
            {lead.name}
          </td>

          {/* EMAIL */}
          <td style={{ padding: "16px 14px", color: "#CBD5E1" }}>
            {lead.email}
          </td>

          {/* PHONE */}
          <td style={{ padding: "16px 14px", color: "#CBD5E1" }}>
            {lead.phone}
          </td>

          {/* COMPANY */}
          <td style={{ padding: "16px 14px", color: "#CBD5E1" }}>
            {lead.company}
          </td>

          {/* STATUS */}
          <td style={{ padding: "16px 14px" }}>
            <span
              style={{
                background: `${getColor(lead.status)}22`,
                color: getColor(lead.status),
                padding: "6px 12px",
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 700,
                border: `1px solid ${getColor(lead.status)}55`,
                boxShadow: `0 0 15px ${getColor(lead.status)}22`,
              }}
            >
              {lead.status}
            </span>
          </td>

          {/* ACTIONS */}
          <td style={{ padding: "16px 14px" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              
              {/* STATUS CHANGE */}
              <select
                value={lead.status}
                onChange={(e) =>
                  handleStatusChange(lead._id, e.target.value)
                }
                style={{
                  padding: "8px 10px",
                  borderRadius: 10,
                  background: "rgba(15,23,42,.8)",
                  border: "1px solid rgba(255,255,255,.08)",
                  color: "#fff",
                  outline: "none",
                  cursor: "pointer",
                }}
              >
                <option>New</option>
                <option>Qualified</option>
                <option>Proposal</option>
                <option>Won</option>
              </select>

              {/* DELETE BUTTON */}
            <button
  onClick={() => handleDeleteLead(lead._id)}
  title="Delete Lead"
  style={{
    background: "linear-gradient(135deg,#EF4444,#DC2626)",
    border: "none",
    color: "#fff",
    width: 38,
    height: 38,
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 16,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 10px 25px rgba(239,68,68,.25)",
    transition: "0.2s",
  }}
  onMouseEnter={(e) =>
    (e.currentTarget.style.transform = "translateY(-2px)")
  }
  onMouseLeave={(e) =>
    (e.currentTarget.style.transform = "translateY(0)")
  }
>
  🗑️
</button>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  </table>

  {/* EMPTY STATE */}
  {filteredLeads.length === 0 && (
    <div
      style={{
        padding: 50,
        textAlign: "center",
        color: "#94A3B8",
        background: "rgba(255,255,255,.02)",
      }}
    >
      <div style={{ fontSize: 40, marginBottom: 10 }}>📭</div>
      No leads found. Try adding a new lead.
    </div>
  )}
</div>
    </div>
  );
}

export default Leads;