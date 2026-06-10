import React, { useEffect, useState } from "react";

function Reports() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("leads");
    setLeads(saved ? JSON.parse(saved) : []);
    setLoading(false);
  }, []);

  // ================= STATS =================
  const total = leads.length;
  const newLeads = leads.filter(l => l.status === "New").length;
  const qualified = leads.filter(l => l.status === "Qualified").length;
  const proposal = leads.filter(l => l.status === "Proposal").length;
  const won = leads.filter(l => l.status === "Won").length;

  const conversionRate = total ? ((won / total) * 100).toFixed(1) : 0;
  const crmHealth = total ? Math.round(((qualified + won) / total) * 100) : 0;
  const revenue = won * 5000;

  // ================= EXPORT =================
  const exportCSV = () => {
    const headers = ["Name", "Email", "Phone", "Company", "Status"];

    const rows = leads.map(l => [
      l.name,
      l.email,
      l.phone,
      l.company,
      l.status,
    ]);

    const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "CRM_Leads.csv";
    a.click();
  };

  

  // ================= CARD =================
  const StatCard = ({ title, value, color, icon }) => {
    return (
      <div
        style={{
          position: "relative",
          padding: 22,
          borderRadius: 22,
          background:
            "linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,.02))",
          border: "1px solid rgba(255,255,255,.08)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 25px 70px rgba(0,0,0,.35)",
          transition: "0.3s",
          cursor: "pointer",
          overflow: "hidden",
        }}
        onMouseEnter={e =>
          (e.currentTarget.style.transform = "translateY(-8px)")
        }
        onMouseLeave={e =>
          (e.currentTarget.style.transform = "translateY(0)")
        }
      >
        {/* glow */}
        <div
          style={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 140,
            height: 140,
            background: color,
            filter: "blur(70px)",
            opacity: 0.2,
            borderRadius: "50%",
          }}
        />

        <div style={{ fontSize: 13, color: "#94A3B8" }}>
          {icon} {title}
        </div>

        <div
          style={{
            fontSize: 36,
            fontWeight: 900,
            marginTop: 10,
            color: color,
          }}
        >
          {value}
        </div>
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
          "radial-gradient(circle at top right, rgba(251,191,36,.12), transparent 40%)," +
          "radial-gradient(circle at bottom left, rgba(59,130,246,.12), transparent 45%)," +
          "#070B14",
        fontFamily: "Inter, sans-serif",
      }}
    >
     {/* HEADER */}
<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,

    padding: "22px 26px",
    borderRadius: 26,

    background:
      "linear-gradient(135deg, rgba(255,255,255,.07), rgba(255,255,255,.02))",

    border: "1px solid rgba(255,255,255,.10)",
    backdropFilter: "blur(25px)",
    boxShadow: "0 30px 80px rgba(0,0,0,.45)",

    position: "relative",
    overflow: "hidden",
  }}
