/* ==========================================================
   Shared FX: logo badge, custom cursor, sparkles, magnetic,
   toast, confetti. Used by landing and platform.
   ========================================================== */
(function () {
  const FX = {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  FX.reduceMotion = reduceMotion;

  /* ---------- Star path (4 points) ---------- */
  FX.starPath = "M0,-10 C1.2,-2.4 2.4,-1.2 10,0 C2.4,1.2 1.2,2.4 0,10 C-1.2,2.4 -2.4,1.2 -10,0 C-2.4,-1.2 -1.2,-2.4 0,-10Z";

  /* ---------- Logo badge (disco ball) ---------- */
  let logoCount = 0;
  FX.logoBadge = function () {
    const id = "lg" + ++logoCount;
    return `
<svg viewBox="0 0 200 200" class="logo-badge" role="img" aria-label="How you doing?">
  <defs>
    <pattern id="${id}c" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
      <rect width="16" height="16" fill="#fbc3cf"/>
      <rect width="8" height="8" fill="#f590a5"/>
      <rect x="8" y="8" width="8" height="8" fill="#f590a5"/>
    </pattern>
    <radialGradient id="${id}s" cx="35%" cy="30%" r="75%">
      <stop offset="0" stop-color="#fff" stop-opacity=".75"/>
      <stop offset=".45" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#b8324a" stop-opacity=".35"/>
    </radialGradient>
  </defs>
  <circle cx="100" cy="100" r="98" fill="#ffd97a"/>
  <circle cx="100" cy="100" r="98" fill="none" stroke="#2a1216" stroke-width="3"/>
  <circle cx="100" cy="100" r="80" fill="url(#${id}c)"/>
  <circle cx="100" cy="100" r="80" fill="url(#${id}s)"/>
  <circle cx="100" cy="100" r="80" fill="none" stroke="#fff" stroke-width="4"/>
  <g font-family="Shrikhand, serif" font-size="40" fill="#ef4550" stroke="#fff" stroke-width="7"
     paint-order="stroke" stroke-linejoin="round" text-anchor="middle" transform="rotate(-10 100 100)">
    <text x="94" y="94">how you</text>
    <text x="108" y="134">doing?</text>
  </g>
  <path d="${FX.starPath}" transform="translate(52 52) scale(1.6)" fill="#fff" stroke="#ef4550" stroke-width="1.2"/>
  <path d="${FX.starPath}" transform="translate(152 152) scale(1.3)" fill="#fff" stroke="#ef4550" stroke-width="1.2"/>
  <path d="${FX.starPath}" transform="translate(150 58) scale(.8)" fill="#ef4550"/>
</svg>`;
  };
  FX.mountLogos = function (root = document) {
    root.querySelectorAll("[data-logo]").forEach((el) => {
      if (!el.dataset.mounted) {
        el.innerHTML = FX.logoBadge();
        el.dataset.mounted = "1";
      }
    });
  };

  /* ---------- Custom cursor + sparkle trail ---------- */
  FX.initCursor = function ({ sparkles = true } = {}) {
    if (!finePointer) return;
    document.documentElement.classList.add("has-custom-cursor");
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    ring.innerHTML = "<span></span>";
    document.body.append(dot, ring);
    const label = ring.querySelector("span");

    let mx = -100, my = -100, rx = -100, ry = -100;
    let lastSpark = 0;
    const colors = ["#ef4550", "#ffd97a", "#f7a8b8"];

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      const now = performance.now();
      if (sparkles && !reduceMotion && now - lastSpark > 55) {
        lastSpark = now;
        const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        s.setAttribute("viewBox", "-10 -10 20 20");
        s.classList.add("sparkle");
        s.innerHTML = `<path d="${FX.starPath}" fill="${colors[(Math.random() * 3) | 0]}"/>`;
        s.style.left = mx + (Math.random() * 16 - 8) + "px";
        s.style.top = my + (Math.random() * 16 - 8) + "px";
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 900);
      }
    });

    (function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loop);
    })();

    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest("[data-cursor], a, button, input, textarea, select, label");
      ring.classList.remove("is-hover", "is-label");
      if (!t) return;
      const text = t.getAttribute("data-cursor");
      if (text) {
        label.textContent = text;
        ring.classList.add("is-label");
      } else {
        ring.classList.add("is-hover");
      }
    });
    document.addEventListener("mouseleave", () => {
      dot.style.opacity = ring.style.opacity = "0";
    });
    document.addEventListener("mouseenter", () => {
      dot.style.opacity = ring.style.opacity = "1";
    });
  };

  /* ---------- Magnetic elements ---------- */
  FX.initMagnetic = function (selector = "[data-magnetic]") {
    if (!finePointer || reduceMotion) return;
    document.querySelectorAll(selector).forEach((el) => {
      const strength = parseFloat(el.dataset.magnetic) || 0.35;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transition = "transform .5s cubic-bezier(.34,1.56,.64,1)";
        el.style.transform = "";
        setTimeout(() => (el.style.transition = ""), 500);
      });
    });
  };

  /* ---------- 3D tilt ---------- */
  FX.initTilt = function (selector = "[data-tilt]") {
    if (!finePointer || reduceMotion) return;
    document.querySelectorAll(selector).forEach((el) => {
      const max = parseFloat(el.dataset.tilt) || 10;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${-py * max}deg) rotateY(${px * max}deg) translateY(-4px)`;
        el.style.setProperty("--gx", (px + 0.5) * 100 + "%");
        el.style.setProperty("--gy", (py + 0.5) * 100 + "%");
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  };

  /* ---------- Toast ---------- */
  FX.toast = function (msg) {
    let wrap = document.querySelector(".toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "toast-wrap";
      wrap.setAttribute("role", "status");
      document.body.appendChild(wrap);
    }
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(() => {
      t.classList.add("is-out");
      setTimeout(() => t.remove(), 300);
    }, 2600);
  };

  /* ---------- Confetti (stars + hearts) ---------- */
  FX.confetti = function (amount = 120) {
    if (reduceMotion) return;
    const c = document.createElement("canvas");
    Object.assign(c.style, { position: "fixed", inset: "0", pointerEvents: "none", zIndex: 10001 });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = innerWidth * dpr;
    c.height = innerHeight * dpr;
    c.style.width = innerWidth + "px";
    c.style.height = innerHeight + "px";
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    ctx.scale(dpr, dpr);
    const colors = ["#ef4550", "#ffd97a", "#f7a8b8", "#ffffff", "#2a1216"];
    const parts = Array.from({ length: amount }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * 200,
      y: innerHeight * 0.55,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 18 - 6,
      r: Math.random() * 6 + 5,
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.3,
      color: colors[(Math.random() * colors.length) | 0],
      shape: Math.random() > 0.5 ? "star" : Math.random() > 0.5 ? "heart" : "rect",
    }));
    const star = new Path2D(FX.starPath);
    let frame = 0;
    (function draw() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts.forEach((p) => {
        p.vy += 0.5;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === "star") {
          ctx.scale(p.r / 10, p.r / 10);
          ctx.fill(star);
        } else if (p.shape === "heart") {
          const s = p.r / 10;
          ctx.scale(s, s);
          ctx.beginPath();
          ctx.moveTo(0, 3);
          ctx.bezierCurveTo(-10, -4, -5, -12, 0, -6);
          ctx.bezierCurveTo(5, -12, 10, -4, 0, 3);
          ctx.fill();
        } else {
          ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
        }
        ctx.restore();
      });
      if (++frame < 170) requestAnimationFrame(draw);
      else c.remove();
    })();
  };

  window.FX = FX;
})();
