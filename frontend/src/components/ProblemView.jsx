import { useState, useEffect } from "react";
import CodeEditor  from "./CodeEditor.jsx";
import ResultPanel from "./ResultPanel.jsx";

const LANGUAGES = [
  { id: "python",     label: "Python 3"   },
  { id: "javascript", label: "JavaScript" },
  { id: "cpp",        label: "C++ 17"     },
  { id: "java",       label: "Java"       },
];

/* ── Markdown-lite renderer ─────────────────────────────────────── */
function renderDesc(text) {
  if (!text) return null;
  return text.split("\n").map((line, i) => {
    // Bold + code inline
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    const rendered = parts.map((p, j) => {
      if (p.startsWith("**") && p.endsWith("**"))
        return <strong key={j}>{p.slice(2, -2)}</strong>;
      if (p.startsWith("`") && p.endsWith("`"))
        return <code key={j}>{p.slice(1, -1)}</code>;
      return p;
    });
    return <p key={i} style={{ marginBottom: line ? 8 : 0 }}>{rendered}</p>;
  });
}

/* ── Section heading ─────────────────────────────────────────────── */
function SectionHead({ children }) {
  return (
    <h3
      style={{
        fontSize     : ".7rem",
        fontWeight   : 700,
        color        : "var(--text-3)",
        textTransform: "uppercase",
        letterSpacing: ".08em",
        marginBottom : 10,
        display      : "flex",
        alignItems   : "center",
        gap          : 8,
      }}
    >
      {children}
      <span style={{ flex: 1, height: 1, background: "var(--border)" }} />
    </h3>
  );
}

