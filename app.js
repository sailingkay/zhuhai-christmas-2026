(function () {
  "use strict";

  document.documentElement.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------- SPA view router (top menu + URL hash) ---------------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main > section[id]"));
  var byId = {};
  var defaultTitle = document.title;
  sections.forEach(function (sec) {
    byId[sec.id] = sec;
  });
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".trip-nav a"));

  function scrollToTop() {
    var root = document.documentElement;
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;
  }

  function showView(id, opts) {
    opts = opts || {};
    var target = byId[id];
    if (!target) return false;

    sections.forEach(function (sec) {
      var active = sec.id === id;
      sec.classList.toggle("is-active", active);
      sec.setAttribute("aria-hidden", active ? "false" : "true");
    });
    document.body.setAttribute("data-view", id);

    navLinks.forEach(function (a) {
      var active = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", active);
      if (active) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });

    var heading = target.querySelector("h2");
    document.title = id === "overview"
      ? defaultTitle
      : (heading ? heading.textContent.trim() : id) + "｜珠海聖誕 4 天 3 夜 2026";

    if (window.TripMap) {
      if (id === "map") window.TripMap.ensure();
      else window.TripMap.invalidate();
    }
    if (opts.scroll !== false) scrollToTop();
    if (opts.focus) {
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      } else {
        target.focus({ preventScroll: true });
      }
    }
    return true;
  }

  navLinks.forEach(function (a) {
    a.addEventListener("click", function (ev) {
      var id = (a.getAttribute("href") || "").replace(/^#/, "");
      if (!byId[id]) return;
      ev.preventDefault();
      if (window.location.hash !== "#" + id) {
        window.history.pushState(null, "", "#" + id);
      }
      showView(id, { scroll: true, focus: true });
      try {
        a.scrollIntoView({
          block: "nearest",
          inline: "center",
          behavior: reduceMotion.matches ? "auto" : "smooth"
        });
      } catch (e) { /* older browsers: ignore */ }
    });
  });

  window.addEventListener("hashchange", function () {
    var id = window.location.hash.replace(/^#/, "");
    if (byId[id]) showView(id, { scroll: true, focus: true });
  });
  window.addEventListener("popstate", function () {
    var id = window.location.hash.replace(/^#/, "");
    if (byId[id]) showView(id, { scroll: true, focus: false });
  });

  Array.prototype.slice.call(document.querySelectorAll('a[href="#top"]')).forEach(function (a) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      scrollToTop();
    });
  });

  var initialId = window.location.hash.replace(/^#/, "");
  if (!byId[initialId]) initialId = "overview";
  showView(initialId, { scroll: !!byId[window.location.hash.replace(/^#/, "")], focus: false });

  /* ---------------- Gallery filters: travel gallery + food gallery, scoped ---------------- */
  function bindFilter(buttonAttr, scopeSelector) {
    var btns = Array.prototype.slice.call(document.querySelectorAll("[" + buttonAttr + "]"));
    var scope = document.querySelector(scopeSelector);
    if (!btns.length || !scope) return;
    var tiles = Array.prototype.slice.call(scope.querySelectorAll(".gallery-tile"));
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute(buttonAttr);
        btns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        tiles.forEach(function (tile) {
          var show = filter === "all" || tile.getAttribute("data-kind") === filter;
          tile.hidden = !show;
        });
      });
    });
  }
  bindFilter("data-gallery-filter", "#gallery");
  bindFilter("data-food-filter", "#food");

  /* ---------------- Departure checklist (localStorage, device only) ---------------- */
  var STORAGE_KEY = "zhuhai-xmas-2026-checklist";
  var checks = Array.prototype.slice.call(document.querySelectorAll(".check-item input[type=checkbox]"));
  if (!checks.length) return;

  var progress = document.getElementById("checkProgress");
  var resetBtn = document.getElementById("resetChecks");
  var printBtn = document.getElementById("printBtn");

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* Storage can be unavailable (private mode / blocked); checkboxes still work for this visit. */
    }
  }

  function updateProgress() {
    var done = checks.filter(function (c) { return c.checked; }).length;
    if (progress) progress.textContent = "已剔 " + done + " / " + checks.length + " 項";
  }

  var state = loadState();
  checks.forEach(function (c) {
    var key = c.getAttribute("data-key");
    if (key && Object.prototype.hasOwnProperty.call(state, key)) {
      c.checked = !!state[key];
    }
    c.addEventListener("change", function () {
      var s = loadState();
      s[key] = c.checked;
      saveState(s);
      updateProgress();
    });
  });
  updateProgress();

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      checks.forEach(function (c) { c.checked = false; });
      saveState({});
      updateProgress();
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }
})();
