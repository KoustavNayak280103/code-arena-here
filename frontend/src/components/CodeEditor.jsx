import Editor from "@monaco-editor/react";

const MONACO_LANG = {
  python    : "python",
  javascript: "javascript",
  cpp       : "cpp",
  java      : "java",
};

const EDITOR_OPTIONS = {
  fontSize               : 14,
  fontFamily             : "'JetBrains Mono', monospace",
  fontLigatures          : true,
  lineHeight             : 22,
  minimap                : { enabled: false },
  scrollBeyondLastLine   : false,
  renderLineHighlight    : "line",
  bracketPairColorization: { enabled: true },
  padding                : { top: 16, bottom: 16 },
  smoothScrolling        : true,
  cursorBlinking         : "phase",
  cursorSmoothCaretAnimation: "on",
  formatOnPaste          : true,
  tabSize                : 4,
  insertSpaces           : true,
  wordWrap               : "off",
  renderWhitespace       : "none",
};

const THEME = {
  base  : "vs-dark",
  inherit: true,
  rules : [
    { token: "comment",     foreground: "546e7a", fontStyle: "italic" },
    { token: "keyword",     foreground: "c792ea" },
    { token: "string",      foreground: "c3e88d" },
    { token: "number",      foreground: "f78c6c" },
    { token: "type",        foreground: "ffcb6b" },
    { token: "function",    foreground: "82aaff" },
    { token: "variable",    foreground: "eeffff" },
    { token: "operator",    foreground: "89ddff" },
    { token: "delimiter",   foreground: "89ddff" },
  ],
  colors: {
    "editor.background"               : "#0f0f14",
    "editor.foreground"               : "#eeeef5",
    "editor.lineHighlightBackground"  : "#1a1a22",
    "editor.selectionBackground"      : "#2d4878",
    "editor.inactiveSelectionBackground": "#1f3358",
    "editorLineNumber.foreground"     : "#35354a",
    "editorLineNumber.activeForeground": "#6060a0",
    "editorCursor.foreground"         : "#f0a843",
    "editorIndentGuide.background"    : "#25252f",
    "editorIndentGuide.activeBackground": "#35354a",
    "editor.selectionHighlightBackground": "#2d487840",
    "scrollbarSlider.background"      : "#35354a80",
    "scrollbarSlider.hoverBackground" : "#55557080",
    "editorGutter.background"         : "#0f0f14",
  },
};

export default function CodeEditor({ language, value, onChange }) {
  function handleMount(editor, monaco) {
    monaco.editor.defineTheme("arena-dark", THEME);
    monaco.editor.setTheme("arena-dark");
  }

  return (
    <Editor
      height="100%"
      language={MONACO_LANG[language] ?? "plaintext"}
      value={value}
      onChange={(v) => onChange(v ?? "")}
      onMount={handleMount}
      theme="arena-dark"
      options={EDITOR_OPTIONS}
      loading={
        <div
          style={{
            display   : "flex",
            alignItems: "center",
            justifyContent: "center",
            height    : "100%",
            color     : "var(--text-3)",
            gap       : 10,
            fontFamily: "Outfit, sans-serif",
            fontSize  : ".85rem",
          }}
        >
          <span className="spinner" /> Loading editor…
        </div>
      }
    />
  );
}
