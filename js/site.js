/* AppShape Lab — shared interactions (no dependencies) */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Nav background once the page is scrolled */
  var nav = document.querySelector(".nav");
  function onScrollNav() {
    if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  /* Reveal on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Pointer spotlight: sets --mx / --my (in px) on [data-spot] */
  if (finePointer) {
    document.querySelectorAll("[data-spot]").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left) + "px");
        el.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* 3D tilt on [data-tilt] */
  if (finePointer && !reduce) {
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      var max = parseFloat(el.getAttribute("data-tilt")) || 6;
      var raf = 0;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          el.style.transform = "perspective(1200px) rotateX(" + (-py * max).toFixed(2) + "deg) rotateY(" + (px * max).toFixed(2) + "deg)";
        });
      });
      el.addEventListener("pointerleave", function () {
        cancelAnimationFrame(raf);
        el.style.transform = "";
      });
    });
  }

  /* Mouse parallax: [data-depth] children of [data-parallax] */
  if (finePointer && !reduce) {
    document.querySelectorAll("[data-parallax]").forEach(function (scene) {
      var layers = scene.querySelectorAll("[data-depth]");
      var tx = 0, ty = 0, cx = 0, cy = 0, running = false;
      function loop() {
        cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
        layers.forEach(function (l) {
          var d = parseFloat(l.getAttribute("data-depth"));
          l.style.translate = (cx * d).toFixed(1) + "px " + (cy * d).toFixed(1) + "px";
        });
        if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) requestAnimationFrame(loop);
        else running = false;
      }
      window.addEventListener("pointermove", function (e) {
        tx = (e.clientX / window.innerWidth - 0.5) * 40;
        ty = (e.clientY / window.innerHeight - 0.5) * 40;
        if (!running) { running = true; requestAnimationFrame(loop); }
      }, { passive: true });
    });
  }

  /* Word-by-word highlight driven by scroll: [data-words] */
  var wordBlocks = document.querySelectorAll("[data-words]");
  if (wordBlocks.length) {
    wordBlocks.forEach(function (block) {
      var html = [];
      block.childNodes.forEach(function (n) {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            html.push(/^\s+$/.test(w) ? w : '<span class="w">' + w + "</span>");
          });
        } else if (n.nodeType === 1) {
          var inner = n.textContent.split(/(\s+)/).map(function (w) {
            return /^\s+$/.test(w) || !w ? w : '<span class="w">' + w + "</span>";
          }).join("");
          html.push("<" + n.tagName.toLowerCase() + ' class="' + (n.className || "") + '">' + inner + "</" + n.tagName.toLowerCase() + ">");
        }
      });
      block.innerHTML = html.join("");
    });
    var update = function () {
      wordBlocks.forEach(function (block) {
        var words = block.querySelectorAll(".w");
        var r = block.getBoundingClientRect();
        var vh = window.innerHeight;
        var p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        var lit = Math.round(p * words.length);
        words.forEach(function (w, i) { w.classList.toggle("on", i < lit); });
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  /* Remember the language the visitor picks */
  document.querySelectorAll("[data-lang]").forEach(function (a) {
    a.addEventListener("click", function () {
      try { localStorage.setItem("lang", a.getAttribute("data-lang")); } catch (e) {}
    });
  });

  /* Current year */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
