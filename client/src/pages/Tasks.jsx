import React, { useEffect, useMemo, useState } from "react";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [newTask, setNewTask] = useState({
    title: "",
    priority: "Medium",
    dueDate: "",
  });

  // ================= LOAD FROM LOCALSTORAGE =================
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    setTasks(saved ? JSON.parse(saved) : []);
  }, []);

  // ================= SAVE =================
  const saveTasks = (updated) => {
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  // ================= ADD TASK =================
  const addTask = () => {
    if (!newTask.title.trim()) return alert("Enter task title");

    const task = {
      _id: Date.now(),
      title: newTask.title,
      priority: newTask.priority,
      dueDate: newTask.dueDate,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    saveTasks([task, ...tasks]);
    setNewTask({ title: "", priority: "Medium", dueDate: "" });
  };

  // ================= DELETE =================
  const deleteTask = (id) => {
    const updated = tasks.filter((t) => t._id !== id);
    saveTasks(updated);
  };

  // ================= TOGGLE =================
  const toggleTask = (task) => {
    const updated = tasks.map((t) =>
      t._id === task._id
        ? {
            ...t,
            status: t.status === "Completed" ? "Pending" : "Completed",
          }
        : t
    );
    saveTasks(updated);
  };

  // ================= FILTERED TASKS =================
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchSearch = t.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchFilter =
        filter === "All"
          ? true
          : filter === "Completed"
          ? t.status === "Completed"
          : t.status === "Pending";

      return matchSearch && matchFilter;
    });
  }, [tasks, search, filter]);

  // ================= STATS =================
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pending = total - completed;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  // ================= PRIORITY COLOR =================
  const getPriority = (p) => {
    if (p === "High") return "#EF4444";
    if (p === "Medium") return "#FBBF24";
    return "#22C55E";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 30,
        color: "#E2E8F0",
        background:
          "radial-gradient(circle at top right, rgba(251,191,36,.12), transparent 40%), #0B1220",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* HEADER */}
<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "26px 28px",
    borderRadius: 28,

    background:
      "linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,.02))",

    border: "1px solid rgba(255,255,255,.10)",
    backdropFilter: "blur(30px)",
    boxShadow: "0 30px 90px rgba(0,0,0,.55)",

    marginBottom: 22,
    position: "relative",
    overflow: "hidden",
  }}