>
  {/* glowing accent */}
  <div
    style={{
      position: "absolute",
      top: -80,
      right: -80,
      width: 220,
      height: 220,
      background: "rgba(251,191,36,.18)",
      filter: "blur(90px)",
      borderRadius: "50%",
    }}
  />

  {/* LEFT CONTENT */}
  <div style={{ position: "relative" }}>
    <div
      style={{
        display: "inline-block",
        padding: "6px 12px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 700,
        color: "#FBBF24",
        background: "rgba(251,191,36,.12)",
        border: "1px solid rgba(251,191,36,.25)",
        marginBottom: 10,
      }}
    >
      📊 LIVE CRM ANALYTICS
    </div>

    <h1
      style={{
        fontSize: 44,
        fontWeight: 900,
        margin: 0,
        letterSpacing: "-1px",

        background: "linear-gradient(135deg,#fff,#94A3B8)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      Reports Dashboard
    </h1>

    <p
      style={{
        color: "#94A3B8",
        marginTop: 6,
        fontSize: 14,
      }}
    >
      Track performance, conversions, and revenue insights in real time
    </p>
  </div>

  {/* RIGHT BUTTONS */}
  <div style={{ display: "flex", gap: 12, position: "relative" }}>
    <button
      onClick={exportCSV}
     style={{
  padding: "14px 20px",
  borderRadius: 14,
  border: "1px solid rgba(251,191,36,.35)",
  fontWeight: 800,
  cursor: "pointer",
  color: "#FCD34D",

  background: "rgba(251,191,36,.08)",

  backdropFilter: "blur(20px)",

  boxShadow: "0 15px 40px rgba(251,191,36,.15)",

  transition: "all .25s ease",
}}
      onMouseEnter={(e) => {
  e.currentTarget.style.transform = "translateY(-3px)";
  e.currentTarget.style.boxShadow =
    "0 25px 60px rgba(251,191,36,.30)";
  e.currentTarget.style.background =
    "rgba(251,191,36,.14)";
}}

onMouseLeave={(e) => {
  e.currentTarget.style.transform = "translateY(0)";
  e.currentTarget.style.boxShadow =
    "0 15px 40px rgba(251,191,36,.15)";
  e.currentTarget.style.background =
    "rgba(251,191,36,.08)";
}}
    >
      ⬇ Export CSV
    </button>
  </div>
</div>

      {/* LOADING */}
      {loading ? (
        <p style={{ color: "#94A3B8" }}>Loading data...</p>
      ) : (
        <>
          {/* MAIN STATS */}
         {/* MAIN STATS */}
<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 18,
    marginBottom: 28,
  }}
>
  {[
    { title: "Total Leads", value: total, color: "#FBBF24", icon: "📊" },
    { title: "New Leads", value: newLeads, color: "#38BDF8", icon: "🆕" },
    { title: "Qualified", value: qualified, color: "#22C55E", icon: "✅" },
    { title: "Proposal", value: proposal, color: "#F59E0B", icon: "📄" },
    { title: "Won Deals", value: won, color: "#A855F7", icon: "🏆" },
  ].map((item, i) => (
    <div
      key={i}
      style={{
        position: "relative",
        padding: "20px",
        borderRadius: "22px",
        overflow: "hidden",
        cursor: "pointer",

        background:
          "linear-gradient(135deg, rgba(255,255,255,.07), rgba(255,255,255,.02))",

        border: "1px solid rgba(255,255,255,.10)",
        backdropFilter: "blur(25px)",
        boxShadow: "0 25px 70px rgba(0,0,0,.4)",

        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-10px) scale(1.02)";
        e.currentTarget.style.boxShadow =
          `0 30px 90px rgba(0,0,0,.5), 0 0 25px ${item.color}55`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "0 25px 70px rgba(0,0,0,.4)";
      }}
    >
      {/* glow background */}
      <div
        style={{
          position: "absolute",
          top: -50,
          right: -50,
          width: 140,
          height: 140,
          background: item.color,
          filter: "blur(70px)",
          opacity: 0.18,
          borderRadius: "50%",
        }}
      />

      {/* ICON */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `${item.color}22`,
          border: `1px solid ${item.color}55`,
          fontSize: 20,
        }}
      >
        {item.icon}
      </div>

      {/* TITLE */}
      <div
        style={{
          marginTop: 12,
          fontSize: 13,
          color: "#94A3B8",
          letterSpacing: 0.5,
        }}
      >
        {item.title}
      </div>

      {/* VALUE */}
      <div
        style={{
          fontSize: 34,
          fontWeight: 900,
          marginTop: 6,
          color: "#fff",
        }}
      >
        {item.value}
      </div>

      {/* bottom accent bar */}
      <div
        style={{
          marginTop: 12,
          height: 3,
          width: "60%",
          borderRadius: 10,
          background: `linear-gradient(90deg, ${item.color}, transparent)`,
        }}
      />
    </div>
  ))}
</div>

      {/* INSIGHTS */}
<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 18,
    marginBottom: 25,
  }}
