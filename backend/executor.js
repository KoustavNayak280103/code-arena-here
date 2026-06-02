const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const os = require("os");

const EXEC_TIMEOUT_MS = 5000;   // 5 s per test case
const COMPILE_TIMEOUT_MS = 15000; // 15 s for compilation

/* ─── Language definitions ─────────────────────────── */
const LANGUAGES = {
  python: {
    ext: "py",
    run: (file) => ({ cmd: "python3", args: [file] }),
  },
  javascript: {
    ext: "js",
    run: (file) => ({ cmd: "node", args: [file] }),
  },
  cpp: {
    ext: "cpp",
    compile: (src, out) => ({ cmd: "g++", args: ["-O2", "-std=c++17", "-o", out, src] }),
    run: (_src, out) => ({ cmd: out, args: [] }),
  },
  java: {
    ext: "java",
    compile: (src, dir) => ({ cmd: "javac", args: ["-d", dir, src] }),
    run: (_src, dir) => ({ cmd: "java", args: ["-cp", dir, "Solution"] }),
  },
};

/* ─── Spawn helper ─────────────────────────────────── */
function runProcess(cmd, args, stdin, timeoutMs) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    let done = false;
    const proc = spawn(cmd, args);

    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (d) => { stdout += d; });
    proc.stderr.on("data", (d) => { stderr += d; });

    try { proc.stdin.end(stdin || ""); } catch (_) {}

    const timer = setTimeout(() => {
      if (done) return;
      done = true;
      try { proc.kill("SIGKILL"); } catch (_) {}
      resolve({ stdout: "", stderr: "Time Limit Exceeded (5 s)", exitCode: -1, ms: timeoutMs });
    }, timeoutMs);

    proc.on("close", (code) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve({ stdout: stdout.trim(), stderr: stderr.trim(), exitCode: code ?? 0, ms: Date.now() - t0 });
    });

    proc.on("error", (err) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve({ stdout: "", stderr: err.message, exitCode: -1, ms: Date.now() - t0 });
    });
  });
}

/* ─── Cleanup helper ───────────────────────────────── */
function del(...paths) {
  for (const p of paths) {
    try {
      if (!fs.existsSync(p)) continue;
      fs.lstatSync(p).isDirectory()
        ? fs.rmSync(p, { recursive: true, force: true })
        : fs.unlinkSync(p);
    } catch (_) {}
  }
}

/* ─── Main executor ────────────────────────────────── */
async function executeCode(code, language, stdin) {
  const lang = LANGUAGES[language];
  if (!lang) return { stdout: "", stderr: `Unsupported language: ${language}`, exitCode: -1, ms: 0 };

  const id = uuidv4().replace(/-/g, "");
  const tmp = os.tmpdir();

  /* ── Interpreted (Python / JavaScript) ── */
  if (!lang.compile) {
    const src = path.join(tmp, `sol_${id}.${lang.ext}`);
    fs.writeFileSync(src, code, "utf8");
    const { cmd, args } = lang.run(src);
    const result = await runProcess(cmd, args, stdin, EXEC_TIMEOUT_MS);
    del(src);
    return result;
  }

  /* ── C++ ── */
  if (language === "cpp") {
    const src = path.join(tmp, `sol_${id}.cpp`);
    const out = path.join(tmp, `sol_${id}`);
    fs.writeFileSync(src, code, "utf8");

    const cr = await runProcess(
      lang.compile(src, out).cmd,
      lang.compile(src, out).args,
      "",
      COMPILE_TIMEOUT_MS
    );
    if (cr.exitCode !== 0) { del(src, out); return { stdout: "", stderr: `Compile Error:\n${cr.stderr}`, exitCode: 1, ms: 0 }; }

    const result = await runProcess(lang.run(src, out).cmd, lang.run(src, out).args, stdin, EXEC_TIMEOUT_MS);
    del(src, out);
    return result;
  }

  /* ── Java ── */
  if (language === "java") {
    const dir = path.join(tmp, `sol_${id}`);
    fs.mkdirSync(dir, { recursive: true });
    const src = path.join(dir, "Solution.java");
    fs.writeFileSync(src, code, "utf8");

    const cr = await runProcess(
      lang.compile(src, dir).cmd,
      lang.compile(src, dir).args,
      "",
      COMPILE_TIMEOUT_MS
    );
    if (cr.exitCode !== 0) { del(dir); return { stdout: "", stderr: `Compile Error:\n${cr.stderr}`, exitCode: 1, ms: 0 }; }

    const result = await runProcess(lang.run(src, dir).cmd, lang.run(src, dir).args, stdin, EXEC_TIMEOUT_MS);
    del(dir);
    return result;
  }
}

module.exports = { executeCode };
