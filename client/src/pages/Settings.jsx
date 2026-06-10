import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
function MetricCard({ label, value, icon, color }) {
  return (
 <div
  style={{ ...styles.metricCard, borderColor: `${color}33`, transition: "all 0.25s ease",}}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-4px)";
    e.currentTarget.style.boxShadow = "0 20px 50px rgba(0,0,0,.35)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "none";
  }}
>
      <div style={{ ...styles.metricGlow, background: color }} />

      <div style={styles.metricTop}>
        <span style={{ fontSize: 18 }}>{icon}</span>

        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            color,
            background: `${color}22`,
            padding: "3px 8px",
            borderRadius: 999,
            border: `1px solid ${color}44`,
          }}
        >
          LIVE
        </span>
      </div>

      <div style={{ ...styles.metricValue, color }}>{value}</div>

      <div style={styles.metricLabel}>{label}</div>

      <div style={styles.metricBar}>
        <div
          style={{
            ...styles.metricFill,
            background: `linear-gradient(90deg, ${color}, transparent)`,
            width:
              typeof value === "number"
                ? `${Math.min(100, value)}%`
                : "70%",
          }}
        />
      </div>
    </div>
  );
}



function Settings() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    name: "",
    email: "",
    role: "User",
  });

  const [preferences, setPreferences] = useState({
    notifications: true,
    darkMode: true,
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  

  /* ---------------- LOAD LOCAL DATA ---------------- */
  useEffect(() => {
    setLoading(true);

    const storedLeads = JSON.parse(localStorage.getItem("leads")) || [];
    setLeads(storedLeads);

    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
  setUser({
    name: storedUser.name || "",
    email: storedUser.email || "",
    role: storedUser.role || "User",
  });
}

    const prefs = JSON.parse(localStorage.getItem("preferences"));
    if (prefs) setPreferences(prefs);

    setLoading(false);
  }, []);

  /* ---------------- SAVE HELPERS ---------------- */
  const saveUser = (updated) => {
    setUser(updated);
    localStorage.setItem("user", JSON.stringify(updated));
  };

  const savePreferences = (updated) => {
    setPreferences(updated);
    localStorage.setItem("preferences", JSON.stringify(updated));
  };

  /* ---------------- MOCK LEAD GENERATOR ---------------- */
  const generateFakeLeads = () => {
    const sample = [
      { _id: 1, name: "Alice", status: "New" },
      { _id: 2, name: "Bob", status: "Qualified" },
      { _id: 3, name: "Charlie", status: "Proposal" },
      { _id: 4, name: "David", status: "Won" },
      { _id: 5, name: "Eva", status: "New" },
    ];
    setLeads(sample);
    localStorage.setItem("leads", JSON.stringify(sample));
  };

  const fetchLeads = () => {
    setLoading(true);
    setTimeout(() => {
      generateFakeLeads();
      setLoading(false);
    }, 600);
  };

  /* ---------------- STATS ---------------- */
  const stats = useMemo(() => {
    const total = leads.length;
    const newLeads = leads.filter((l) => l.status === "New").length;
    const qualified = leads.filter((l) => l.status === "Qualified").length;
    const proposal = leads.filter((l) => l.status === "Proposal").length;
    const won = leads.filter((l) => l.status === "Won").length;

    const conversion = total ? Math.round((won / total) * 100) : 0;
    const health = total
      ? Math.round(((qualified + won) / total) * 100)
      : 0;

    return { total, newLeads, qualified, proposal, won, conversion, health };
  }, [leads]);

  const recent = leads.slice(-5).reverse();

  /* ---------------- PASSWORD LOGIC ---------------- */
  const getStrength = () => {
    const p = passwordData.newPassword;
    if (p.length < 6) return "Weak";
    if (p.length < 10) return "Medium";
    return "Strong";
  };

  const updatePassword = () => {
    if (!passwordData.currentPassword) return alert("Enter current password");
    if (passwordData.newPassword !== passwordData.confirmPassword)
      return alert("Passwords do not match");

    alert("Password updated");
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const logout = () => {
    if (!window.confirm("Logout?")) return;
    localStorage.clear();
    window.location.href = "/";
  };



  const { tab } = useParams();
  const activeTab = tab || "general";
  /* ---------------- UI ---------------- */
  return (
    <div style={styles.page}>
      {/* PREMIUM HEADER */}
<div style={styles.headerPremium}>
  {/* background glow */}
  <div style={styles.headerGlow} />

  {/* LEFT */}
  <div style={{ position: "relative", zIndex: 2 }}>
    <div style={styles.badge}>
      ⚙️ SYSTEM SETTINGS
    </div>

    <h1 style={styles.titlePremium}>
      Settings Dashboard
    </h1>

    <p style={styles.subtitlePremium}>
      Control your CRM preferences, profile settings, and system insights in one place
    </p>

    {/* quick info row */}
    <div style={styles.metaRow}>
      <span>📊 CRM Health: {stats.health}%</span>
      <span>•</span>
      <span>👤 {user.role}</span>
      <span>•</span>
      <span>📅 Live System</span>
    </div>
  </div>

  {/* RIGHT */}
  <div style={styles.headerActions}>
   <button
  onClick={fetchLeads}
  style={styles.primaryBtn}
  onMouseEnter={(e) => {
    e.currentTarget.style.background = "rgba(59,130,246,.15)";
    e.currentTarget.style.transform = "translateY(-1px)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background = "rgba(59,130,246,.08)";
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
  ⚡ Sync Data
</button>
<button
  onClick={logout}
  style={styles.dangerBtn}
  onMouseEnter={(e) => {
    e.currentTarget.style.background = "rgba(239,68,68,.15)";
    e.currentTarget.style.transform = "translateY(-1px)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background = "rgba(239,68,68,.08)";
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
  🚪 Logout
</button>
  </div>
</div>

      {/* STATS */}
     <div style={styles.statsGridPremium}>
  <MetricCard label="Total Leads" value={stats.total} icon="📊" color="#60A5FA" />
  <MetricCard label="New Leads" value={stats.newLeads} icon="🆕" color="#FBBF24" />
  <MetricCard label="Qualified" value={stats.qualified} icon="⚡" color="#22C55E" />
  <MetricCard label="Won Deals" value={stats.won} icon="🏆" color="#A78BFA" />
  <MetricCard label="Conversion" value={`${stats.conversion}%`} icon="📈" color="#EF4444" />
</div>

     <div style={styles.healthCard}>
  <div style={styles.healthTop}>
    <div>
      <h3 style={styles.healthTitle}>CRM Health</h3>
      <p style={styles.healthSubtitle}>
        System performance & lead quality score
      </p>
    </div>

    <div style={styles.healthBadge(stats.health)}>
      {stats.health}%
    </div>
  </div>

  {/* circular progress */}
  <div style={styles.healthCenter}>
    <div style={styles.circleWrap}>
      <svg width="120" height="120">
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="10"
          fill="none"
        />

        <circle
          cx="60"
          cy="60"
          r="52"
          stroke={
            stats.health > 70
              ? "#22C55E"
              : stats.health > 40
              ? "#FBBF24"
              : "#EF4444"
          }
          strokeWidth="10"
          fill="none"
          strokeDasharray={2 * Math.PI * 52}
          strokeDashoffset={
            2 * Math.PI * 52 * (1 - stats.health / 100)
          }
          strokeLinecap="round"
        />
      </svg>

      <div style={styles.circleText}>
        <div style={styles.circleValue}>{stats.health}%</div>
        <div style={styles.circleLabel}>Health</div>
      </div>
    </div>
  </div>

  {/* insight row */}
  <div style={styles.healthInsights}>
    <div style={styles.insightBox}>
      <span>🎯 Quality</span>
      <b>{stats.qualified}</b>
    </div>

    <div style={styles.insightBox}>
      <span>🏆 Wins</span>
      <b>{stats.won}</b>
    </div>

    <div style={styles.insightBox}>
      <span>📊 Total</span>
      <b>{stats.total}</b>
    </div>
  </div>
</div>

    {/* PROFILE */}
<div
  style={styles.profileCard}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-3px)";
    e.currentTarget.style.boxShadow = "0 25px 60px rgba(0,0,0,.35)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "none";
  }}
>
  {/* HEADER */}
  <div style={styles.profileHeader}>
    <div style={styles.profileLeft}>
      <div style={styles.profileAvatar}>👤</div>

      <div>
        <h3 style={styles.profileTitle}>Profile</h3>
        <p style={styles.profileSub}>
          Manage your account & identity settings
        </p>
      </div>
    </div>

    <span style={styles.profileBadge}>
      {isEditing ? "EDIT MODE" : "ACTIVE"}
    </span>
  </div>

  {/* GRID */}
  <div style={styles.profileGrid}>
    <input
      value={user.name}
      readOnly={!isEditing}
      onChange={(e) => saveUser({ ...user, name: e.target.value })}
      style={styles.input}
      placeholder="Full Name"
    />

    <input
      value={user.email}
      readOnly={!isEditing}
      onChange={(e) => saveUser({ ...user, email: e.target.value })}
      style={styles.input}
      placeholder="Email"
    />

    <input value={user.role} readOnly style={styles.input} />
  </div>

  {/* ACTION */}
  <div style={styles.profileAction}>
    <button
      onClick={() => setIsEditing(!isEditing)}
      style={isEditing ? styles.saveBtn : styles.editBtn}
    >
      <span style={{ marginRight: 6 }}>
        {isEditing ? "💾" : "✏️"}
      </span>
      {isEditing ? "Save Profile" : "Edit Profile"}
    </button>
  </div>
</div>

     {/* PASSWORD (PREMIUM) */}
<div style={styles.passwordCard}>
  <div style={styles.passwordHeader}>
    <div>
      <h3 style={styles.passwordTitle}>🔐 Security Center</h3>
      <p style={styles.passwordSub}>
        Update your password and monitor its strength in real time
      </p>
    </div>

    <div style={styles.passwordBadge}>
      {getStrength()}
    </div>
  </div>

  {/* strength bar */}
  <div style={styles.strengthBar}>
    <div
      style={{
        ...styles.strengthFill,
        width:
          getStrength() === "Weak"
            ? "30%"
            : getStrength() === "Medium"
            ? "65%"
            : "100%",
        background:
          getStrength() === "Weak"
            ? "#EF4444"
            : getStrength() === "Medium"
            ? "#FBBF24"
            : "#22C55E",
      }}
    />
  </div>

  {/* inputs */}
  <div style={styles.passwordGrid}>
    <input
      type="password"
      placeholder="Current password"
      value={passwordData.currentPassword}
      onChange={(e) =>
        setPasswordData({
          ...passwordData,
          currentPassword: e.target.value,
        })
      }
      style={styles.passwordInput}
    />

    <input
      type="password"
      placeholder="New password"
      value={passwordData.newPassword}
      onChange={(e) =>
        setPasswordData({
          ...passwordData,
          newPassword: e.target.value,
        })
      }
      style={styles.passwordInput}
    />

    <input
      type="password"
      placeholder="Confirm password"
      value={passwordData.confirmPassword}
      onChange={(e) =>
        setPasswordData({
          ...passwordData,
          confirmPassword: e.target.value,
        })
      }
      style={styles.passwordInput}
    />
  </div>

  {/* actions */}
  <div style={styles.passwordActions}>
    <button onClick={updatePassword} style={styles.updateBtn}>
      🔄 Update Password
    </button>

    <div style={styles.passwordHint}>
      💡 Use 8+ characters with numbers & symbols
    </div>
  </div>
</div>

      {/* RECENT ACTIVITY */}
      {/* RECENT ACTIVITY - PREMIUM */}
<div style={styles.activityCard}>
  <div style={styles.activityHeader}>
    <div>
      <h3 style={styles.activityTitle}>Recent Activity</h3>
      <p style={styles.activitySub}>
        Latest updates from your CRM pipeline
      </p>
    </div>

    <span style={styles.activityBadge}>
      {recent.length} items
    </span>
  </div>

  <div style={styles.activityList}>
    {recent.map((l, idx) => (
      <div
        key={l._id}
        style={styles.activityItem}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateX(6px)";
          e.currentTarget.style.background = "rgba(255,255,255,.06)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateX(0)";
          e.currentTarget.style.background = "rgba(255,255,255,.03)";
        }}
      >
        {/* left avatar */}
        <div style={styles.activityAvatar}>
          {l.name?.charAt(0) || "👤"}
        </div>

        {/* middle content */}
        <div style={styles.activityContent}>
          <div style={styles.activityName}>{l.name}</div>
          <div style={styles.activityMeta}>
            Lead updated in pipeline
          </div>
        </div>

        {/* right status */}
        <span style={styles.activityStatus(l.status)}>
          {l.status}
        </span>
      </div>
    ))}
  </div>
</div>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */
function Stat({ label, value }) {
  return (
    <div style={styles.statCard}>
      <p style={{ color: "#94A3B8" }}>{label}</p>
      <h2>{value}</h2>
    </div>
  );
}

/* ---------------- STYLES ---------------- */
const styles = {
  page: {
    minHeight: "100vh",
    padding: 24,
    color: "#E2E8F0",
    background: "#0B1220",
    fontFamily: "sans-serif",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  title: { fontSize: 32, margin: 0 },
  subtitle: { color: "#94A3B8" },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(5,1fr)",
    gap: 12,
    marginBottom: 20,
  },

  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 10,
  },

  card: {
    padding: 18,
    marginBottom: 16,
    borderRadius: 16,
    background: "rgba(255,255,255,.04)",
    border: "1px solid rgba(255,255,255,.08)",
  },

  statCard: {
    padding: 14,
    borderRadius: 14,
    background: "rgba(255,255,255,.04)",
    textAlign: "center",
  },

  input: {
    padding: 12,
    borderRadius: 12,
    background: "#111827",
    border: "1px solid rgba(255,255,255,.08)",
    color: "#fff",
  },

  btnBlue: {
    padding: "10px 14px",
    background: "#3B82F6",
    border: "none",
    borderRadius: 10,
    color: "#fff",
    cursor: "pointer",
  },

  btnRed: {
    padding: "10px 14px",
    background: "#EF4444",
    border: "none",
    borderRadius: 10,
    color: "#fff",
    cursor: "pointer",
  },

  btnYellow: {
    marginTop: 10,
    padding: "10px 14px",
    background: "#FBBF24",
    border: "none",
    borderRadius: 10,
    color: "#111",
    cursor: "pointer",
  },

  bar: {
    width: "100%",
    height: 10,
    background: "#1F2937",
    borderRadius: 999,
    overflow: "hidden",
  },

  barFill: {
    height: "100%",
    background: "#22C55E",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    padding: "6px 0",
    borderBottom: "1px solid rgba(255,255,255,.05)",
  },

  headerPremium: {
  position: "relative",
  padding: "26px 24px",
  borderRadius: 20,
  marginBottom: 22,

  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",

  background:
    "linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,.02))",
  border: "1px solid rgba(255,255,255,.10)",
  backdropFilter: "blur(18px)",
  boxShadow: "0 30px 80px rgba(0,0,0,.45)",
  overflow: "hidden",
},

headerGlow: {
  position: "absolute",
  top: -80,
  right: -80,
  width: 220,
  height: 220,
  background:
    "radial-gradient(circle, rgba(59,130,246,.25), transparent 60%)",
  filter: "blur(40px)",
},

badge: {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  fontSize: 12,
  fontWeight: 700,
  padding: "6px 12px",
  borderRadius: 999,

  color: "#60A5FA",
  background: "rgba(59,130,246,.12)",
  border: "1px solid rgba(59,130,246,.25)",
  marginBottom: 10,
},

titlePremium: {
  fontSize: 36,
  fontWeight: 900,
  margin: 0,
  letterSpacing: "-1px",

  background: "linear-gradient(135deg,#ffffff,#94A3B8)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
},

subtitlePremium: {
  marginTop: 6,
  fontSize: 13,
  color: "#94A3B8",
  maxWidth: 520,
  lineHeight: 1.5,
},

metaRow: {
  marginTop: 10,
  display: "flex",
  gap: 10,
  fontSize: 12,
  color: "#94A3B8",
  opacity: 0.9,
},

headerActions: {
  display: "flex",
  gap: 10,
  position: "relative",
  zIndex: 2,
},

primaryBtn: {
  padding: "10px 14px",
  borderRadius: 12,
  border: "1px solid rgba(59,130,246,.25)",
  cursor: "pointer",
  fontWeight: 700,
  color: "#93C5FD",

  background: "rgba(59,130,246,.08)",
  backdropFilter: "blur(12px)",

  transition: "all .2s ease",
},

dangerBtn: {
  padding: "10px 14px",
  borderRadius: 12,
  border: "1px solid rgba(239,68,68,.25)",
  cursor: "pointer",
  fontWeight: 700,
  color: "#FCA5A5",

  background: "rgba(239,68,68,.08)",
  backdropFilter: "blur(12px)",

  transition: "all .2s ease",
},

statsGridPremium: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: 14,
  marginBottom: 20,
},

metricCard: {
  position: "relative",
  padding: 16,
  borderRadius: 18,

  background:
    "linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,.02))",

  border: "1px solid rgba(255,255,255,.08)",
  backdropFilter: "blur(18px)",
  overflow: "hidden",
  cursor: "pointer",

  transition: "all .25s ease",
},

metricGlow: {
  position: "absolute",
  top: -60,
  right: -60,
  width: 120,
  height: 120,
  opacity: 0.18,
  filter: "blur(40px)",
  borderRadius: "50%",
},

metricTop: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
},

