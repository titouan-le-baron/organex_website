/* Coach Échecs — interactive demo (board + analysis card) and level picker.
   Pieces: "cburnett" set by Colin M.L. Burnett (GPLv2+), as used in the app. */
(function () {
  "use strict";
  var PIECES = {"bb": "<svg viewBox=\"0 0 45 45\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g fill=\"#000\" stroke-linecap=\"butt\"><path d=\"M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z\"/><path d=\"M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z\"/><path d=\"M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z\"/></g><path d=\"M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5\" stroke=\"#ececec\" stroke-linejoin=\"miter\"/></g></svg>", "bk": "<svg viewBox=\"0 0 45 45\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22.5 11.63V6\" stroke-linejoin=\"miter\"/><path d=\"M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5\" fill=\"#000\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z\" fill=\"#000\"/><path d=\"M20 8h5\" stroke-linejoin=\"miter\"/><path d=\"M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9\" stroke=\"#ececec\"/><path d=\"M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0\" stroke=\"#ececec\"/></g></svg>", "bn": "<svg viewBox=\"0 0 45 45\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21\" fill=\"#000\"/><path d=\"M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3\" fill=\"#000\"/><path d=\"M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z\" fill=\"#ececec\" stroke=\"#ececec\"/><path d=\"M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z\" fill=\"#ececec\" stroke=\"none\"/></g></svg>", "bp": "<svg viewBox=\"0 0 45 45\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg>", "bq": "<svg viewBox=\"0 0 45 45\" xmlns=\"http://www.w3.org/2000/svg\"><g fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"none\"><circle cx=\"6\" cy=\"12\" r=\"2.75\"/><circle cx=\"14\" cy=\"9\" r=\"2.75\"/><circle cx=\"22.5\" cy=\"8\" r=\"2.75\"/><circle cx=\"31\" cy=\"9\" r=\"2.75\"/><circle cx=\"39\" cy=\"12\" r=\"2.75\"/></g><path d=\"M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z\" stroke-linecap=\"butt\"/><path d=\"M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z\" stroke-linecap=\"butt\"/><path d=\"M11 38.5a35 35 1 0 0 23 0\" fill=\"none\" stroke-linecap=\"butt\"/><path d=\"M11 29a35 35 1 0 1 23 0m-21.5 2.5h20m-21 3a35 35 1 0 0 22 0m-23 3a35 35 1 0 0 24 0\" fill=\"none\" stroke=\"#ececec\"/></g></svg>", "br": "<svg viewBox=\"0 0 45 45\" xmlns=\"http://www.w3.org/2000/svg\"><g fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 39h27v-3H9v3zm3.5-7l1.5-2.5h17l1.5 2.5h-20zm-.5 4v-4h21v4H12z\" stroke-linecap=\"butt\"/><path d=\"M14 29.5v-13h17v13H14z\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z\" stroke-linecap=\"butt\"/><path d=\"M12 35.5h21m-20-4h19m-18-2h17m-17-13h17M11 14h23\" fill=\"none\" stroke=\"#ececec\" stroke-width=\"1\" stroke-linejoin=\"miter\"/></g></svg>", "wb": "<svg viewBox=\"0 0 45 45\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g fill=\"#fff\" stroke-linecap=\"butt\"><path d=\"M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z\"/><path d=\"M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z\"/><path d=\"M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z\"/></g><path d=\"M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5\" stroke-linejoin=\"miter\"/></g></svg>", "wk": "<svg viewBox=\"0 0 45 45\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22.5 11.63V6M20 8h5\" stroke-linejoin=\"miter\"/><path d=\"M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5\" fill=\"#fff\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z\" fill=\"#fff\"/><path d=\"M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0\"/></g></svg>", "wn": "<svg viewBox=\"0 0 45 45\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21\" fill=\"#fff\"/><path d=\"M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3\" fill=\"#fff\"/><path d=\"M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z\" fill=\"#000\"/></g></svg>", "wp": "<svg viewBox=\"0 0 45 45\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg>", "wq": "<svg viewBox=\"0 0 45 45\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"#fff\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zm16.5-4.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z\"/><path d=\"M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z\" stroke-linecap=\"butt\"/><path d=\"M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z\" stroke-linecap=\"butt\"/><path d=\"M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0\" fill=\"none\"/></g></svg>", "wr": "<svg viewBox=\"0 0 45 45\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"#fff\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 39h27v-3H9v3zm3-3v-4h21v4H12zm-1-22V9h4v2h5V9h5v2h5V9h4v5\" stroke-linecap=\"butt\"/><path d=\"M34 14l-3 3H14l-3-3\"/><path d=\"M31 17v12.5H14V17\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M31 29.5l1.5 2.5h-20l1.5-2.5\"/><path d=\"M11 14h23\" fill=\"none\" stroke-linejoin=\"miter\"/></g></svg>"};

  /* Mascot, same drawing as the app (src/components/Mascot.tsx) */
  function mascot(mood) {
    var py = mood === "worried" ? 49 : 46;
    var eyes = mood === "proud"
      ? '<path d="M38 45 Q47 38 56 45" stroke="#3C3C3C" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M64 45 Q73 38 82 45" stroke="#3C3C3C" stroke-width="4" stroke-linecap="round" fill="none"/>'
      : '<ellipse cx="47" cy="44" rx="11" ry="12" fill="#fff"/><ellipse cx="73" cy="44" rx="11" ry="12" fill="#fff"/><circle cx="49" cy="' + py + '" r="6" fill="#3C3C3C"/><circle cx="75" cy="' + py + '" r="6" fill="#3C3C3C"/><circle cx="51" cy="' + (py - 2) + '" r="2" fill="#fff"/><circle cx="77" cy="' + (py - 2) + '" r="2" fill="#fff"/>';
    var brows = mood === "worried" ? '<path d="M37 28 L54 33" stroke="#4BAA02" stroke-width="4" stroke-linecap="round"/><path d="M83 28 L66 33" stroke="#4BAA02" stroke-width="4" stroke-linecap="round"/>' : "";
    var mouth = mood === "worried" ? '<path d="M51 65 Q60 59 69 65" stroke="#3C3C3C" stroke-width="4" stroke-linecap="round" fill="none"/>'
      : mood === "neutral" ? '<path d="M53 62 L67 62" stroke="#3C3C3C" stroke-width="4" stroke-linecap="round"/>'
      : '<path d="M49 59 Q60 71 71 59 Z" fill="#3C3C3C" stroke="#3C3C3C" stroke-width="2" stroke-linejoin="round"/>';
    return '<svg viewBox="0 0 120 140" aria-hidden="true"><path d="M18 130 Q18 110 36 106 L84 106 Q102 110 102 130 Z" fill="#4BAA02"/><path d="M18 124 Q18 106 36 102 L84 102 Q102 106 102 124 Z" fill="#58CC02"/><path d="M42 102 Q44 82 50 74 L70 74 Q76 82 78 102 Z" fill="#58CC02"/><ellipse cx="60" cy="76" rx="22" ry="7" fill="#4BAA02"/><circle cx="60" cy="44" r="32" fill="#58CC02"/><ellipse cx="47" cy="26" rx="10" ry="6" fill="#89E219" opacity=".7"/>' + eyes + brows + '<ellipse cx="36" cy="60" rx="6" ry="4" fill="#FF86D0" opacity=".55"/><ellipse cx="84" cy="60" rx="6" ry="4" fill="#FF86D0" opacity=".55"/>' + mouth + "</svg>";
  }
  window.CoachMascot = mascot;

  var EN = (document.documentElement.lang || "").slice(0, 2) === "en";
  var CLS = {
    best: { label: EN ? "Best move" : "Meilleur coup", sym: "★", color: "#81b64c" },
    excellent: { label: "Excellent", sym: "👍", color: "#81b64c" },
    blunder: { label: EN ? "Blunder" : "Gaffe", sym: "??", color: "#ca3431" },
    mate: { label: EN ? "Checkmate" : "Échec et mat", sym: "#", color: "#ca3431" }
  };
  var T = EN ? {
    coach: "Chess Coach", greeting: "Ready for a game? I'll explain every move!", intro: "You play Black against the computer.",
    yourTurn: "Your move…", thinking: "Stockfish is analyzing your move…", fix: "Replay with g6", mate: "Show what happens", restart: "↺ Start over",
    mateSay: "Checkmate. Shall we go over it together?", mateText: "<p>The queen, backed by the bishop on c4, takes f7: your king has no square left. This is the \u201cScholar's Mate\u201d, a classic trap worth knowing.</p>",
    fixSay: "Well spotted, that's it!", fixText: "<p>g6 chases the queen away and stops the mate threat on f7. The position stays balanced (+0.3).</p>",
    moves: [
      { san: "1. e4" },
      { san: "e5", say: "Nice move!", text: "<p>You claim your share of the centre and open lines for your queen and bishop.</p>" },
      { san: "2. Bc4" },
      { san: "Nc6", say: "Good development.", text: "<p>Your knight heads for the centre and protects the pawn on e5.</p>" },
      { san: "3. Qh5" },
      { san: "Nf6??", pct: "7%", say: "Ouch… look at f7.", text: "<p><strong>Nf6 lowers your winning chances by 53%</strong> (evaluation +0.3 → −M1).</p><ul><li>This move lets your opponent mate in 1: 4. Qxf7#.</li><li>You had to play g6, which stops the mate threat.</li></ul><div class=\"remember\"><b>💡 Remember</b>Before you move, check your opponent's checks, captures and threats.</div>" }
    ],
    mateSan: "4. Qxf7#", mateCard: "Qxf7#"
  } : {
    coach: "Coach Échecs", greeting: "Prêt pour une partie ? Je t'explique chaque coup !", intro: "Tu joues les Noirs contre l'ordinateur.",
    yourTurn: "À toi de jouer…", thinking: "Stockfish analyse ton coup…", fix: "Rejouer avec g6", mate: "Voir la suite", restart: "↺ Recommencer",
    mateSay: "Échec et mat. On revoit ça ensemble ?", mateText: "<p>La dame, soutenue par le fou c4, prend f7 : ton roi n'a plus de case. C'est le « coup du berger », un piège classique à connaître.</p>",
    fixSay: "Bien vu, c'est ça !", fixText: "<p>g6 chasse la dame et pare la menace de mat sur f7. La position reste équilibrée (+0,3).</p>",
    moves: [
      { san: "1. e4" },
      { san: "e5", say: "Bien joué !", text: "<p>Tu prends ta part du centre et tu ouvres le chemin à ta dame et à ton fou.</p>" },
      { san: "2. Fc4" },
      { san: "Cc6", say: "Tu développes bien.", text: "<p>Ton cavalier sort vers le centre et protège le pion e5.</p>" },
      { san: "3. Dh5" },
      { san: "Cf6??", pct: "7 %", say: "Aïe… regarde f7.", text: "<p><strong>Cf6 fait baisser tes chances de gain de 53 %</strong> (évaluation +0,3 → −M1).</p><ul><li>Ce coup permet à l'adversaire de mater en 1 : 4. Dxf7#.</li><li>Il fallait jouer g6, qui pare la menace de mat.</li></ul><div class=\"remember\"><b>💡 À retenir</b>Avant de jouer, passe en revue les échecs, captures et menaces de l'adversaire (méthode « ECM »).</div>" }
    ],
    mateSan: "4. Dxf7#", mateCard: "Dxf7#"
  };

  var root = document.querySelector("[data-demo]");
  if (root) initDemo(root);

  function initDemo(root) {
    var boardEl = root.querySelector(".board");
    var overlay = root.querySelector(".overlay");
    var wrap = root.querySelector(".board-wrap");
    var head = root.querySelector(".panel__head");
    var body = root.querySelector(".panel__body");
    var files = "abcdefgh";
    var pieces = {}; // square -> element
    var timers = [];
    var history = [];

    function pos(sq) { var f = files.indexOf(sq[0]), r = +sq[1]; return { col: 7 - f, row: r - 1 }; } // Black at the bottom
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }

    // Squares
    for (var row = 0; row < 8; row++) {
      for (var col = 0; col < 8; col++) {
        var f = 7 - col, r = row + 1;
        var sq = document.createElement("div");
        sq.className = "sq" + ((f + r) % 2 === 1 ? " dark" : "");
        sq.dataset.sq = files[f] + r;
        if (col === 0) sq.innerHTML += '<span class="coord r">' + r + "</span>";
        if (row === 7) sq.innerHTML += '<span class="coord f">' + files[f] + "</span>";
        boardEl.appendChild(sq);
      }
    }
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 800 800");
    svg.setAttribute("class", "arrows");
    boardEl.appendChild(svg);

    function place(code, sq) {
      var el = document.createElement("div");
      el.className = "piece";
      el.innerHTML = PIECES[code];
      setPos(el, sq);
      boardEl.appendChild(el);
      pieces[sq] = el;
    }
    function setPos(el, sq) { var p = pos(sq); el.style.transform = "translate(" + p.col * 100 + "%," + p.row * 100 + "%)"; }
    function setup() {
      boardEl.querySelectorAll(".piece").forEach(function (p) { p.remove(); });
      pieces = {};
      var back = "rnbqkbnr";
      for (var i = 0; i < 8; i++) {
        place("w" + back[i], files[i] + "1"); place("wp", files[i] + "2");
        place("bp", files[i] + "7"); place("b" + back[i], files[i] + "8");
      }
    }
    function highlight(a, b) {
      boardEl.querySelectorAll(".sq.hl").forEach(function (s) { s.classList.remove("hl"); });
      [a, b].forEach(function (s) { if (s) boardEl.querySelector('[data-sq="' + s + '"]').classList.add("hl"); });
    }
    function move(from, to) {
      var el = pieces[from];
      if (pieces[to]) { var cap = pieces[to]; cap.classList.add("gone"); setTimeout(function () { cap.remove(); }, 300); }
      delete pieces[from];
      pieces[to] = el;
      setPos(el, to);
      highlight(from, to);
    }
    function center(sq) { var p = pos(sq); return { x: p.col * 100 + 50, y: p.row * 100 + 50 }; }
    function arrow(from, to, color) {
      var a = center(from), b = center(to);
      var dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
      var hx = b.x - ux * 30, hy = b.y - uy * 30, head = 38, w = 24;
      var ns = "http://www.w3.org/2000/svg";
      var g = document.createElementNS(ns, "g");
      var line = document.createElementNS(ns, "line");
      line.setAttribute("x1", a.x); line.setAttribute("y1", a.y);
      line.setAttribute("x2", hx - ux * head * .6); line.setAttribute("y2", hy - uy * head * .6);
      line.setAttribute("stroke", color);
      var poly = document.createElementNS(ns, "polygon");
      var bx = hx - ux * head, by = hy - uy * head;
      poly.setAttribute("points", [hx, hy, bx - uy * w, by + ux * w, bx + uy * w, by - ux * w].join(" "));
      poly.setAttribute("fill", color); poly.setAttribute("opacity", ".82");
      g.appendChild(line); g.appendChild(poly);
      svg.appendChild(g);
    }
    function clearArrows() { svg.innerHTML = ""; }
    function badge(sq, cls) {
      overlay.querySelectorAll(".badge").forEach(function (b) { b.remove(); });
      var p = pos(sq), c = CLS[cls];
      var b = document.createElement("div");
      b.className = "badge";
      b.style.left = (p.col + 1) * 12.5 + "%";
      b.style.top = p.row * 12.5 + "%";
      b.style.background = c.color;
      b.textContent = c.sym;
      overlay.appendChild(b);
      requestAnimationFrame(function () { requestAnimationFrame(function () { b.classList.add("on"); }); });
    }
    function setHead(mood, text) {
      head.innerHTML = mascot(mood) + "<div><b>" + T.coach + "</b><span>" + text + "</span></div>";
    }
    function movesHtml() {
      return '<div class="moves">' + history.map(function (h, i) {
        return '<span class="' + (h.me ? "me" : "") + (i === history.length - 1 ? " cur" : "") + '">' + h.san + "</span>";
      }).join("") + "</div>";
    }
    function render(extra) { body.innerHTML = movesHtml() + (extra || ""); }
    function card(cls, san, pct, html) {
      var c = CLS[cls];
      return '<div class="acard" style="--cc:' + c.color + '"><div class="acard__top"><i>' + c.sym + "</i><strong>" + c.label + "</strong>" + (pct ? "<small>" + pct + "</small>" : "") + "</div>" + html + "</div>";
    }
    var thinking = '<div class="thinking"><i></i><i></i><i></i> ' + T.thinking + "</div>";

    var M = T.moves;
    var script = [
      { from: "e2", to: "e4", san: M[0].san, wait: 1000 },
      { from: "e7", to: "e5", san: M[1].san, me: true, cls: "best", mood: "happy", say: M[1].say, text: M[1].text, wait: 2400 },
      { from: "f1", to: "c4", san: M[2].san, wait: 1000 },
      { from: "b8", to: "c6", san: M[3].san, me: true, cls: "excellent", mood: "happy", say: M[3].say, text: M[3].text, wait: 2400 },
      { from: "d1", to: "h5", san: M[4].san, wait: 1200 },
      { from: "g8", to: "f6", san: M[5].san, me: true, cls: "blunder", pct: M[5].pct, mood: "worried", say: M[5].say, text: M[5].text,
        arrows: [["h5", "f7", "#ff4b4b"], ["g7", "g6", "#58cc02"]], choice: true }
    ];

    function run(i) {
      if (i >= script.length) return;
      var s = script[i];
      clearArrows();
      move(s.from, s.to);
      history.push({ san: s.san, me: !!s.me });
      if (!s.cls) {
        setHead("neutral", T.yourTurn);
        render();
        later(function () { run(i + 1); }, s.wait);
        return;
      }
      render(thinking);
      later(function () {
        badge(s.to, s.cls);
        setHead(s.mood, s.say);
        (s.arrows || []).forEach(function (a) { arrow(a[0], a[1], a[2]); });
        var actions = s.choice
          ? '<div class="panel__actions"><button class="b3d b3d--sm" data-act="fix">' + T.fix + '</button><button class="b3d b3d--sm b3d--ghost" data-act="mate">' + T.mate + "</button></div>"
          : "";
        render(card(s.cls, s.san.replace(/[?!]+$/, ""), s.pct, s.text) + actions);
        if (!s.choice) later(function () { run(i + 1); }, s.wait);
      }, 750);
    }

    function restartBtn() { return '<div class="panel__actions"><button class="b3d b3d--sm b3d--blue" data-act="restart">' + T.restart + "</button></div>"; }

    body.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-act]");
      if (!btn) return;
      var act = btn.getAttribute("data-act");
      clearTimers();
      if (act === "restart") return start();
      if (act === "mate") {
        clearArrows();
        move("h5", "f7");
        history.push({ san: T.mateSan });
        badge("f7", "mate");
        wrap.classList.remove("mate"); void wrap.offsetWidth; wrap.classList.add("mate");
        setHead("worried", T.mateSay);
        render(card("mate", T.mateCard, "", T.mateText) + restartBtn());
      }
      if (act === "fix") {
        clearArrows();
        history.pop();
        move("f6", "g8");
        later(function () {
          move("g7", "g6");
          history.push({ san: "g6", me: true });
          render(thinking);
          later(function () {
            badge("g6", "best");
            setHead("proud", T.fixSay);
            render(card("best", "g6", "", T.fixText) + restartBtn());
          }, 650);
        }, 550);
      }
    });

    function start() {
      clearTimers(); clearArrows();
      overlay.innerHTML = "";
      history = [];
      setup(); highlight();
      setHead("happy", T.greeting);
      render('<p style="color:var(--fg-muted)">' + T.intro + "</p>");
      later(function () { run(0); }, 900);
    }

    setup();
    setHead("happy", T.greeting);
    render('<p style="color:var(--fg-muted)">' + T.intro + "</p>");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { io.disconnect(); start(); }
      }, { threshold: 0.35 });
      io.observe(root);
    } else start();
  }

  /* Levels picker */
  var LEVELS = EN ? [
    [400, "🐣", "Newcomer", "Knows the rules, often leaves pieces hanging."],
    [700, "🐥", "Beginner", "Sees simple captures, misses tactics."],
    [1000, "🙂", "Casual", "Plays sensible moves but blunders."],
    [1200, "😎", "Club", "Solid on short tactics."],
    [1400, "🧐", "Strong club", "Good openings, a few inaccuracies."],
    [1600, "🦊", "Advanced", "Punishes most mistakes."],
    [1800, "🦉", "Strong", "Calculates accurately, coherent plans."],
    [2000, "🐺", "Expert", "Candidate master level."],
    [2200, "🦁", "Master", "National master level."],
    [2500, "🐉", "Grandmaster", "Very few mistakes."],
    [2800, "👑", "Champion", "Level of the best human players."],
    [3190, "🤖", "Stockfish", "Full engine strength."]
  ] : [
    [400, "🐣", "Découverte", "Connaît les règles, laisse souvent des pièces en prise."],
    [700, "🐥", "Débutant", "Voit les captures simples, rate les tactiques."],
    [1000, "🙂", "Amateur", "Joue des coups logiques mais commet des gaffes."],
    [1200, "😎", "Club", "Solide sur les tactiques courtes."],
    [1400, "🧐", "Club confirmé", "Bonne ouverture, quelques imprécisions."],
    [1600, "🦊", "Avancé", "Punit la plupart des erreurs."],
    [1800, "🦉", "Fort", "Calcule précisément, plans cohérents."],
    [2000, "🐺", "Expert", "Niveau candidat maître."],
    [2200, "🦁", "Maître", "Niveau maître national."],
    [2500, "🐉", "Grand maître", "Très peu d'erreurs."],
    [2800, "👑", "Champion", "Niveau des meilleurs joueurs humains."],
    [3190, "🤖", "Stockfish", "Pleine puissance du moteur."]
  ];
  var lvl = document.querySelector("[data-levels]");
  if (lvl) {
    var range = lvl.querySelector("input");
    var face = lvl.querySelector(".lvl__face");
    var elo = lvl.querySelector(".lvl__elo");
    var name = lvl.querySelector(".lvl__name");
    var desc = lvl.querySelector(".lvl__desc");
    var ticks = lvl.querySelector(".ticks");
    ticks.innerHTML = LEVELS.map(function (l, i) { return '<button type="button" data-i="' + i + '" aria-label="' + l[2] + ", " + l[0] + ' Elo">' + l[1] + "</button>"; }).join("");
    function show(i) {
      var l = LEVELS[i];
      face.innerHTML = "<span>" + l[1] + "</span>";
      elo.textContent = l[0] + " Elo";
      name.textContent = l[2];
      desc.textContent = l[3];
      range.value = i;
      range.style.setProperty("--p", (i / 11) * 100 + "%");
      range.setAttribute("aria-valuetext", l[2] + ", " + l[0] + " Elo");
      ticks.querySelectorAll("button").forEach(function (b, k) { b.classList.toggle("on", k === i); });
    }
    range.addEventListener("input", function () { show(+range.value); });
    ticks.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) show(+b.dataset.i); });
    show(2);
  }
})();
