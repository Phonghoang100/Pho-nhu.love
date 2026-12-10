(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var root = document.documentElement;
  root.classList.add("motion");
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var small = window.innerWidth < 700;

  /* ---------- Scroll progress bar ---------- */
  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  /* ---------- Hero names: letter-by-letter ---------- */
  var names = $(".hero .names");
  if (names) {
    var i = 0;
    names.setAttribute("aria-label", names.textContent.replace(/\s+/g, " ").trim());
    Array.prototype.slice.call(names.childNodes).forEach(function (node) {
      if (node.nodeType === 3) {
        var frag = document.createDocumentFragment();
        node.textContent.split("").forEach(function (ch) {
          if (ch.trim() === "") { frag.appendChild(document.createTextNode(ch)); return; }
          var s = document.createElement("span");
          s.className = "char";
          s.setAttribute("aria-hidden", "true");
          s.style.setProperty("--i", i++);
          s.textContent = ch;
          frag.appendChild(s);
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        node.classList.add("char");
        node.setAttribute("aria-hidden", "true");
        node.style.setProperty("--i", i++);
      }
    });
    names.classList.add("is-split");
  }

  /* ---------- Gold light particles in hero backdrops ---------- */
  var sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  (function () {
    var sc = sprite.getContext("2d");
    var g = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(203,175,130,1)");
    g.addColorStop(0.35, "rgba(203,175,130,.55)");
    g.addColorStop(1, "rgba(203,175,130,0)");
    sc.fillStyle = g; sc.fillRect(0, 0, 64, 64);
  })();

  $$(".hero, .page-hero").forEach(function (host) {
    var canvas = document.createElement("canvas");
    canvas.className = "fx-particles";
    canvas.setAttribute("aria-hidden", "true");
    host.insertBefore(canvas, host.firstChild);
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w, h, dots = [], running = false, raf = 0;

    function resize() {
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(small ? 22 : 55, Math.round((w * h) / 22000));
      dots = [];
      for (var k = 0; k < n; k++) dots.push(spawn(true));
    }
    function spawn(anywhere) {
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 10,
        r: 0.6 + Math.random() * 2.2,
        vy: 0.12 + Math.random() * 0.35,
        vx: (Math.random() - 0.5) * 0.15,
        t: Math.random() * Math.PI * 2,
        tw: 0.008 + Math.random() * 0.02
      };
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (var k = 0; k < dots.length; k++) {
        var d = dots[k];
        d.y -= d.vy; d.x += d.vx + Math.sin(d.t) * 0.12; d.t += d.tw;
        if (d.y < -10) dots[k] = d = spawn(false);
        ctx.globalAlpha = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(d.t * 1.7));
        var size = d.r * 8;
        ctx.drawImage(sprite, d.x - size / 2, d.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }
    function start() { if (!running && !document.hidden) { running = true; raf = requestAnimationFrame(frame); } }
    function stop() { running = false; cancelAnimationFrame(raf); }

    resize();
    var rt;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(resize, 200); });
    new IntersectionObserver(function (en) { en[0].isIntersecting ? start() : stop(); }).observe(host);
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  });

  /* ---------- Flight path drawn across the home hero ---------- */
  var hero = $(".hero#top");
  if (hero) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "fx-flight");
    svg.setAttribute("viewBox", "0 0 1200 400");
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M-20 330 C 220 120, 480 60, 640 150 S 1000 300, 1220 70");
    path.setAttribute("class", "fx-flight-path");
    svg.appendChild(path);
    var plane = document.createElementNS(ns, "path");
    plane.setAttribute("d", "M0 -1.2 L5 -1 L9 0 L5 1 L0 1.2 L-1.5 4 L-3 4 L-2 1 L-6 0.8 L-7.5 2.2 L-8.5 2.2 L-7.6 0 L-8.5 -2.2 L-7.5 -2.2 L-6 -0.8 L-2 -1 L-3 -4 L-1.5 -4 Z");
    plane.setAttribute("class", "fx-plane");
    svg.appendChild(plane);
    hero.insertBefore(svg, hero.children[1] || null);

    var len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    var t0 = null, dur = 3600;
    function fly(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      var at = e * len;
      path.style.strokeDashoffset = len - at;
      var pt = path.getPointAtLength(at);
      var ahead = path.getPointAtLength(Math.min(at + 1, len));
      var ang = Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180 / Math.PI;
      plane.setAttribute("transform", "translate(" + pt.x + " " + pt.y + ") rotate(" + ang + ") scale(1.6)");
      plane.style.opacity = p < 0.05 ? p * 20 : p > 0.9 ? (1 - p) * 10 : 1;
      if (p < 1) requestAnimationFrame(fly);
    }
    setTimeout(function () { requestAnimationFrame(fly); }, 900);
  }

  /* ---------- 3D tilt + glare on the hero photo ---------- */
  var media = $(".hero-media");
  if (media && finePointer) {
    var glare = document.createElement("div");
    glare.className = "fx-glare";
    media.appendChild(glare);
    media.addEventListener("pointermove", function (ev) {
      var r = media.getBoundingClientRect();
      var px = (ev.clientX - r.left) / r.width, py = (ev.clientY - r.top) / r.height;
      media.style.transform = "perspective(1100px) rotateY(" + ((px - 0.5) * 8) + "deg) rotateX(" + ((0.5 - py) * 8) + "deg)";
      media.style.setProperty("--gx", px * 100 + "%");
      media.style.setProperty("--gy", py * 100 + "%");
      media.classList.add("tilting");
    });
    media.addEventListener("pointerleave", function () {
      media.style.transform = "";
      media.classList.remove("tilting");
    });
  }

  /* ---------- Cursor spotlight on cards ---------- */
  if (finePointer) {
    document.addEventListener("pointermove", function (ev) {
      var c = ev.target.closest && ev.target.closest(".card, .event, .boarding-pass");
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", ev.clientX - r.left + "px");
      c.style.setProperty("--my", ev.clientY - r.top + "px");
    }, { passive: true });
  }

  /* ---------- Countdown digits roll on change ---------- */
  $$(".cd-num").forEach(function (n) {
    new MutationObserver(function () {
      n.classList.remove("tick");
      void n.offsetWidth;
      n.classList.add("tick");
    }).observe(n, { childList: true, characterData: true, subtree: true });
  });

  /* ---------- Reveal: day-timeline groups (re-rendered on language switch) ---------- */
  var groupIO = new IntersectionObserver(function (en) {
    en.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); groupIO.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
  var dt = $("#day-timeline");
  function watchGroups() { $$(".dt-group, .dt-part-head", dt).forEach(function (g) { groupIO.observe(g); }); }
  if (dt) {
    watchGroups();
    var seen = false;
    new MutationObserver(function () {
      // after a language switch, show content immediately instead of re-hiding it
      if (seen) $$(".dt-group, .dt-part-head", dt).forEach(function (g) { g.classList.add("in"); });
      else watchGroups();
    }).observe(dt, { childList: true });
    document.addEventListener("click", function (e) { if (e.target.closest(".lang-switch")) seen = true; });

    var rail = document.createElement("div");
    rail.className = "dt-rail";
    rail.setAttribute("aria-hidden", "true");
    rail.innerHTML = '<span class="dt-rail-fill"></span><span class="dt-rail-dot"></span>';
    dt.parentNode.style.position = "relative";
    dt.parentNode.insertBefore(rail, dt);
  }

  /* ---------- Scroll-linked: progress, parallax, timeline rail ---------- */
  var heroImgs = $$(".page-hero img");
  var railFill = $(".dt-rail-fill"), railDot = $(".dt-rail-dot");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY, vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    if (y < vh * 1.5) heroImgs.forEach(function (img) { img.style.transform = "translateY(" + y * 0.06 + "px)"; });
    if (dt && railFill) {
      var r = dt.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height));
      railFill.style.transform = "scaleY(" + p + ")";
      railDot.style.top = p * 100 + "%";
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