metricValue: {
  fontSize: 30,
  fontWeight: 900,
  marginTop: 10,
  letterSpacing: "-1px",
},

metricLabel: {
  fontSize: 12,
  color: "#94A3B8",
  marginTop: 2,
  fontWeight: 600,
},

metricBar: {
  marginTop: 10,
  height: 4,
  borderRadius: 999,
  background: "rgba(255,255,255,.06)",
  overflow: "hidden",
},

metricFill: {
  height: "100%",
  borderRadius: 999,
  transition: "width .6s ease",
},

healthCard: {
  padding: 20,
  borderRadius: 18,
  marginBottom: 20,

  background:
    "linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,.02))",

  border: "1px solid rgba(255,255,255,.08)",
  backdropFilter: "blur(18px)",
},

healthTop: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
},

healthTitle: {
  margin: 0,
  fontSize: 16,
  fontWeight: 800,
},

healthSubtitle: {
  margin: 0,
  fontSize: 12,
  color: "#94A3B8",
},

healthBadge: (value) => ({
  padding: "6px 12px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 800,

  color:
    value > 70
      ? "#22C55E"
      : value > 40
      ? "#FBBF24"
      : "#EF4444",

  background:
    value > 70
      ? "rgba(34,197,94,.12)"
      : value > 40
      ? "rgba(251,191,36,.12)"
      : "rgba(239,68,68,.12)",

  border: "1px solid rgba(255,255,255,.08)",
}),

