// Tanmay Kadam portfolio: mobile menu and the repo-fixer pipeline animation.
(function () {
  "use strict";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      links.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".site-nav")) setOpen(false);
    });
  }

  // Step-by-step light-up for [data-sequence] containers. Runs only while
  // visible; shows every step lit when the reader prefers reduced motion.
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var STEP_MS = 650;

  document.querySelectorAll("[data-sequence]").forEach(function (seq) {
    var steps = seq.querySelectorAll("[data-step]");
    var total = steps.length + 2; // two beats with everything lit before restarting
    var step = 0;
    var timer = null;
    var visible = false;

    function paint() {
      steps.forEach(function (el, i) { el.classList.toggle("is-lit", i < step); });
    }
    function tick() {
      step = step >= total ? 0 : step + 1;
      paint();
    }
    function sync() {
      var run = visible && !reduce.matches && !document.hidden;
      seq.classList.toggle("is-static", reduce.matches);
      if (run && !timer) timer = setInterval(tick, STEP_MS);
      if (!run && timer) { clearInterval(timer); timer = null; }
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries.some(function (en) { return en.isIntersecting; });
        sync();
      }).observe(seq);
    } else {
      visible = true;
    }
    document.addEventListener("visibilitychange", sync);
    if (reduce.addEventListener) reduce.addEventListener("change", sync);
    sync();
  });
})();
