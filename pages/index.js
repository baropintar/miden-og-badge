import { useState } from "react";
import MidenBadge from "../components/MidenBadge";

export default function Home() {
  const [input, setInput] = useState("");
  const [eligible, setEligible] = useState(null);

  async function checkEligibility() {
    if (!input) return;
    const res = await fetch(`/api/check?handle=${input}`);
    const data = await res.json();
    setEligible(data.eligible);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0d0d0d",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "60px",
        fontFamily: "sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          color: "#ff7a00",
          marginBottom: "20px",
          textShadow: "0 0 15px rgba(255,122,0,0.5)",
        }}
      >
        Miden OG Checker
      </h1>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="@handle"
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "1px solid #333",
            background: "#1a1a1a",
            color: "white",
          }}
        />
        <button
          onClick={checkEligibility}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            background: "#ff7a00",
            border: "none",
            color: "black",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Check
        </button>
      </div>

      {eligible === true && <MidenBadge handle={input} />}
      {eligible === false && (
        <p style={{ color: "#ff4444" }}>Not eligible.</p>
      )}
    </div>
  );
}