healthCenter: {
  display: "flex",
  justifyContent: "center",
  marginTop: 10,
},

circleWrap: {
  position: "relative",
  width: 120,
  height: 120,
},

circleText: {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",

  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
},

circleValue: {
  fontSize: 20,
  fontWeight: 900,
},

circleLabel: {
  fontSize: 11,
  color: "#94A3B8",
},

healthInsights: {
  display: "flex",
  justifyContent: "space-between",
  marginTop: 16,
},

insightBox: {
  flex: 1,
  textAlign: "center",
  padding: 10,

  borderRadius: 12,
  background: "rgba(255,255,255,.03)",
  border: "1px solid rgba(255,255,255,.06)",

  display: "flex",
  flexDirection: "column",
  gap: 4,
  fontSize: 12,
  color: "#94A3B8",
},
profileCard: {
  padding: 18,
  borderRadius: 18,
  marginBottom: 16,

  background:
    "linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,.02))",

  border: "1px solid rgba(255,255,255,.08)",
  backdropFilter: "blur(18px)",

  transition: "all .25s ease",
},

profileHeader: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 16,
},

profileLeft: {
  display: "flex",
  alignItems: "center",
  gap: 12,
},

profileAvatar: {
  width: 42,
  height: 42,
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(59,130,246,.15)",
  border: "1px solid rgba(59,130,246,.25)",
  fontSize: 18,
},