>
  {/* glow background */}
  <div
    style={{
      position: "absolute",
      top: -90,
      right: -90,
      width: 260,
      height: 260,
      background:
        "radial-gradient(circle, rgba(251,191,36,.25), transparent 60%)",
      filter: "blur(40px)",
    }}
  />

  {/* LEFT SECTION */}
  <div style={{ position: "relative" }}>
    {/* badge */}
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 12px",
        borderRadius: 999,

        fontSize: 12,
        fontWeight: 700,
        letterSpacing: 0.5,

        color: "#FBBF24",
        background: "rgba(251,191,36,.10)",
        border: "1px solid rgba(251,191,36,.25)",
        marginBottom: 10,
      }}
    >
      ⚡ TASK MANAGEMENT
    </div>

    {/* title */}
    <h1
      style={{
        fontSize: 44,
        fontWeight: 900,
        margin: 0,
        letterSpacing: "-1px",
        lineHeight: 1.1,

        background: "linear-gradient(135deg,#fff,#94A3B8)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      Tasks Dashboard
    </h1>

    {/* subtitle */}
    <p
      style={{
        marginTop: 6,
        fontSize: 14,
        color: "#94A3B8",
        maxWidth: 420,
      }}
    >
      Organize work, track completion, and manage productivity in real time
    </p>
  </div>

  {/* RIGHT SECTION */}
  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
    {/* progress pill */}
    <div
      style={{
        padding: "10px 14px",
        borderRadius: 999,

        fontSize: 13,
        fontWeight: 800,

        color: "#22C55E",
        background: "rgba(34,197,94,.10)",
        border: "1px solid rgba(34,197,94,.25)",

        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      <span style={{ fontSize: 14 }}>📊</span>
      Progress: {progress}%
    </div>

    {/* subtle divider */}
    <div
      style={{
        width: 1,
        height: 28,
        background: "rgba(255,255,255,.10)",
      }}
    />

    {/* mini stats pill */}
    <div
      style={{
        padding: "10px 14px",
        borderRadius: 999,

        fontSize: 12,
        fontWeight: 700,

        color: "#94A3B8",
        background: "rgba(255,255,255,.04)",
        border: "1px solid rgba(255,255,255,.08)",
      }}
    >
      {completed}/{total} Done
    </div>
  </div>
</div>

      {/* STATS — PREMIUM DASHBOARD VERSION */}
<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 18,
    marginBottom: 24,
  }}
>
  {[
    {
      label: "Total Tasks",
      value: total,
      icon: "📋",
      color: "#FBBF24",
      hint: "All created tasks",
    },
    {
      label: "Completed",
      value: completed,
      icon: "✅",
      color: "#22C55E",
      hint: "Finished successfully",
    },
    {
      label: "Pending",
      value: pending,
      icon: "⏳",
      color: "#EF4444",
      hint: "Awaiting action",
    },
    {
      label: "Progress",
      value: `${progress}%`,
      icon: "📊",
      color: "#3B82F6",
      hint: "Overall completion",
    },
  ].map((kpi, i) => (
    <div
      key={i}
      style={{
        position: "relative",
        padding: 18,
        borderRadius: 22,
        background:
          "linear-gradient(135deg, rgba(255,255,255,.07), rgba(255,255,255,.02))",
        border: "1px solid rgba(255,255,255,.10)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 25px 80px rgba(0,0,0,.35)",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-7px) scale(1.01)";
        e.currentTarget.style.boxShadow =
          "0 35px 100px rgba(0,0,0,.45)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow =
          "0 25px 80px rgba(0,0,0,.35)";
      }}
    >
      {/* glow orb */}
      <div
        style={{
          position: "absolute",
          top: -50,
          right: -50,
          width: 140,
          height: 140,
          background: kpi.color,
          filter: "blur(80px)",
          opacity: 0.18,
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
        <div style={{ fontSize: 22 }}>{kpi.icon}</div>

        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.5px",
            padding: "4px 10px",
            borderRadius: 999,
            color: kpi.color,
            background: `${kpi.color}22`,
            border: `1px solid ${kpi.color}55`,
          }}
        >
          LIVE
        </div>
      </div>

      {/* VALUE */}
      <div
        style={{
          fontSize: 38,
          fontWeight: 900,
          marginTop: 12,
          color: kpi.color,
          letterSpacing: "-1px",
        }}
      >
        {kpi.value}
      </div>

      {/* LABEL */}
      <div
        style={{
          fontSize: 15,
          fontWeight: 700,
          marginTop: 2,
        }}
      >
        {kpi.label}
      </div>

      {/* HINT */}
      <div
        style={{
          fontSize: 12,
          color: "#94A3B8",
          marginTop: 4,
        }}
      >
        {kpi.hint}
      </div>

      {/* bottom accent line */}
      <div
        style={{
          marginTop: 12,
          height: 3,
          width: "100%",
          borderRadius: 999,
          background: "rgba(255,255,255,.06)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width:
              kpi.label === "Progress" ? `${progress}%` : "100%",
            background: `linear-gradient(90deg, ${kpi.color}, transparent)`,
          }}
        />
      </div>
    </div>
  ))}
</div>

      

     {/* ADD TASK — PREMIUM CARD */}
<div
  style={{
    position: "relative",
    padding: 24,
    borderRadius: 26,
    marginBottom: 22,

    background:
      "linear-gradient(135deg, rgba(255,255,255,.08), rgba(255,255,255,.03))",

    border: "1px solid rgba(255,255,255,.12)",
    backdropFilter: "blur(30px)",
    boxShadow: "0 30px 90px rgba(0,0,0,.45)",
    overflow: "hidden",
  }}
>
  {/* glow */}
  <div
    style={{
      position: "absolute",
      top: -60,
      right: -60,
      width: 180,
      height: 180,
      background: "rgba(251,191,36,.18)",
      filter: "blur(60px)",
      borderRadius: "50%",
    }}
  />

  {/* title row */}
  <div style={{ marginBottom: 16, position: "relative" }}>
    <h2 style={{ margin: 0, fontSize: 18, fontWeight: 900 }}>
      ➕ Create New Task
    </h2>
    <p style={{ margin: 0, fontSize: 12, color: "#94A3B8" }}>
      Add tasks with priority and deadline tracking
    </p>
  </div>

  {/* inputs grid */}
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "2.2fr 1fr 1fr auto",
      gap: 12,
      position: "relative",
      zIndex: 2,
    }}
  >
    {/* TITLE */}
    <div style={{ position: "relative" }}>
      <input
        placeholder="Enter task title..."
        value={newTask.title}
        onChange={(e) =>
          setNewTask({ ...newTask, title: e.target.value })
        }
        style={{
          ...input,
          width: "100%",
          padding: "14px 14px",
          borderRadius: 16,
          outline: "none",
          transition: "0.25s",
        }}
        onFocus={(e) =>
          (e.currentTarget.style.border = "1px solid #FBBF24")
        }
        onBlur={(e) =>
          (e.currentTarget.style.border =
            "1px solid rgba(255,255,255,.08)")
        }
      />
    </div>

    {/* PRIORITY */}
    <div>
      <select
        value={newTask.priority}
        onChange={(e) =>
          setNewTask({ ...newTask, priority: e.target.value })
        }
        style={{
          ...input,
          width: "100%",
          padding: "14px",
          borderRadius: 16,
          cursor: "pointer",
        }}
      >
        <option>High 🔴</option>
        <option>Medium 🟡</option>
        <option>Low 🟢</option>
      </select>
    </div>

    {/* DATE */}
    <div>
      <input
        type="date"
        value={newTask.dueDate}
        onChange={(e) =>
          setNewTask({ ...newTask, dueDate: e.target.value })
        }
        style={{
          ...input,
          width: "100%",
          padding: "14px",
          borderRadius: 16,
          cursor: "pointer",
        }}
      />
    </div>

    {/* BUTTON */}
    <button
  onClick={addTask}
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
    e.currentTarget.style.transform =
      "translateY(-3px) scale(1.02)";
    e.currentTarget.style.background =
      "rgba(251,191,36,.12)";
    e.currentTarget.style.boxShadow =
      "0 20px 60px rgba(251,191,36,.25)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform =
      "translateY(0) scale(1)";
    e.currentTarget.style.background =
      "rgba(251,191,36,.08)";
    e.currentTarget.style.boxShadow =
      "0 15px 40px rgba(251,191,36,.15)";
  }}
