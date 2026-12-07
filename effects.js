(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal sections and cards as they scroll into view
  var items = document.querySelectorAll(".reveal");
  var cards = document.querySelectorAll(".ep");
  cards.forEach(function (c, i) { c.classList.add("reveal"); c.style.setProperty("--d", (i % 6) * 0.07 + "s"); });
  document.querySelectorAll(".tier").forEach(function (t, i) { t.style.setProperty("--d", i * 0.12 + "s"); });
  items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
          // drop the stagger delay afterwards so hover feels instant
          setTimeout(function () { e.target.style.setProperty("--d", "0s"); }, 1200);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }
  var sticky = document.getElementById("sticky-read"), heroEl = document.querySelector(".hero"), support = document.getElementById("support");
  if (sticky && heroEl) window.addEventListener("scroll", function () {
    var past = window.scrollY > heroEl.offsetHeight * 0.8;
    var atSupport = support && support.getBoundingClientRect().top < window.innerHeight * 0.6;
    sticky.classList.toggle("on", past && !atSupport);
  }, { passive: true });
  if (reduce) return;

  // Episode cards tilt toward the pointer, with a light that follows it
  cards.forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--ry", (x - 0.5) * 14 + "deg");
      card.style.setProperty("--rx", (0.5 - y) * 14 + "deg");
      card.style.setProperty("--mx", x * 100 + "%");
      card.style.setProperty("--my", y * 100 + "%");
    });
    card.addEventListener("pointerleave", function () {
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--rx", "0deg");
    });
  });

  // Crystals and hero art drift with the pointer and with scroll
  var layers = document.querySelectorAll("[data-depth]");
  var glow = document.getElementById("cursor-glow");
  var px = 0, py = 0, tx = 0, ty = 0;
  var fine = window.matchMedia("(pointer: fine)").matches;
  if (fine) {
    window.addEventListener("pointermove", function (e) {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      glow.style.opacity = 1;
      glow.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    });
  }

  // Mana motes rising through the page
  var cv = document.getElementById("motes"), ctx = cv.getContext("2d");
  var W, H, dpr, motes = [];
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(110, W * H / 14000));
    motes = [];
    for (var i = 0; i < n; i++) motes.push(make(true));
  }
  function make(anywhere) {
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : H + 10,
      r: Math.random() * 1.8 + 0.4,
      v: Math.random() * 0.35 + 0.08,
      sway: Math.random() * Math.PI * 2,
      tw: Math.random() * Math.PI * 2
    };
  }
  size();
  window.addEventListener("resize", size);

  var running = true;
  document.addEventListener("visibilitychange", function () { running = !document.hidden; if (running) requestAnimationFrame(frame); });

  function frame(t) {
    if (!running) return;
    px += (tx - px) * 0.06; py += (ty - py) * 0.06;
    var sy = window.scrollY;
    layers.forEach(function (el) {
      var d = parseFloat(el.dataset.depth);
      el.style.transform = "translate3d(" + (-px * 60 * d) + "px," + (-py * 40 * d - sy * 0.18 * d) + "px,0)";
    });

    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    for (var i = 0; i < motes.length; i++) {
      var m = motes[i];
      m.y -= m.v; m.sway += 0.008; m.tw += 0.03;
      m.x += Math.sin(m.sway) * 0.25 - px * 0.4 * m.r;
      if (m.y < -10) motes[i] = m = make(false);
      var a = 0.35 + Math.sin(m.tw) * 0.3;
      var g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 6);
      g.addColorStop(0, "rgba(210,240,255," + a + ")");
      g.addColorStop(0.25, "rgba(154,220,247," + a * 0.5 + ")");
      g.addColorStop(1, "rgba(154,220,247,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 6, 0, 6.2832); ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
