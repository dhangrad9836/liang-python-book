/* Live Python examples.
   Loads Pyodide only when a reader presses Run, so the page stays light. */
(function () {
  "use strict";

  var PYODIDE_VERSION = "0.26.4";
  var BASE = "https://cdn.jsdelivr.net/pyodide/v" + PYODIDE_VERSION + "/full/";
  var pyodide = null;
  var loading = null;

  function loadPyodideEngine() {
    if (pyodide) return Promise.resolve(pyodide);
    if (loading) return loading;

    loading = new Promise(function (resolve, reject) {
      function boot() {
        window
          .loadPyodide({ indexURL: BASE })
          .then(function (py) {
            py.globals.set("__stdin_lines", []);
            py.runPython(
              [
                "import builtins, sys",
                "def __site_input(prompt=''):",
                "    if prompt:",
                "        print(prompt, end='')",
                "    try:",
                "        value = __stdin_lines.pop(0)",
                "    except IndexError:",
                "        raise EOFError('This program needs more input. Add one value per line in the Input box.')",
                "    print(value)",
                "    return value",
                "builtins.input = __site_input"
              ].join("\n")
            );
            pyodide = py;
            resolve(py);
          })
          .catch(reject);
      }

      var existing = document.querySelector('script[data-pyodide="1"]');
      if (existing) {
        existing.addEventListener("load", boot);
        existing.addEventListener("error", function () { reject(new Error("Could not load the Python engine.")); });
        return;
      }

      var script = document.createElement("script");
      script.src = BASE + "pyodide.js";
      script.setAttribute("data-pyodide", "1");
      script.onload = boot;
      script.onerror = function () { reject(new Error("Could not load the Python engine. Check your network connection.")); };
      document.head.appendChild(script);
    });

    return loading;
  }

  function esc(s) {
    return String(s).replace(/[&<>]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c];
    });
  }

  function setupExample(box) {
    var codeEl = box.querySelector("pre code");
    var runBtn = box.querySelector("button.run");
    var resetBtn = box.querySelector("button.reset");
    if (!codeEl || !runBtn) return;

    var source = codeEl.textContent;
    var outWrap = box.querySelector(".output");
    var out = box.querySelector(".output pre");
    var timing = box.querySelector(".timing");
    var stdinWrap = box.querySelector(".stdin");
    var stdinInput = box.querySelector(".stdin textarea, .stdin input");

    // show the input box only when the program reads input
    if (/input\s*\(/.test(source) && stdinWrap) {
      stdinWrap.classList.add("open");
      if (stdinInput && !stdinInput.value) stdinInput.value = stdinInput.getAttribute("data-default") || "";
    }

    function append(text, cls) {
      var span = document.createElement("span");
      if (cls) span.className = cls;
      span.textContent = text;
      out.appendChild(span);
      out.scrollTop = out.scrollHeight;
    }

    runBtn.addEventListener("click", function () {
      if (!outWrap || !out) return;
      runBtn.disabled = true;
      outWrap.classList.add("open");
      out.textContent = "";
      timing.textContent = "";
      append("Starting Python…", "note");

      var started = performance.now();
      var lines = stdinInput && stdinInput.value
        ? stdinInput.value.split("\n").filter(function (l) { return l.length > 0; })
        : [];

      loadPyodideEngine()
        .then(function (py) {
          out.textContent = "";
          py.globals.set("__stdin_lines", lines);
          py.setStdout({ batched: function (s) { append(s + "\n"); } });
          py.setStderr({ batched: function (s) { append(s + "\n", "err"); } });
          return py.runPythonAsync(source);
        })
        .then(function () {
          timing.textContent = Math.round(performance.now() - started) + " ms";
        })
        .catch(function (err) {
          var msg = err && err.message ? err.message : String(err);
          var lines2 = msg.trim().split("\n");
          var last = lines2[lines2.length - 1] || msg;
          append("\n" + last + "\n", "err");
        })
        .finally(function () {
          runBtn.disabled = false;
        });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (out) out.textContent = "";
        if (outWrap) outWrap.classList.remove("open");
        if (timing) timing.textContent = "";
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".example[data-runnable]").forEach(setupExample);

    // warm the engine after the page settles, so the first Run feels quick
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(function () {
        loadPyodideEngine().catch(function () {});
      }, { timeout: 6000 });
    }
  });
})();