>
  ➕ Add Task
</button>
  </div>

  {/* hint footer */}
  <div
    style={{
      marginTop: 14,
      fontSize: 12,
      color: "#94A3B8",
      position: "relative",
      zIndex: 2,
    }}
  >
    Tip: Use priorities to focus on high-impact work first ⚡
  </div>
</div> 

     {/* SEARCH — PREMIUM UX */}
<div
  style={{
    display: "flex",
    gap: 12,
    marginBottom: 20,
    alignItems: "center",
    flexWrap: "wrap",
  }}
>
  {/* SEARCH INPUT WRAPPER */}
  <div
    style={{
      flex: 1,
      minWidth: 220,
      position: "relative",
    }}
  >
    {/* glow background */}
    <div
      style={{
        position: "absolute",
        inset: -2,
        borderRadius: 16,
        background:
          "linear-gradient(90deg, rgba(59,130,246,.25), rgba(34,197,94,.15), rgba(251,191,36,.15))",
        filter: "blur(14px)",
        opacity: 0.6,
      }}
    />

    {/* input */}
    <input
      placeholder="Search tasks, keywords, priority..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        width: "100%",
        padding: "14px 44px 14px 44px",
        borderRadius: 16,
        background: "rgba(15,23,42,.85)",
        border: "1px solid rgba(255,255,255,.10)",
        color: "#fff",
        outline: "none",
        fontSize: 14,
        backdropFilter: "blur(20px)",
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,.04)",
      }}
    />

    {/* search icon */}
    <div
      style={{
        position: "absolute",
        left: 14,
        top: "50%",
        transform: "translateY(-50%)",
        fontSize: 14,
        opacity: 0.7,
      }}
    >
      🔍
    </div>

    {/* shortcut hint */}
    <div
      style={{
        position: "absolute",
        right: 12,
        top: "50%",
        transform: "translateY(-50%)",
        fontSize: 11,
        color: "#94A3B8",
        background: "rgba(255,255,255,.06)",
        padding: "4px 8px",
        borderRadius: 8,
        border: "1px solid rgba(255,255,255,.08)",
      }}
    >
      Ctrl + K
    </div>
  </div>

  {/* FILTER PILLS (UPGRADED DROPDOWN) */}
  <div
    style={{
      display: "flex",
      gap: 8,
      padding: 6,
      borderRadius: 14,
      background: "rgba(255,255,255,.04)",
      border: "1px solid rgba(255,255,255,.08)",
      backdropFilter: "blur(20px)",
    }}
  >
    {["All", "Completed", "Pending"].map((f) => (
      <button
        key={f}
        onClick={() => setFilter(f)}
        style={{
          padding: "8px 12px",
          borderRadius: 10,
          border: "none",
          cursor: "pointer",
          fontSize: 12,
          fontWeight: 700,
          transition: "all .2s ease",
          background:
            filter === f
              ? "linear-gradient(135deg,#3B82F6,#22C55E)"
              : "transparent",
          color: filter === f ? "#fff" : "#94A3B8",
          boxShadow:
            filter === f ? "0 10px 25px rgba(59,130,246,.25)" : "none",
        }}
      >
        {f}
      </button>
    ))}
  </div>
