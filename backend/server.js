require("dotenv").config();
const express = require("express");
const cors    = require("cors");
const path    = require("path");

const { problems }     = require("./data/problems");
const { executeCode }  = require("./executor");

const app = express();
app.use(cors());
app.use(express.json({ limit: "512kb" }));

/* ──────────────────────────────────────────────────────
   GET /api/health
────────────────────────────────────────────────────── */
app.get("/api/health", (_req, res) => res.json({ ok: true }));

/* ──────────────────────────────────────────────────────
   GET /api/problems          — list (no test cases)
   GET /api/problems?difficulty=Easy
────────────────────────────────────────────────────── */
app.get("/api/problems", (req, res) => {
  const { difficulty } = req.query;
  let list = problems;
  if (difficulty && difficulty.toLowerCase() !== "all") {
    list = problems.filter(
      (p) => p.difficulty.toLowerCase() === difficulty.toLowerCase()
    );
  }
  res.json(
    list.map(({ testCases, starterCode, ...rest }) => ({
      ...rest,
      totalTests: testCases.length,
    }))
  );
});

/* ──────────────────────────────────────────────────────
   GET /api/problems/:id      — full detail, visible TCs
────────────────────────────────────────────────────── */
app.get("/api/problems/:id", (req, res) => {
  const p = problems.find((x) => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: "Not found" });

  const { testCases, ...rest } = p;
  res.json({
    ...rest,
    testCases: testCases
      .filter((t) => t.visible)
      .map(({ visible, ...tc }) => tc),
    totalTests: testCases.length,
    visibleTests: testCases.filter((t) => t.visible).length,
  });
});

/* ──────────────────────────────────────────────────────
   POST /api/run              — run visible TCs only
   body: { problemId, language, code }
────────────────────────────────────────────────────── */
app.post("/api/run", async (req, res) => {
  const { problemId, language, code } = req.body ?? {};
  if (!problemId || !language || !code)
    return res.status(400).json({ error: "problemId, language and code required" });

  const p = problems.find((x) => x.id === problemId);
  if (!p) return res.status(404).json({ error: "Problem not found" });

  try {
    const results = await judge(code, language, p.testCases.filter((t) => t.visible), true);
    res.json({ results });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

/* ──────────────────────────────────────────────────────
   POST /api/submit           — run ALL TCs
   body: { problemId, language, code }
────────────────────────────────────────────────────── */
app.post("/api/submit", async (req, res) => {
  const { problemId, language, code } = req.body ?? {};
  if (!problemId || !language || !code)
    return res.status(400).json({ error: "problemId, language and code required" });

  const p = problems.find((x) => x.id === problemId);
  if (!p) return res.status(404).json({ error: "Problem not found" });

  try {
    const results = await judge(code, language, p.testCases, false);
    const passed  = results.filter((r) => r.passed).length;
    res.json({ passed, total: p.testCases.length, results });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

/* ──────────────────────────────────────────────────────
   Helper: run code against test cases
────────────────────────────────────────────────────── */
async function judge(code, language, testCases, exposeAll) {
  const results = [];
  for (const tc of testCases) {
    const exec   = await executeCode(code, language, tc.input);
    const actual = (exec.stdout ?? "").trim();
    const expect = (tc.expected ?? "").trim();
    const passed = exec.exitCode === 0 && actual === expect;

    results.push({
      passed,
      output : exec.stdout ?? "",
      error  : exec.stderr  ?? "",
      ms     : exec.ms      ?? 0,
      // show I/O if visible test or run-mode
      ...(exposeAll || tc.visible
        ? { input: tc.input, expected: tc.expected }
        : { input: "Hidden", expected: "Hidden" }),
    });
  }
  return results;
}

/* ──────────────────────────────────────────────────────
   Serve React build in production
────────────────────────────────────────────────────── */
if (process.env.NODE_ENV === "production") {
  const dist = path.join(__dirname, "../frontend/dist");
  app.use(express.static(dist));
  app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () =>
  console.log(`\n✅  Code Arena API  →  http://localhost:${PORT}\n`)
);
