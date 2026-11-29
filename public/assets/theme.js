/* Parnote theme toggle. Respects prefers-color-scheme; stores an explicit choice in localStorage. */
(function () {
  "use strict";
  var KEY = "parnote-theme";
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function stored() {
    try { var v = localStorage.getItem(KEY); return v === "light" || v === "dark" ? v : null; }
    catch (e) { return null; }
  }
  function effective() {
    return stored() || (media && media.matches ? "dark" : "light");
  }

  /* Apply a stored choice before first paint to avoid a flash. */
  var initial = stored();
  if (initial) root.setAttribute("data-theme", initial);

  function sync(button) {
    var dark = effective() === "dark";
    button.setAttribute("aria-pressed", dark ? "true" : "false");
    button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    var meta = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < meta.length; i++) {
      meta[i].setAttribute("content", dark ? "#121513" : "#F6F3EC");
      meta[i].removeAttribute("media");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".theme-toggle");
    if (!button) return;
    button.hidden = false;
    sync(button);
    button.addEventListener("click", function () {
      var next = effective() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(KEY, next); } catch (e) { /* storage unavailable */ }
      sync(button);
    });
    if (media && media.addEventListener) {
      media.addEventListener("change", function () { if (!stored()) sync(button); });
    }
  });
})();
