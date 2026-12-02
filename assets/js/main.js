/* ==========================================================
   Landing interactions: scroll + cursor
   ========================================================== */
(function () {
  const { reduceMotion } = FX;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  FX.mountLogos();
  document.querySelectorAll("path.star").forEach((p) => p.setAttribute("d", FX.starPath));
  FX.initCursor();
  FX.initMagnetic();
  FX.initTilt();

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
        el.style.transitionDelay = Math.max(0, siblings.indexOf(el)) * 0.08 + "s";
        el.classList.add("is-in");
        io.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Counters ---------- */
  const counterIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const end = +el.dataset.count;
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const dur = 1600;
        (function tick(now) {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = (p === 1 ? end : Math.round(end * eased)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        })(start);
        counterIO.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  document.querySelectorAll("[data-count]").forEach((el) => counterIO.observe(el));

  /* ---------- Statement: split words ---------- */
  const statement = document.querySelector("[data-words]");
  const accentWords = ["sim", "falar", "inglês.", "diva."];
  if (statement) {
    statement.innerHTML = statement.textContent
      .trim()
      .split(/\s+/)
      .map((w) => `<span class="w${accentWords.includes(w) ? " accent" : ""}">${w}</span>`)
      .join(" ");
  }
  const words = statement ? [...statement.querySelectorAll(".w")] : [];

  /* ---------- Nav / menu ---------- */
  const nav = document.getElementById("nav");
  const burger = document.querySelector(".nav__burger");
  burger.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".mobile-menu a").forEach((a) =>
    a.addEventListener("click", () => document.body.classList.remove("menu-open"))
  );

  /* ---------- Elements for scroll loop ---------- */
  const progress = document.querySelector(".scroll-progress span");
  const method = document.querySelector(".method");
  const track = document.querySelector(".method__track");
  const methodBar = document.querySelector(".method__bar span");
  const badge = document.querySelector(".hero__badge span");
  const rows = [...document.querySelectorAll(".marquee__row")].map((row) => {
    const t = row.querySelector(".marquee__track");
    // duplicate content so it loops seamlessly
    for (let i = 0; i < 3; i++) row.appendChild(t.cloneNode(true));
    return { row, tracks: [...row.querySelectorAll(".marquee__track")], dir: +row.dataset.speed, x: 0 };
  });

  let lastY = window.scrollY;
  let velocity = 0;
  let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
  const depthEls = [...document.querySelectorAll(".hero [data-depth]")];

  if (finePointer && !reduceMotion) {
    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX - innerWidth / 2;
      mouseY = e.clientY - innerHeight / 2;
    });
  }

  function loop() {
    const y = window.scrollY;
    const delta = y - lastY;
    velocity += (delta - velocity) * 0.1;
    lastY = y;

    // progress bar
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    // nav state
    nav.classList.toggle("is-scrolled", y > 30);
    nav.classList.toggle("is-hidden", delta > 4 && y > 600 && !document.body.classList.contains("menu-open"));
    if (delta < -4) nav.classList.remove("is-hidden");

    // hero: parallax by mouse + scroll
    curX += (mouseX - curX) * 0.08;
    curY += (mouseY - curY) * 0.08;
    depthEls.forEach((el) => {
      const d = parseFloat(el.dataset.depth);
      if (el.classList.contains("call-card") && el.matches(":hover")) return;
      el.style.transform = `translate3d(${-curX * d}px, ${-curY * d - y * d * 2}px, 0)`;
    });
    if (badge) badge.parentElement.style.rotate = y * 0.15 + "deg";

    // marquee: speed reacts to scroll velocity + direction
    if (!reduceMotion) {
      const boost = 1 + Math.min(Math.abs(velocity) * 0.35, 10);
      const sign = velocity < -0.5 ? -1 : 1;
      rows.forEach((r) => {
        const w = r.tracks[0].offsetWidth;
        r.x -= 0.8 * boost * r.dir * sign;
        if (r.x <= -w) r.x += w;
        if (r.x > 0) r.x -= w;
        r.tracks.forEach((t) => (t.style.transform = `translate3d(${r.x}px,0,0)`));
      });
    }

    // statement words
    if (words.length) {
      const r = statement.getBoundingClientRect();
      const p = Math.min(Math.max((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35), 0), 1);
      const n = Math.floor(p * words.length * 1.05);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
    }

    // horizontal method section
    if (method && window.innerWidth > 700) {
      const r = method.getBoundingClientRect();
      const total = method.offsetHeight - innerHeight;
      const p = Math.min(Math.max(-r.top / total, 0), 1);
      const dist = track.scrollWidth - innerWidth + 40;
      track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      methodBar.style.transform = `scaleX(${p})`;
    }

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* ---------- Testimonials: drag to scroll ---------- */
  const testi = document.querySelector(".testi-track");
  if (testi) {
    let down = false, startX = 0, startScroll = 0;
    testi.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      startX = e.clientX;
      startScroll = testi.scrollLeft;
      testi.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      testi.scrollLeft = startScroll - (e.clientX - startX) * 1.4;
    });
    window.addEventListener("pointerup", () => {
      down = false;
      testi.classList.remove("is-dragging");
    });
  }

  /* ---------- FAQ: only one open ---------- */
  document.querySelectorAll(".faq details").forEach((d) =>
    d.addEventListener("toggle", () => {
      if (d.open) document.querySelectorAll(".faq details").forEach((o) => o !== d && (o.open = false));
    })
  );
})();