</div>

     {/* TASK LIST — PREMIUM CLEAN VERSION */}
<div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
  {filteredTasks.length === 0 ? (
    <div
      style={{
        padding: 20,
        textAlign: "center",
        color: "#94A3B8",
        background: "rgba(255,255,255,.03)",
        border: "1px dashed rgba(255,255,255,.12)",
        borderRadius: 16,
      }}
    >
      No tasks found 📭
    </div>
  ) : (
    filteredTasks.map((t) => (
      <div
        key={t._id}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 18px",
          borderRadius: 18,

          background: "rgba(255,255,255,.04)",
          border: "1px solid rgba(255,255,255,.10)",

          backdropFilter: "blur(20px)",
          transition: "all .25s ease",
          boxShadow: "0 10px 30px rgba(0,0,0,.25)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-3px)";
          e.currentTarget.style.border = "1px solid rgba(255,255,255,.18)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.border = "1px solid rgba(255,255,255,.10)";
        }}
      >
        {/* LEFT SIDE */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* TITLE */}
          <div
            style={{
              fontWeight: 800,
              fontSize: 15,
              color: t.status === "Completed" ? "#94A3B8" : "#E2E8F0",
              textDecoration:
                t.status === "Completed" ? "line-through" : "none",
              letterSpacing: "0.2px",
            }}
          >
            {t.status === "Completed" ? "✔ " : "📝 "}
            {t.title}
          </div>

          {/* META INFO */}
          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 6,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            {/* PRIORITY */}
            <span
              style={{
                fontSize: 11,
                padding: "4px 10px",
                borderRadius: 999,
                fontWeight: 700,
                background: `${getPriority(t.priority)}22`,
                color: getPriority(t.priority),
                border: `1px solid ${getPriority(t.priority)}55`,
              }}
            >
              {t.priority === "High"
                ? "🔴 High"
                : t.priority === "Medium"
                ? "🟡 Medium"
                : "🟢 Low"}
            </span>

            {/* DATE */}
            {t.dueDate && (
              <span
                style={{
                  fontSize: 11,
                  color: "#94A3B8",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                📅 {t.dueDate}
              </span>
            )}
          </div>
        </div>

        {/* RIGHT SIDE ACTIONS */}
        <div style={{ display: "flex", gap: 10 }}>
          {/* TOGGLE BUTTON */}
          <button
            onClick={() => toggleTask(t)}
            title={t.status === "Completed" ? "Mark Pending" : "Mark Done"}
            style={{
              padding: "8px 10px",
              borderRadius: 10,
              border: "none",
              cursor: "pointer",

              fontSize: 14,
              fontWeight: 800,

              background:
                t.status === "Completed"
                  ? "rgba(251,191,36,.15)"
                  : "rgba(34,197,94,.15)",

              color: t.status === "Completed" ? "#FBBF24" : "#22C55E",

              transition: "0.2s ease",
            }}
          >
            {t.status === "Completed" ? "↩ Undo" : "✔ Done"}
          </button>

          {/* DELETE BUTTON */}
          <button
            onClick={() => deleteTask(t._id)}
            title="Delete Task"
            style={{
              padding: "8px 10px",
              borderRadius: 10,
              border: "none",
              cursor: "pointer",

              fontSize: 14,
              fontWeight: 800,

              background: "rgba(239,68,68,.15)",
              color: "#EF4444",

              transition: "0.2s ease",
            }}
          >
            🗑 Delete
          </button>
        </div>
      </div>
    ))
  )}
</div>
    </div>
  );
}

/* ================= STYLES ================= */

const input = {
  padding: 14,
  borderRadius: 14,
  background: "#0F172A",
  border: "1px solid rgba(255,255,255,.08)",
  color: "#fff",
};

const btn = {
  background: "linear-gradient(135deg,#FBBF24,#F59E0B)",
  border: "none",
  borderRadius: 14,
  fontWeight: 800,
  cursor: "pointer",
  color: "#111",
};

const btnSmall = {
  padding: "8px 12px",
  background: "#22C55E",
  border: "none",
  borderRadius: 10,
  color: "#fff",
  cursor: "pointer",
};

const danger = {
  padding: "8px 12px",
  background: "#EF4444",
  border: "none",
  borderRadius: 10,
  color: "#fff",
  cursor: "pointer",
};

export default Tasks;