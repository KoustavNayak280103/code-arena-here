import { useState, useEffect } from "react";

const DIFFS = ["All", "Easy", "Medium", "Hard"];

const diffStyle = {
  Easy   : { color: "var(--easy)",  bg: "var(--easy-bg)"  },
  Medium : { color: "var(--med)",   bg: "var(--med-bg)"   },
  Hard   : { color: "var(--hard)",  bg: "var(--hard-bg)"  },
};

function StatBox({ label, value, color }) {
  return (
    <div
      style={{
        background   : "var(--bg-surface)",
        border       : "1px solid var(--border)",
        borderRadius : "var(--radius-lg)",
        padding      : "20px 28px",
        display      : "flex",
        flexDirection: "column",
        gap          : 4,
        minWidth     : 110,
      }}
    >
      <span style={{ fontSize: "1.8rem", fontWeight: 700, color, lineHeight: 1 }}>{value}</span>
      <span style={{ fontSize: ".75rem", color: "var(--text-3)", fontWeight: 500, textTransform: "uppercase", letterSpacing: ".06em" }}>{label}</span>
    </div>
  );
}

function ProblemRow({ problem, index, onSelect }) {
  const d = problem.difficulty;
  const ds = diffStyle[d] ?? {};

  return (
    <button
      className="fade-up"
      onClick={() => onSelect(problem)}
      style={{
        animationDelay : `${index * 40}ms`,
        display        : "grid",
        gridTemplateColumns: "52px 1fr max-content max-content",
        alignItems     : "center",
        gap            : "12px 20px",
        background     : "var(--bg-surface)",
        border         : "1px solid var(--border)",
        borderRadius   : "var(--radius)",
        padding        : "16px 20px",
        cursor         : "pointer",
        textAlign      : "left",
        width          : "100%",
        transition     : "border-color .18s, background .18s, transform .18s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background    = "var(--bg-panel)";
        e.currentTarget.style.borderColor   = "var(--border-bright)";
        e.currentTarget.style.transform     = "translateX(4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background    = "var(--bg-surface)";
        e.currentTarget.style.borderColor   = "var(--border)";
        e.currentTarget.style.transform     = "translateX(0)";
      }}
    >
      {/* Number */}
      <span
        style={{
          fontFamily : "JetBrains Mono, monospace",
          fontSize   : ".8rem",
          color      : "var(--text-3)",
          textAlign  : "right",
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Title + tags */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span style={{ fontWeight: 600, fontSize: ".95rem", color: "var(--text-1)" }}>
          {problem.title}
        </span>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {problem.tags.map((t) => (
            <span key={t} className="tag tag-topic">{t}</span>
          ))}
        </div>
      </div>

      {/* Test count */}
      <span style={{ fontSize: ".78rem", color: "var(--text-3)" }}>
        {problem.totalTests} tests
      </span>

      {/* Difficulty badge */}
      <span
        style={{
          background   : ds.bg,
          color        : ds.color,
          fontSize     : ".72rem",
          fontWeight   : 700,
          padding      : "3px 12px",
          borderRadius : 99,
          letterSpacing: ".04em",
          textTransform: "uppercase",
          minWidth     : 72,
          textAlign    : "center",
        }}
      >
        {d}
      </span>
    </button>
  );
}

export default function ProblemList({ onSelect }) {
  const [problems, setProblems] = useState([]);
  const [filter, setFilter]     = useState("All");
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  useEffect(() => {
    fetch("/api/problems")
      .then((r) => r.json())
      .then((data) => { setProblems(data); setLoading(false); })
      .catch(() => { setError("Cannot reach the server. Is the backend running?"); setLoading(false); });
  }, []);

  const shown = filter === "All"
    ? problems
    : problems.filter((p) => p.difficulty === filter);

  const counts = {
    Easy   : problems.filter((p) => p.difficulty === "Easy").length,
    Medium : problems.filter((p) => p.difficulty === "Medium").length,
    Hard   : problems.filter((p) => p.difficulty === "Hard").length,
  };

  return (
    <main
      style={{
        flex      : 1,
        overflow  : "auto",
        padding   : "36px 0 60px",
      }}
    >
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 24px" }}>

        {/* Hero */}
        <div className="fade-up" style={{ marginBottom: 36 }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1.2, marginBottom: 10 }}>
            Sharpen your <span style={{ color: "var(--amber)" }}>problem-solving</span>
          </h1>
          <p style={{ color: "var(--text-2)", fontSize: ".95rem", maxWidth: 500 }}>
            Pick a challenge, write your solution in the language of your choice, and test it against real cases.
          </p>
        </div>

        {/* Stats */}
        <div className="fade-up" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 36, animationDelay: "60ms" }}>
          <StatBox label="Total"  value={problems.length} color="var(--text-1)" />
          <StatBox label="Easy"   value={counts.Easy}     color="var(--easy)"   />
          <StatBox label="Medium" value={counts.Medium}   color="var(--med)"    />
          <StatBox label="Hard"   value={counts.Hard}     color="var(--hard)"   />
        </div>

        {/* Filter tabs */}
        <div
          className="fade-up"
          style={{
            display      : "flex",
            gap          : 6,
            marginBottom : 20,
            background   : "var(--bg-surface)",
            border       : "1px solid var(--border)",
            borderRadius : "var(--radius)",
            padding      : 4,
            width        : "fit-content",
            animationDelay: "80ms",
          }}
        >
          {DIFFS.map((d) => (
            <button
              key={d}
              onClick={() => setFilter(d)}
              style={{
                background   : filter === d ? "var(--bg-elevated)" : "transparent",
                border       : filter === d ? "1px solid var(--border-bright)" : "1px solid transparent",
                borderRadius : "calc(var(--radius) - 2px)",
                color        : filter === d
                  ? (d === "Easy" ? "var(--easy)" : d === "Medium" ? "var(--med)" : d === "Hard" ? "var(--hard)" : "var(--amber)")
                  : "var(--text-3)",
                fontFamily   : "Outfit, sans-serif",
                fontSize     : ".82rem",
                fontWeight   : 600,
                padding      : "6px 16px",
                cursor       : "pointer",
                transition   : "all .15s",
                letterSpacing: ".02em",
              }}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--text-3)", padding: "40px 0" }}>
            <span className="spinner" /> Loading problems…
          </div>
        ) : error ? (
          <div
            style={{
              background   : "var(--fail-bg)",
              border       : "1px solid rgba(240,96,96,.25)",
              borderRadius : "var(--radius)",
              padding      : "16px 20px",
              color        : "var(--fail)",
              fontSize     : ".88rem",
            }}
          >
            {error}
          </div>
        ) : shown.length === 0 ? (
          <p style={{ color: "var(--text-3)", padding: "24px 0" }}>No problems found.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {shown.map((p, i) => (
              <ProblemRow key={p.id} problem={p} index={i} onSelect={onSelect} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
