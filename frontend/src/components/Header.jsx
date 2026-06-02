import { useState, useEffect } from "react";

const Logo = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect width="28" height="28" rx="7" fill="#f0a843" fillOpacity=".12" />
    <path d="M8 10l4 4-4 4" stroke="#f0a843" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 18h6" stroke="#f0a843" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export default function Header({ onLogoClick, activeProblemTitle }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n) => String(n).padStart(2, "0");
  const hh  = pad(time.getHours());
  const mm  = pad(time.getMinutes());
  const ss  = pad(time.getSeconds());

  return (
    <header
      style={{
        height        : "var(--hdr-h)",
        background    : "var(--bg-surface)",
        borderBottom  : "1px solid var(--border)",
        display       : "flex",
        alignItems    : "center",
        padding       : "0 20px",
        gap           : "16px",
        flexShrink    : 0,
        position      : "relative",
        zIndex        : 10,
      }}
    >
      {/* Logo */}
      <button
        onClick={onLogoClick}
        style={{
          display    : "flex",
          alignItems : "center",
          gap        : "10px",
          background : "none",
          border     : "none",
          cursor     : "pointer",
          padding    : 0,
        }}
      >
        <Logo />
        <span
          style={{
            fontFamily : "Outfit, sans-serif",
            fontWeight : 700,
            fontSize   : "1.1rem",
            letterSpacing: "-.01em",
            color      : "var(--text-1)",
          }}
        >
          Code<span style={{ color: "var(--amber)" }}>Arena</span>
        </span>
      </button>

      {/* Breadcrumb */}
      {activeProblemTitle && (
        <>
          <span style={{ color: "var(--border-bright)", fontSize: ".9rem" }}>/</span>
          <span style={{ color: "var(--text-2)", fontSize: ".85rem", maxWidth: 280, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
            {activeProblemTitle}
          </span>
        </>
      )}

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Clock */}
      <span
        style={{
          fontFamily : "JetBrains Mono, monospace",
          fontSize   : ".78rem",
          color      : "var(--text-3)",
          letterSpacing: ".05em",
        }}
      >
        {hh}:{mm}:{ss}
      </span>

      {/* Pill */}
      <div
        style={{
          display      : "flex",
          alignItems   : "center",
          gap          : "6px",
          background   : "var(--bg-elevated)",
          border       : "1px solid var(--border)",
          borderRadius : 99,
          padding      : "4px 12px",
          fontSize     : ".75rem",
          color        : "var(--text-3)",
        }}
      >
        <span
          style={{
            width        : 6,
            height       : 6,
            borderRadius : "50%",
            background   : "var(--easy)",
            boxShadow    : "0 0 6px var(--easy)",
            display      : "inline-block",
          }}
        />
        Online
      </div>
    </header>
  );
}
