import { useState } from "react";
import { friendlyError } from "../utils.js";

// نسخه‌ی اصلی prompt() مرورگر را قبل از بارگذاری Pyodide نگه می‌داریم.
const nativePrompt = window.prompt.bind(window);

const LOCAL_URL = import.meta.env.BASE_URL + "pyodide/";
const CDN_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
let pyodidePromise = null;
let pyodideReady = false;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("load failed"));
    document.head.appendChild(script);
  });
}

async function loadPyodideFrom(baseUrl) {
  await loadScript(`${baseUrl}pyodide.js`);
  if (typeof window.loadPyodide !== "function") {
    throw new Error("pyodide.js not found");
  }
  return window.loadPyodide({ indexURL: baseUrl });
}

function loadPython() {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      let py;
      try {
        py = await loadPyodideFrom(LOCAL_URL);
      } catch {
        py = await loadPyodideFrom(CDN_URL);
      }
      window.prompt = nativePrompt;
      pyodideReady = true;
      return py;
    })();
    pyodidePromise.catch(() => {
      pyodidePromise = null;
    });
  }
  return pyodidePromise;
}

const INPUT_SHIM = `
import builtins

def _browser_input(prompt=""):
    value = __browser_prompt(str(prompt))
    return "" if value is None else str(value)

builtins.input = _browser_input
`;

const LABELS = {
  fa: {
    run: "▶ اجرا کن",
    running: "در حال اجرا…",
    reset: "کد اصلی",
    copy: "کپی کد",
    copied: "کپی شد",
    editHint: "می‌تونی کد رو عوض کنی و دوباره اجرا کنی!",
    local: "این درس را در IDLE یا VS Code اجرا کن. کد بالا را کپی کن و در فایلی با پسوند .py بگذار.",
    loadError: "ابزار اجرای پایتون بارگذاری نشد. پوشه‌ی public/pyodide را بررسی کن یا اینترنت را چک کن.",
    loadingEngine: "در حال آماده‌سازی پایتون… (بار اول کمی طول می‌کشد)",
    jsError: "یک خطا در کد پیدا شد. متن قرمز بالا را بخوان و خطی را که نوشته شده ببین.",
    friendlyLabel: "💡 یعنی:",
  },
  en: {
    run: "▶ Run it",
    running: "Running…",
    reset: "Original code",
    copy: "Copy code",
    copied: "Copied!",
    editHint: "You can change the code and run it again!",
    local: "Run this lesson in IDLE or VS Code. Copy the code above into a file ending in .py.",
    loadError: "The Python runner didn't load. Check the public/pyodide folder or your internet connection.",
    loadingEngine: "Getting Python ready… (the first time takes a little longer)",
    jsError: "There's an error in the code. Read the red text above and check the line it mentions.",
    friendlyLabel: "💡 This means:",
  },
};

export default function CodeRunner({ code, runner, lang, source: controlledSource, onSourceChange }) {
  const L = LABELS[lang];
  const mode = runner?.mode ?? "local";
  const [internal, setInternal] = useState(code);
  const controlled = controlledSource !== undefined;
  const source = controlled ? controlledSource : internal;
  const setSource = (value) => (controlled ? onSourceChange(value) : setInternal(value));
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [friendly, setFriendly] = useState(null);
  const [runId, setRunId] = useState(0);
  const [copied, setCopied] = useState(false);

  async function runPython() {
    setLoading(true);
    setOutput("");
    setFriendly(null);
    const write = (s) => setOutput((o) => o + s + "\n");

    if (!pyodideReady) setStatus(L.loadingEngine);
    let py;
    try {
      py = await loadPython();
    } catch {
      write(L.loadError);
      setStatus("");
      setLoading(false);
      return;
    }
    setStatus("");

    py.globals.set("__browser_prompt", (msg) => nativePrompt(msg));
    py.setStdout({ batched: write });
    py.setStderr({ batched: write });
    try {
      await py.runPythonAsync(INPUT_SHIM);
      await py.runPythonAsync(source);
    } catch (err) {
      const text = String(err.message ?? err);
      write(text);
      setFriendly(friendlyError(text, lang));
    }
    setLoading(false);
  }

  function run() {
    if (mode === "python") runPython();
    if (mode === "js") {
      setFriendly(null);
      setRunId((n) => n + 1);
    }
  }

  function reset() {
    setSource(code);
    setOutput("");
    setFriendly(null);
    setRunId(0);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(source);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  const jsDoc = `<!doctype html><html><head><meta charset="utf-8"></head>
<body style="font-family:sans-serif;margin:12px">${runner?.preview?.[lang] ?? ""}
<script>
window.onerror = function (m) {
  document.body.insertAdjacentHTML("beforeend", '<p style="color:#b91c1c">' + m + "</p><p>" + ${JSON.stringify(L.jsError)} + "</p>");
};
${source.replace(/<\/script/gi, "<\\/script")}
</script></body></html>`;

  return (
    <div className="runner">
      <div className="code-wrap">
        <div className="code-head">
          <span>{L.editHint}</span>
          <button className="small" onClick={copy}>
            {copied ? L.copied : L.copy}
          </button>
        </div>
        {mode === "local" ? (
          <pre dir="ltr"><code>{code}</code></pre>
        ) : (
          <textarea
            dir="ltr"
            className="code-edit"
            aria-label={L.editHint}
            value={source}
            spellCheck={false}
            rows={Math.min(14, source.split("\n").length + 1)}
            onChange={(e) => setSource(e.target.value)}
          />
        )}
      </div>

      {mode === "local" ? (
        <p className="runner-note">{runner?.note?.[lang] ?? L.local}</p>
      ) : (
        <div className="runner-actions">
          <button className="next-btn run-btn" onClick={run} disabled={loading}>
            {loading ? L.running : L.run}
          </button>
          <button className="small" onClick={reset}>
            {L.reset}
          </button>
        </div>
      )}

      {status && <p className="runner-status">{status}</p>}
      {friendly && <p className="friendly-error">{L.friendlyLabel} {friendly}</p>}

      {mode === "python" && output && (
        <pre dir="ltr" className="run-output" aria-live="polite"><code>{output}</code></pre>
      )}

      {mode === "js" && runId > 0 && (
        <iframe
          key={runId}
          title="preview"
          className="run-frame"
          sandbox="allow-scripts allow-modals"
          srcDoc={jsDoc}
        />
      )}
    </div>
  );
}
