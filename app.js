(function () {
  "use strict";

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
