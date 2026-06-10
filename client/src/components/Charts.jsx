import React, { useState, useEffect, useMemo } from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { FaUsers, FaChartLine, FaTrophy, FaDollarSign } from "react-icons/fa";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import API from "../services/api";

const COLORS = ["#38BDF8", "#22C55E", "#FB923C", "#A855F7"];

export default function Charts() {
  const [leads, setLeads] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await API.get("/leads");
        const data = Array.isArray(res.data) ? res.data : [];
        setLeads(data);
      } catch (err) {
        console.error("Dashboard error:", err);
        setLeads([]);
      }
    };

    fetchLeads();
  }, []);

  const data = useMemo(() => {
    const count = (s) => leads.filter((l) => l?.status === s).length;

    return [
      { name: "New", value: count("New") },
      { name: "Qualified", value: count("Qualified") },
      { name: "Proposal", value: count("Proposal") },
      { name: "Won", value: count("Won") },
    ];
  }, [leads]);

  const total = data.reduce((a, b) => a + b.value, 0);

  const cards = [
    { title: "Total", value: total, icon: <FaUsers /> },
    { title: "Qualified", value: data[1].value, icon: <FaChartLine /> },
    { title: "Won", value: data[3].value, icon: <FaTrophy /> },
    { title: "Revenue", value: total * 5000, icon: <FaDollarSign /> },
  ];

  return (
    <div style={{ width: "100%" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
        gap: "15px",
        marginBottom: "20px",
      }}>
        {cards.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: "#111827",
              padding: "18px",
              borderRadius: "12px",
              color: "white",
            }}
          >
            <div>{c.icon}</div>
            <h4>{c.title}</h4>
            <h2><CountUp end={c.value} duration={1} /></h2>
          </motion.div>
        ))}
      </div>

      <div style={{
        width: "100%",
        height: 350,
        background: "#0F172A",
        borderRadius: 16,
        position: "relative",
      }}>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={110}
              onMouseEnter={(_, i) => setActiveIndex(i)}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          textAlign: "center",
          color: "white",
        }}>
          <h2>{data[activeIndex]?.value || 0}</h2>
          <p>{data[activeIndex]?.name || "No Data"}</p>
        </div>
      </div>
    </div>
  );
}