>
  {/* CRM HEALTH */}
  <div
    style={{
      position: "relative",
      padding: 22,
      borderRadius: 22,
      background:
        "linear-gradient(135deg, rgba(34,197,94,.10), rgba(255,255,255,.03))",
      border: "1px solid rgba(34,197,94,.25)",
      backdropFilter: "blur(20px)",
      overflow: "hidden",
      boxShadow: "0 25px 70px rgba(0,0,0,.35)",
    }}
  >
    <div style={{ fontSize: 13, color: "#94A3B8" }}>
      💚 CRM Health
    </div>

    <div style={{ fontSize: 34, fontWeight: 900, color: "#22C55E" }}>
      {crmHealth}%
    </div>

    <div
      style={{
        marginTop: 12,
        height: 6,
        borderRadius: 50,
        background: "#0F172A",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${crmHealth}%`,
          height: "100%",
          background: "linear-gradient(90deg,#22C55E,#16A34A)",
          boxShadow: "0 0 20px rgba(34,197,94,.5)",
        }}
      />
    </div>

    {/* glow */}
    <div
      style={{
        position: "absolute",
        top: -60,
        right: -60,
        width: 160,
        height: 160,
        background: "rgba(34,197,94,.25)",
        filter: "blur(80px)",
        borderRadius: "50%",
      }}
    />
  </div>

  {/* CONVERSION RATE */}
  <div
    style={{
      position: "relative",
      padding: 22,
      borderRadius: 22,
      background:
        "linear-gradient(135deg, rgba(251,191,36,.10), rgba(255,255,255,.03))",
      border: "1px solid rgba(251,191,36,.25)",
      backdropFilter: "blur(20px)",
      overflow: "hidden",
      boxShadow: "0 25px 70px rgba(0,0,0,.35)",
    }}
  >
    <div style={{ fontSize: 13, color: "#94A3B8" }}>
      📈 Conversion Rate
    </div>

    <div style={{ fontSize: 34, fontWeight: 900, color: "#FBBF24" }}>
      {conversionRate}%
    </div>

    <div
      style={{
        marginTop: 12,
        height: 6,
        borderRadius: 50,
        background: "#0F172A",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${conversionRate}%`,
          height: "100%",
          background:
            "linear-gradient(90deg,#FBBF24,#F59E0B,#F97316)",
          boxShadow: "0 0 20px rgba(251,191,36,.5)",
        }}
      />
    </div>

    <div
      style={{
        position: "absolute",
        top: -60,
        right: -60,
        width: 160,
        height: 160,
        background: "rgba(251,191,36,.25)",
        filter: "blur(80px)",
        borderRadius: "50%",
      }}
    />
  </div>

  {/* REVENUE */}
  <div
    style={{
      position: "relative",
      padding: 22,
      borderRadius: 22,
      background:
        "linear-gradient(135deg, rgba(96,165,250,.10), rgba(255,255,255,.03))",
      border: "1px solid rgba(96,165,250,.25)",
      backdropFilter: "blur(20px)",
      overflow: "hidden",
      boxShadow: "0 25px 70px rgba(0,0,0,.35)",
    }}
  >
    <div style={{ fontSize: 13, color: "#94A3B8" }}>
      💰 Revenue Estimate
    </div>

    <div style={{ fontSize: 34, fontWeight: 900, color: "#60A5FA" }}>
      ₹{revenue.toLocaleString()}
    </div>

    <div style={{ marginTop: 10, fontSize: 12, color: "#94A3B8" }}>
      Based on won leads × ₹5,000 per deal
    </div>

    <div
      style={{
        position: "absolute",
        top: -60,
        right: -60,
        width: 160,
        height: 160,
        background: "rgba(96,165,250,.25)",
        filter: "blur(80px)",
        borderRadius: "50%",
      }}
    />
  </div>
</div>

       {/* PROGRESS */}
<div
  style={{
    padding: 28,
    borderRadius: 26,
    background:
      "linear-gradient(135deg, rgba(255,255,255,.05), rgba(255,255,255,.02))",
    border: "1px solid rgba(255,255,255,.10)",
    boxShadow: "0 25px 70px rgba(0,0,0,.4)",
    marginBottom: 25,
    position: "relative",
    overflow: "hidden",
  }}