profileTitle: {
  margin: 0,
  fontSize: 16,
  fontWeight: 800,
  color: "#E2E8F0",
},

profileSub: {
  margin: 0,
  fontSize: 12,
  color: "#94A3B8",
},

profileBadge: {
  fontSize: 11,
  fontWeight: 700,
  padding: "4px 10px",
  borderRadius: 999,

  color: "#60A5FA",
  background: "rgba(59,130,246,.12)",
  border: "1px solid rgba(59,130,246,.25)",
},

profileGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: 10,
  marginBottom: 14,
},

profileAction: {
  display: "flex",
  justifyContent: "flex-end",
},

editBtn: {
  padding: "10px 14px",
  borderRadius: 12,

  background: "rgba(59,130,246,.10)",
  border: "1px solid rgba(59,130,246,.25)",
  color: "#93C5FD",

  fontWeight: 700,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: 6,
  transition: "all .2s ease",
},

saveBtn: {
  padding: "10px 14px",
  borderRadius: 12,

  background: "rgba(34,197,94,.12)",
  border: "1px solid rgba(34,197,94,.25)",
  color: "#4ADE80",

  fontWeight: 700,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: 6,
  transition: "all .2s ease",
},
passwordCard: {
  padding: 20,
  borderRadius: 18,
  marginBottom: 16,

  background:
    "linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,.02))",

  border: "1px solid rgba(255,255,255,.08)",
  backdropFilter: "blur(18px)",

  transition: "all .25s ease",
},

