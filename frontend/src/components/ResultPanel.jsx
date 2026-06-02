import { useState } from "react";

function ResultCard({ result, index, initOpen }) {
  const [open, setOpen] = useState(initOpen);
  const cls = result.passed ? "pass" : "fail";
  const icon = result.passed ? "✓" : "✗";

  return (
    <div className={`result-card ${cls}`}>
      <div
        className={`result-card-header ${cls}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{icon}</span>
        <span>Test Case {index + 1}</span>
        <span style={{ marginLeft: "auto", fontSize: ".7rem", opacity: .7, fontFamily: "JetBrains Mono,monospace" }}>
          {result.ms > 0 ? `${result.ms} ms` : ""}
        </span>
        <span style={{ fontSize: ".65rem", opacity: .6 }}>{open ? "▲" : "▼"}</span>
      </div>

      {open && (
        <div className="result-card-body fade-up">
          <div className="result-io">
            {result.input !== "Hidden" && (
              <>
                <span className="result-io-label">Input</span>
                <span className="result-io-value highlight">{result.input}</span>
              </>
            )}
            {result.expected !== "Hidden" && (
              <>
                <span className="result-io-label">Expected</span>
                <span className="result-io-value highlight">{result.expected}</span>
              </>
            )}
            <span className="result-io-label">Got</span>
            <span className={`result-io-value ${result.passed ? "highlight" : "err"}`}>
              {result.output || (result.error ? "(no output)" : "(empty)")}
            </span>
            {result.error && (
              <>
                <span className="result-io-label">Error</span>
                <span className="result-io-value err">{result.error}</span>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function VerdictBanner({ passed, total }) {
  const allPass = passed === total;
  return (
    <div
      style={{
        display      : "flex",
        alignItems   : "center",
        gap          : 14,
        padding      : "14px 20px",
        background   : allPass ? "var(--pass-bg)" : "var(--fail-bg)",
        borderBottom : "1px solid var(--border)",
      }}
    >
      <span
        style={{
          fontSize   : "1.6rem",
          lineHeight : 1,
        }}
      >
        {allPass ? "🎉" : "💡"}
      </span>
      <div>
        <div
          style={{
            fontWeight : 700,
            fontSize   : ".95rem",
            color      : allPass ? "var(--pass)" : "var(--fail)",
          }}
        >
          {allPass ? "Accepted" : "Wrong Answer"}
        </div>
        <div style={{ fontSize: ".8rem", color: "var(--text-2)" }}>
          {passed} / {total} test cases passed
        </div>
      </div>
      {/* Progress bar */}
      <div
        style={{
          flex         : 1,
          height       : 6,
          background   : "var(--bg-elevated)",
          borderRadius : 99,
          overflow     : "hidden",
          marginLeft   : 8,
        }}
      >
        <div
          style={{
            height       : "100%",
            width        : `${(passed / total) * 100}%`,
            background   : allPass ? "var(--pass)" : "var(--fail)",
            borderRadius : 99,
            transition   : "width .4s ease",
          }}
        />
      </div>
    </div>
  );
}

export default function ResultPanel({ results, verdict, isRunMode, isLoading, onClose }) {
  return (
    <div
      className="fade-up"
      style={{
        flex        : "0 0 45%",
        borderTop   : "1px solid var(--border)",
        background  : "var(--bg-panel)",
        display     : "flex",
        flexDirection: "column",
        overflow    : "hidden",
        minHeight   : 0,
      }}
    >
      {/* Panel header */}
      <div
        style={{
          display     : "flex",
          alignItems  : "center",
          gap         : 10,
          padding     : "8px 16px",
          borderBottom: "1px solid var(--border)",
          background  : "var(--bg-surface)",
          flexShrink  : 0,
        }}
      >
        <span style={{ fontSize: ".8rem", fontWeight: 600, color: "var(--text-2)" }}>
          {isRunMode ? "Run Results" : "Submission Results"}
        </span>
        <div style={{ flex: 1 }} />
        <button
          onClick={onClose}
          style={{
            background : "none",
            border     : "none",
            color      : "var(--text-3)",
            cursor     : "pointer",
            fontSize   : "1rem",
            lineHeight : 1,
            padding    : "2px 6px",
          }}
        >
          ×
        </button>
      </div>

      {/* Verdict banner (submit only) */}
      {verdict && !isLoading && (
        <VerdictBanner passed={verdict.passed} total={verdict.total} />
      )}

      {/* Results scroll area */}
      <div style={{ flex: 1, overflow: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
        {isLoading ? (
          <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--text-3)", padding: "20px 0" }}>
            <span className="spinner" />
            <span style={{ fontSize: ".85rem" }}>
              {isRunMode ? "Running test cases…" : "Evaluating all test cases…"}
            </span>
          </div>
        ) : results && results.length > 0 ? (
          <>
            {results.map((r, i) => (
              <ResultCard key={i} result={r} index={i} initOpen={i === 0 || !r.passed} />
            ))}
          </>
        ) : (
          <p style={{ color: "var(--text-3)", fontSize: ".85rem", padding: "12px 0" }}>
            No results yet.
          </p>
        )}
      </div>
    </div>
  );
}