export default function ProblemView({ problemId, onBack }) {
  const [problem,  setProblem]  = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [lang,     setLang]     = useState("python");
  const [code,     setCode]     = useState("");
  const [results,  setResults]  = useState(null);
  const [verdict,  setVerdict]  = useState(null); // { passed, total }
  const [running,  setRunning]  = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [panelOpen,  setPanelOpen]  = useState(false);

  /* Load problem */
  useEffect(() => {
    setLoading(true);
    fetch(`/api/problems/${problemId}`)
      .then((r) => r.json())
      .then((data) => {
        setProblem(data);
        setCode(data.starterCode?.[lang] ?? "");
        setLoading(false);
      });
  }, [problemId]);

  /* When language changes, swap starter code */
  const handleLangChange = (newLang) => {
    setLang(newLang);
    if (problem) setCode(problem.starterCode?.[newLang] ?? "");
    setResults(null);
    setVerdict(null);
  };

  /* Run visible test cases */
  const handleRun = async () => {
    setRunning(true);
    setResults(null);
    setVerdict(null);
    setPanelOpen(true);
    try {
      const res = await fetch("/api/run", {
        method : "POST",
        headers: { "Content-Type": "application/json" },
        body   : JSON.stringify({ problemId, language: lang, code }),
      });
      const data = await res.json();
      setResults(data.results ?? []);
    } finally {
      setRunning(false);
    }
  };

  /* Submit all test cases */
  const handleSubmit = async () => {
    setSubmitting(true);
    setResults(null);
    setVerdict(null);
    setPanelOpen(true);
    try {
      const res = await fetch("/api/submit", {
        method : "POST",
        headers: { "Content-Type": "application/json" },
        body   : JSON.stringify({ problemId, language: lang, code }),
      });
      const data = await res.json();
      setResults(data.results ?? []);
      setVerdict({ passed: data.passed, total: data.total });
    } finally {
      setSubmitting(false);
    }
  };

  const isBusy = running || submitting;

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, gap: 12, color: "var(--text-3)" }}>
        <span className="spinner" /> Loading…
      </div>
    );
  }

  if (!problem) {
    return <div style={{ padding: 40, color: "var(--fail)" }}>Problem not found.</div>;
  }

  const diffColors = {
    Easy  : "var(--easy)",
    Medium: "var(--med)",
    Hard  : "var(--hard)",
  };

  return (
    <div
      style={{
        flex    : 1,
        display : "grid",
        gridTemplateColumns: "400px 1fr",
        overflow: "hidden",
        minHeight: 0,
      }}
    >
      {/* ═══ LEFT — Description ═══ */}
      <aside
        style={{
          borderRight : "1px solid var(--border)",
          overflow    : "auto",
          display     : "flex",
          flexDirection: "column",
        }}
      >
        {/* Back */}
        <div
          style={{
            padding     : "10px 20px",
            borderBottom: "1px solid var(--border)",
            display     : "flex",
            alignItems  : "center",
            gap         : 10,
          }}
        >
          <button
            className="btn btn-ghost"
            onClick={onBack}
            style={{ padding: "5px 12px", fontSize: ".8rem" }}
          >
            ← Back
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: "24px 24px 40px", display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Title + difficulty */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <h1 style={{ fontSize: "1.25rem", fontWeight: 700, lineHeight: 1.3 }}>
              {problem.title}
            </h1>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <span
                style={{
                  background   : problem.difficulty === "Easy" ? "var(--easy-bg)" : problem.difficulty === "Medium" ? "var(--med-bg)" : "var(--hard-bg)",
                  color        : diffColors[problem.difficulty],
                  fontSize     : ".72rem",
                  fontWeight   : 700,
                  padding      : "3px 12px",
                  borderRadius : 99,
                  textTransform: "uppercase",
                  letterSpacing: ".04em",
                }}
              >
                {problem.difficulty}
              </span>
              {problem.tags.map((t) => (
                <span key={t} className="tag tag-topic">{t}</span>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <SectionHead>Description</SectionHead>
            <div className="prose">{renderDesc(problem.description)}</div>
          </div>

          {/* Input / Output format */}
          <div>
            <SectionHead>Input Format</SectionHead>
            <p className="prose" style={{ fontFamily: "JetBrains Mono,monospace", fontSize: ".82rem", color: "var(--text-2)", whiteSpace: "pre-wrap" }}>
              {problem.inputFormat}
            </p>
          </div>
          <div>
            <SectionHead>Output Format</SectionHead>
            <p className="prose" style={{ fontFamily: "JetBrains Mono,monospace", fontSize: ".82rem", color: "var(--text-2)" }}>
              {problem.outputFormat}
            </p>
          </div>

          {/* Constraints */}
          {problem.constraints?.length > 0 && (
            <div>
              <SectionHead>Constraints</SectionHead>
              <ul className="constraint-list">
                {problem.constraints.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          )}

          {/* Examples */}
          {problem.examples?.length > 0 && (
            <div>
              <SectionHead>Examples</SectionHead>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {problem.examples.map((ex, i) => (
                  <div key={i} className="example-block">
                    <div className="example-header">Example {i + 1}</div>
                    <div className="example-body">
                      <div className="example-col">
                        <div className="example-label">Input</div>
                        <div className="example-value">{ex.input}</div>
                      </div>
                      <div className="example-col">
                        <div className="example-label">Output</div>
                        <div className="example-value">{ex.output}</div>
                      </div>
                    </div>
                    {ex.explanation && (
                      <div style={{ padding: "8px 14px", borderTop: "1px solid var(--border)", fontSize: ".78rem", color: "var(--text-3)" }}>
                        💡 {ex.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Visible test cases */}
          {problem.testCases?.length > 0 && (
            <div>
              <SectionHead>Sample Test Cases ({problem.visibleTests} of {problem.totalTests} shown)</SectionHead>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {problem.testCases.map((tc, i) => (
                  <div key={i} className="example-block">
                    <div className="example-header">Test Case {i + 1}</div>
                    <div className="example-body">
                      <div className="example-col">
                        <div className="example-label">Input</div>
                        <div className="example-value">{tc.input}</div>
                      </div>
                      <div className="example-col">
                        <div className="example-label">Expected</div>
                        <div className="example-value">{tc.expected}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* ═══ RIGHT — Editor + Results ═══ */}
      <div
        style={{
          display       : "flex",
          flexDirection : "column",
          overflow      : "hidden",
          minHeight     : 0,
        }}
      >
        {/* Toolbar */}
        <div
          style={{
            display     : "flex",
            alignItems  : "center",
            gap         : 10,
            padding     : "10px 16px",
            borderBottom: "1px solid var(--border)",
            background  : "var(--bg-surface)",
            flexShrink  : 0,
          }}
        >
          {/* Language selector */}
          <select value={lang} onChange={(e) => handleLangChange(e.target.value)}>
            {LANGUAGES.map((l) => (
              <option key={l.id} value={l.id}>{l.label}</option>
            ))}
          </select>

          <div style={{ flex: 1 }} />

          {/* Run */}
          <button
            className="btn btn-ghost"
            onClick={handleRun}
            disabled={isBusy}
          >
            {running ? <><span className="spinner" /> Running…</> : "▶  Run"}
          </button>

          {/* Submit */}
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={isBusy}
          >
            {submitting ? <><span className="spinner" /> Submitting…</> : "Submit"}
          </button>
        </div>

        {/* Monaco Editor */}
        <div style={{ flex: panelOpen ? "1 1 55%" : "1 1 100%", minHeight: 0, transition: "flex .2s" }}>
          <CodeEditor
            language={lang}
            value={code}
            onChange={setCode}
          />
        </div>

        {/* Result panel — slides up */}
        {panelOpen && (
          <ResultPanel
            results={results}
            verdict={verdict}
            isRunMode={!verdict}
            isLoading={isBusy}
            onClose={() => { setPanelOpen(false); setResults(null); setVerdict(null); }}
          />
        )}
      </div>
    </div>
  );
}