passwordHeader: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginBottom: 10,
},

passwordTitle: {
  margin: 0,
  fontSize: 16,
  fontWeight: 900,
},

passwordSub: {
  margin: "4px 0 0 0",
  fontSize: 12,
  color: "#94A3B8",
},

passwordBadge: {
  padding: "6px 12px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 800,

  background: "rgba(59,130,246,.12)",
  border: "1px solid rgba(59,130,246,.25)",
  color: "#60A5FA",
},

strengthBar: {
  width: "100%",
  height: 6,
  borderRadius: 999,
  background: "rgba(255,255,255,.06)",
  overflow: "hidden",
  margin: "12px 0",
},

strengthFill: {
  height: "100%",
  borderRadius: 999,
  transition: "width .4s ease",
},

passwordGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: 10,
},

passwordInput: {
  padding: 12,
  borderRadius: 12,
  background: "#0F172A",
  border: "1px solid rgba(255,255,255,.08)",
  color: "#fff",
  outline: "none",
},

passwordActions: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: 14,
},

updateBtn: {
  padding: "10px 14px",
  borderRadius: 12,
  cursor: "pointer",
  fontWeight: 800,

  background: "rgba(34,197,94,.12)",
  border: "1px solid rgba(34,197,94,.25)",
  color: "#4ADE80",
},

