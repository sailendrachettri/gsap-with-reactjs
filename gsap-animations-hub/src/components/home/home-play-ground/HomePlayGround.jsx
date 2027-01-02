import { useEffect, useRef, useState } from "react";
import Editor from "@monaco-editor/react";

import LargeHeading from "../../../reusable/LargeHeading";
import { sectionLayoutFixed } from "../../constants";

const initialCode = `import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function App() {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap.to(".box", {
        x: 100,
        rotation: 360,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    },
    { scope: container }
  );

  return (
  <div
  ref={container}
  className="flex items-center justify-center min-h-[400px] w-full"
>
  <div className="box" />
</div>
  );
}
`;

// Builds a fresh HTML page for every run, with the user's code inside it.
const buildPreview = (code) => {
  // Escape "<" so that "</script>" in the user's code can't break the page
  const safeCode = JSON.stringify(code).replace(/</g, "\\u003c");

  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        font-family: sans-serif;
      }
      .box {
        width: 80px;
        height: 80px;
        margin: 0 auto;
        border-radius: 12px;
        background: #8555C9;
      }
    </style>

    <script>
      function send(type, message) {
        window.parent.postMessage({ type: type, message: message }, "*");
      }
      window.addEventListener("error", function (e) {
        send("PREVIEW_ERROR", e.message || "Could not load a script. Check your connection.");
      }, true);
      window.addEventListener("unhandledrejection", function (e) {
        send("PREVIEW_ERROR", String(e.reason));
      });
    </script>

    <script type="importmap">
      {
        "imports": {
          "react": "https://esm.sh/react@18.3.1",
          "react/jsx-runtime": "https://esm.sh/react@18.3.1/jsx-runtime?external=react",
          "react-dom/client": "https://esm.sh/react-dom@18.3.1/client?external=react",
          "gsap": "https://esm.sh/gsap@3.13.0",
          "@gsap/react": "https://esm.sh/@gsap/react@2.1.2?external=react,gsap"
        }
      }
    </script>
    <script src="https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.4/babel.min.js"></script>
  </head>

  <body>
    <div id="root"></div>

    <script type="module">
      import * as React from "react";
      import * as jsxRuntime from "react/jsx-runtime";
      import * as ReactDOM from "react-dom/client";
      import * as gsap from "gsap";
      import * as gsapReact from "@gsap/react";

      const modules = {
        "react": React,
        "react/jsx-runtime": jsxRuntime,
        "react-dom/client": ReactDOM,
        "gsap": gsap,
        "@gsap/react": gsapReact,
      };

      const require = (name) => {
        if (!modules[name]) {
          throw new Error('"' + name + '" is not available in this playground');
        }
        return { __esModule: true, ...modules[name] };
      };

      try {
        const compiled = Babel.transform(${safeCode}, {
          filename: "App.jsx",
          presets: [["react", { runtime: "automatic" }]],
          plugins: ["transform-modules-commonjs"],
        }).code;

        const module = { exports: {} };
        new Function("require", "module", "exports", compiled)(
          require, module, module.exports
        );

        const App = module.exports.default;
        if (!App) {
          throw new Error("Add 'export default' to your component");
        }

        ReactDOM.createRoot(document.getElementById("root"))
          .render(React.createElement(App));

        send("PREVIEW_READY");
      } catch (error) {
        send("PREVIEW_ERROR", error.message);
      }
    </script>
  </body>
</html>`;
};

const HomePlayGround = () => {
  const iframeRef = useRef(null);
  const editorRef = useRef(null);

  const [code, setCode] = useState(initialCode);
  const [preview, setPreview] = useState({ id: 0, code: initialCode });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // A new id remounts the iframe, so every run starts from a clean state
  const runCode = (value) => {
    setError("");
    setLoading(true);
    setPreview((prev) => ({ id: prev.id + 1, code: value }));
  };

  const handleRun = () => runCode(editorRef.current?.getValue() ?? code);

  const handleReset = () => {
    setCode(initialCode);
    runCode(initialCode);
  };

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.source !== iframeRef.current?.contentWindow) return;

      if (event.data?.type === "PREVIEW_READY") setLoading(false);

      if (event.data?.type === "PREVIEW_ERROR") {
        setLoading(false);
        setError(event.data.message);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const handleBeforeMount = (monaco) => {
    const js = monaco.languages.typescript.javascriptDefaults;

    js.setCompilerOptions({
      jsx: monaco.languages.typescript.JsxEmit.React,
      allowNonTsExtensions: true,
    });
    // Hide "cannot find module" warnings but keep syntax errors
    js.setDiagnosticsOptions({ noSemanticValidation: true });
  };

  const handleMount = (editor, monaco) => {
    editorRef.current = editor;

    // Ctrl + Enter (Cmd + Enter on Mac) also runs the code
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () =>
      runCode(editor.getValue()),
    );
  };

  return (
    <section className={`w-full ${sectionLayoutFixed}`}>
      <LargeHeading
        heading="Interactive Code Playground"
        subHeading="Explore, experiment, and experience animations in action."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-10">
        {/* CODE EDITOR */}
        <div className="min-w-0 overflow-hidden rounded-xl bg-[#1e1e1e]">
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <span className="text-white font-semibold">App.jsx</span>

            <div className="flex flex-row gap-x-5 flex-nowrap">
              <button
                type="button"
                onClick={handleReset}
                className="text-sm text-primary cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={handleRun}
                disabled={loading}
                className={`${loading ? "cursor-not-allowed bg-faded/50 text-faded" : "bg-primary text-white cursor-pointer"} px-5 py-2 rounded-md font-semibold min-w-16`}
              >
                {loading ? "Running..." : "Run Animation"}
              </button>
            </div>
          </div>

          <Editor
            height="400px"
            path="App.jsx"
            language="javascript"
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value ?? "")}
            beforeMount={handleBeforeMount}
            onMount={handleMount}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              tabSize: 2,
              wordWrap: "on",
              automaticLayout: true,
              scrollBeyondLastLine: false,
            }}
          />
        </div>

        {/* PREVIEW */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-white/10">
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <span className="text-white font-semibold">Live Preview</span>
          </div>

          <div className="relative bg-slate-100 min-h-full">
            <div className="relative bg-slate-100 h-[400px]">
              <iframe
                key={preview.id}
                ref={iframeRef}
                title="React Preview"
                sandbox="allow-scripts"
                srcDoc={buildPreview(preview.code)}
                className="w-full h-full border-0"
              />
            </div>

            {loading && (
              <div
                role="status"
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white"
              >
                <div className="w-10 h-10 rounded-full border-4 border-gray-200 border-t-primary animate-spin" />
                <span className="text-sm text-gray-600">
                  Loading preview...
                </span>
              </div>
            )}
          </div>

          {error && (
            <pre className="p-3 max-h-40 overflow-auto whitespace-pre-wrap text-sm text-red-400">
              {error}
            </pre>
          )}
        </div>
      </div>
    </section>
  );
};

export default HomePlayGround;