>
  {/* glow */}
  <div
    style={{
      position: "absolute",
      top: -80,
      right: -80,
      width: 220,
      height: 220,
      background: "rgba(251,191,36,.18)",
      filter: "blur(90px)",
      borderRadius: "50%",
    }}
  />

  <div style={{ position: "relative" }}>
    {/* header */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
      }}
    >
      <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>
        Conversion Progress
      </h3>

      <span
        style={{
          fontSize: 12,
          fontWeight: 700,
          padding: "6px 10px",
          borderRadius: 999,
          color:
            conversionRate > 60
              ? "#22C55E"
              : conversionRate > 30
              ? "#FBBF24"
              : "#FB7185",
          background:
            conversionRate > 60
              ? "rgba(34,197,94,.12)"
              : conversionRate > 30
              ? "rgba(251,191,36,.12)"
              : "rgba(251,113,133,.12)",
          border: "1px solid rgba(255,255,255,.08)",
        }}
      >
        {conversionRate}% achieved
      </span>
    </div>

    {/* progress bar background */}
    <div
      style={{
        height: 14,
        width: "100%",
        background: "#0F172A",
        borderRadius: 999,
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* animated fill */}
      <div
        style={{
          height: "100%",
          width: `${conversionRate}%`,
          background:
            "linear-gradient(90deg,#FBBF24,#F59E0B,#F97316)",
          borderRadius: 999,
          boxShadow: "0 0 25px rgba(251,191,36,.5)",
          transition: "width 0.6s ease-in-out",
        }}
      />

      {/* shine effect */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: "100%",
          width: "100%",
          background:
            "linear-gradient(120deg, transparent, rgba(255,255,255,.15), transparent)",
          animation: "shine 2.5s infinite",
        }}
      />
    </div>

    {/* labels */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: 10,
        fontSize: 12,
        color: "#94A3B8",
      }}
    >
      <span>0%</span>
      <span style={{ color: "#FBBF24", fontWeight: 700 }}>
        Target Progress
      </span>
      <span>100%</span>
    </div>
  </div>

  {/* animation keyframes */}
  <style>
    {`
      @keyframes shine {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
    `}
  </style>
</div>
          {/* RECENT LEADS */}
<div
  style={{
    padding: 26,
    borderRadius: 26,
    background:
      "linear-gradient(135deg, rgba(255,255,255,.05), rgba(255,255,255,.02))",
    border: "1px solid rgba(255,255,255,.10)",
    boxShadow: "0 25px 70px rgba(0,0,0,.4)",
    backdropFilter: "blur(20px)",
  }}
>
  {/* header */}
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
    }}
  >
    <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>
      Recent Leads
    </h3>

    <span
      style={{
        fontSize: 12,
        color: "#94A3B8",
        background: "rgba(148,163,184,.1)",
        padding: "6px 10px",
        borderRadius: 999,
        border: "1px solid rgba(255,255,255,.08)",
      }}
    >
      Latest {Math.min(leads.length, 8)} entries
    </span>
  </div>

  {/* list */}
  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
    {leads.slice(0, 8).map((l, i) => {
      const statusColor =
        l.status === "New"
          ? "#38BDF8"
          : l.status === "Qualified"
          ? "#22C55E"
          : l.status === "Proposal"
          ? "#FBBF24"
          : l.status === "Won"
          ? "#A855F7"
          : "#94A3B8";

      return (
        <div
          key={i}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",

            padding: "14px 16px",
            borderRadius: 16,

            background: "rgba(15,23,42,.4)",
            border: "1px solid rgba(255,255,255,.06)",

            transition: "0.25s",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateX(6px)";
            e.currentTarget.style.background =
              "rgba(255,255,255,.06)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateX(0)";
            e.currentTarget.style.background =
              "rgba(15,23,42,.4)";
          }}
        >
          {/* LEFT SIDE */}
          <div>
            <div
              style={{
                color: "#fff",
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              {l.name}
            </div>

            <div
              style={{
                fontSize: 12,
                color: "#94A3B8",
                marginTop: 2,
              }}
            >
              {l.company} • {l.email}
            </div>
          </div>

          {/* RIGHT SIDE (STATUS BADGE) */}
          <div
            style={{
              padding: "6px 12px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 800,
              color: statusColor,
              background: `${statusColor}20`,
              border: `1px solid ${statusColor}40`,
              minWidth: 90,
              textAlign: "center",
            }}
          >
            {l.status}
          </div>
        </div>
      );
    })}
  </div>

  {/* empty state */}
  {leads.length === 0 && (
    <div
      style={{
        textAlign: "center",
        color: "#94A3B8",
        padding: 30,
      }}
    >
      No leads available yet
    </div>
  )}
</div>
        </>
      )}
    </div>
  );
}

export default Reports;