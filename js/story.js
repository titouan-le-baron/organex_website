/* Sticky phone story: swaps the phone screen as each step reaches the middle of the viewport */
(function () {
  "use strict";
  var steps = document.querySelectorAll("[data-step]");
  var shots = document.querySelectorAll("[data-shot]");
  var dots = document.querySelectorAll("[data-dot]");
  var stage = document.querySelector(".story__stage");
  if (!steps.length || !("IntersectionObserver" in window)) {
    steps.forEach(function (s) { s.classList.add("is-active"); });
    return;
  }
  function activate(i) {
    steps.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
    shots.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
    dots.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
    if (stage) stage.style.setProperty("--stage", steps[i].getAttribute("data-color") || "#5b4bff");
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) activate(Array.prototype.indexOf.call(steps, e.target));
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach(function (s) { io.observe(s); });
  activate(0);
})();
