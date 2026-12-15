/* Shared site behavior: navigation, sidebar, progress, copy buttons, check points. */
(function () {
  "use strict";

  var STORE_KEY = "liangpy.progress.v1";
  var BOOK = window.BOOK || { chapters: [] };
  var pageId = document.body.getAttribute("data-chapter") || "";
  var totalChapters = BOOK.chapters.length;

  /* ---------- progress storage ---------- */

  function readProgress() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function writeProgress(list) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(list));
    } catch (e) {
      /* storage can be blocked; the page still works */
    }
  }

  function isComplete(id) {
    return readProgress().indexOf(id) !== -1;
  }

  function setComplete(id, done) {
    var list = readProgress();
    var at = list.indexOf(id);
    if (done && at === -1) list.push(id);
    if (!done && at !== -1) list.splice(at, 1);
    writeProgress(list);
    paintProgress();
  }

  /* ---------- top navigation ---------- */

  function buildTopNav() {
    var host = document.querySelector("[data-topnav]");
    if (!host) return;
    var idx = BOOK.chapters.findIndex(function (c) { return c.id === pageId; });

    var links = '<a href="index.html"' + (pageId ? "" : ' aria-current="page"') + ">Home</a>";
    if (idx !== -1) {
      var prev = BOOK.chapters[idx - 1];
      var next = BOOK.chapters[idx + 1];
      if (prev) links += '<a class="chap-jump" href="' + prev.file + '" title="' + esc(prev.title) + '">← Ch ' + prev.no + "</a>";
      if (next) links += '<a class="chap-jump" href="' + next.file + '" title="' + esc(next.title) + '">Ch ' + next.no + ' →</a>';
    }
    links += '<a class="contents-link" href="index.html#toc">Contents</a>';
    links += '<span class="nav-progress" data-nav-progress></span>';

    host.innerHTML = links;

    var select = document.querySelector("[data-chapter-select]");
    if (select) {
      select.innerHTML = BOOK.chapters
        .map(function (c) {
          return '<option value="' + c.file + '"' + (c.id === pageId ? " selected" : "") + ">Ch " + c.no + " · " + esc(c.title) + "</option>";
        })
        .join("");
      select.addEventListener("change", function () {
        if (select.value) window.location.href = select.value;
      });
    }
  }

  /* ---------- sidebar from page headings ---------- */

  function buildSidebar() {
    var host = document.querySelector("[data-sidebar-toc]");
    var main = document.querySelector("main");
    if (!host || !main) return;

    var heads = main.querySelectorAll("h2[id], h3[id]");
    if (!heads.length) {
      host.innerHTML = '<p class="sidebar-label">On this page</p><p class="small muted">No sections.</p>';
      return;
    }

    var html = '<p class="sidebar-label">On this page</p><nav aria-label="Chapter sections"><ol>';
    heads.forEach(function (h) {
      var label = h.getAttribute("data-short") || h.textContent.replace(/\s+/g, " ").trim();
      var secnum = h.querySelector(".secnum");
      if (!h.getAttribute("data-short") && secnum) {
        var number = secnum.textContent.trim();
        label = number + " " + label.slice(number.length).trim();
      }
      html +=
        '<li><a href="#' + h.id + '"' + (h.tagName === "H3" ? ' class="sub"' : "") + ">" + esc(label) + "</a></li>";
    });
    html += "</ol></nav>";
    host.innerHTML = html;

    var links = host.querySelectorAll("a");
    var targets = Array.prototype.map.call(heads, function (h) { return h; });

    function highlight(id) {
      links.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + id);
      });
    }

    if ("IntersectionObserver" in window) {
      var visible = new Map();
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            visible.set(en.target.id, en.isIntersecting ? en.intersectionRatio : 0);
          });
          var best = null;
          var bestScore = -1;
          targets.forEach(function (t) {
            var score = visible.get(t.id) || 0;
            if (score > bestScore) { bestScore = score; best = t; }
          });
          if (best && bestScore > 0) highlight(best.id);
        },
        { rootMargin: "-80px 0px -55% 0px", threshold: [0, 0.2, 0.6, 1] }
      );
      targets.forEach(function (t) { io.observe(t); });
    }

    links.forEach(function (a) {
      a.addEventListener("click", function () {
        var sb = document.getElementById("sidebar");
        if (sb) sb.classList.remove("open");
      });
    });
  }

  /* ---------- progress paint ---------- */

  function paintProgress() {
    var done = readProgress().filter(function (id) {
      return BOOK.chapters.some(function (c) { return c.id === id; });
    });
    var count = done.length;
    var pct = totalChapters ? Math.round((count / totalChapters) * 100) : 0;

    document.querySelectorAll("[data-progress-count]").forEach(function (el) {
      el.textContent = count + " of " + totalChapters;
    });
    document.querySelectorAll("[data-progress-bar]").forEach(function (el) {
      el.style.width = pct + "%";
    });
    document.querySelectorAll("[data-progress-pct]").forEach(function (el) {
      el.textContent = pct + "% complete";
    });
    var np = document.querySelector("[data-nav-progress]");
    if (np) np.textContent = pct + "%";

    // home chapter list
    document.querySelectorAll("[data-chapter-row]").forEach(function (row) {
      var id = row.getAttribute("data-chapter-row");
      var doneNow = done.indexOf(id) !== -1;
      row.classList.toggle("done", doneNow);
      var tick = row.querySelector(".tick");
      if (tick) tick.textContent = doneNow ? "✓" : "";
      var label = row.querySelector("[data-state-label]");
      if (label) label.textContent = doneNow ? "Completed" : "Not started";
    });

    // chapter page controls
    if (pageId) {
      var btn = document.querySelector("[data-complete-btn]");
      var status = document.querySelector("[data-complete-status]");
      var complete = done.indexOf(pageId) !== -1;
      if (btn) {
        btn.classList.toggle("done", complete);
        btn.classList.toggle("primary", !complete);
        btn.textContent = complete ? "✓ Chapter complete" : "Mark chapter complete";
        btn.setAttribute("aria-pressed", complete ? "true" : "false");
      }
      if (status) {
        status.textContent = complete
          ? "Nice work. Your progress is saved in this browser."
          : "Finished the walkthrough and the exercises? Mark this chapter.";
      }
    }
  }

  /* ---------- complete button ---------- */

  function wireCompleteButton() {
    var btn = document.querySelector("[data-complete-btn]");
    if (!btn || !pageId) return;
    btn.addEventListener("click", function () {
      setComplete(pageId, !isComplete(pageId));
    });
  }

  /* ---------- copy buttons ---------- */

  function wireCopyButtons() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var box = btn.closest(".example");
        var codeEl = box ? box.querySelector("pre") : null;
        if (!codeEl) return;
        var text = codeEl.innerText;
        var done = function () {
          var old = btn.textContent;
          btn.textContent = "Copied";
          setTimeout(function () { btn.textContent = old; }, 1400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {});
        } else {
          var ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); } catch (e) {}
          document.body.removeChild(ta);
        }
      });
    });
  }

  /* ---------- mobile menu ---------- */

  function wireMenu() {
    var btn = document.querySelector("[data-menu-toggle]");
    var sb = document.getElementById("sidebar");
    if (!btn || !sb) return;
    btn.addEventListener("click", function () {
      var open = sb.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- chapter pager ---------- */

  function buildPager() {
    var host = document.querySelector("[data-pager]");
    if (!host || !pageId) return;
    var idx = BOOK.chapters.findIndex(function (c) { return c.id === pageId; });
    if (idx === -1) return;
    var prev = BOOK.chapters[idx - 1];
    var next = BOOK.chapters[idx + 1];
    var html = "";
    if (prev) {
      html += '<a class="prev" href="' + prev.file + '"><span class="dir">← Previous</span><strong>Chapter ' +
        prev.no + ": " + esc(prev.title) + "</strong></a>";
    } else {
      html += '<a class="prev" href="index.html"><span class="dir">← Back to</span><strong>Table of contents</strong></a>';
    }
    if (next) {
      html += '<a class="next" href="' + next.file + '"><span class="dir">Next →</span><strong>Chapter ' +
        next.no + ": " + esc(next.title) + "</strong></a>";
    } else {
      html += '<a class="next" href="index.html#toc"><span class="dir">Next →</span><strong>Review the contents</strong></a>';
    }
    host.innerHTML = html;
  }

  /* ---------- chapter list on the home page ---------- */

  function buildChapterList() {
    var host = document.querySelector("[data-chapter-list]");
    if (!host) return;
    host.innerHTML = BOOK.chapters
      .map(function (c) {
        return (
          '<a class="chapter-item" data-chapter-row="' + c.id + '" href="' + c.file + '">' +
          '<span class="no">Chapter<b>' + c.no + "</b>" + c.minutes + " min</span>" +
          "<span><h3>" + esc(c.title) + "</h3><p>" + esc(c.blurb) + "</p>" +
          '<span class="topics">' + c.topics.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</span></span>" +
          '<span class="state"><span class="tick"></span><span data-state-label>Not started</span></span>' +
          "</a>"
        );
      })
      .join("");
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ---------- boot ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    buildTopNav();
    buildSidebar();
    buildChapterList();
    buildPager();
    wireCompleteButton();
    wireCopyButtons();
    wireMenu();
    paintProgress();
  });
})();