passwordHint: {
  fontSize: 11,
  color: "#94A3B8",
},

activityCard: {
  padding: 18,
  marginBottom: 16,
  borderRadius: 18,

  background:
    "linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,.02))",

  border: "1px solid rgba(255,255,255,.08)",
  backdropFilter: "blur(18px)",
},

activityHeader: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 14,
},

activityTitle: {
  margin: 0,
  fontSize: 16,
  fontWeight: 800,
  color: "#E2E8F0",
},

activitySub: {
  margin: 0,
  fontSize: 12,
  color: "#94A3B8",
},

activityBadge: {
  fontSize: 11,
  fontWeight: 700,
  padding: "4px 10px",
  borderRadius: 999,
  color: "#A5B4FC",
  background: "rgba(99,102,241,.12)",
  border: "1px solid rgba(99,102,241,.25)",
},

activityList: {
  display: "flex",
  flexDirection: "column",
  gap: 10,
},

activityItem: {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",

  padding: "10px 12px",
  borderRadius: 12,

  background: "rgba(255,255,255,.03)",
  border: "1px solid rgba(255,255,255,.06)",

  transition: "all .2s ease",
  cursor: "pointer",
},

activityAvatar: {
  width: 34,
  height: 34,
  borderRadius: "50%",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  background: "rgba(59,130,246,.15)",
  border: "1px solid rgba(59,130,246,.25)",
  fontSize: 14,
  fontWeight: 700,
  color: "#93C5FD",
  marginRight: 10,
},

activityContent: {
  flex: 1,
  marginLeft: 10,
},

activityName: {
  fontSize: 13,
  fontWeight: 700,
  color: "#E2E8F0",
},

activityMeta: {
  fontSize: 11,
  color: "#94A3B8",
  marginTop: 2,
},

activityStatus: (status) => ({
  fontSize: 11,
  fontWeight: 700,
  padding: "4px 10px",
  borderRadius: 999,

  border: "1px solid rgba(255,255,255,.08)",

  color:
    status === "Won"
      ? "#22C55E"
      : status === "Qualified"
      ? "#60A5FA"
      : status === "Proposal"
      ? "#FBBF24"
      : "#A78BFA",

  background:
    status === "Won"
      ? "rgba(34,197,94,.12)"
      : status === "Qualified"
      ? "rgba(96,165,250,.12)"
      : status === "Proposal"
      ? "rgba(251,191,36,.12)"
      : "rgba(167,139,250,.12)",
}),
};

export default Settings;