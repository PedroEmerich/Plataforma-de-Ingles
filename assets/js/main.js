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
        const el = e.target;
        if (!e.isIntersecting) {
          // scrolling back up: hide again what is now below the screen (reverse of the reveal)
          if (e.boundingClientRect.top > 0) { el.style.transitionDelay = "0s"; el.classList.remove("is-in"); }
          return;
        }
        const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
        el.style.transitionDelay = Math.max(0, siblings.indexOf(el)) * 0.08 + "s";
        el.classList.add("is-in");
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

  let lastY = window.scrollY;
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
    lastY = y;

    // progress bar
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    // nav state
    nav.classList.toggle("is-scrolled", y > 30);

    // hero: parallax by mouse + scroll
    curX += (mouseX - curX) * 0.08;
    curY += (mouseY - curY) * 0.08;
    depthEls.forEach((el) => {
      const d = parseFloat(el.dataset.depth);
      if (el.classList.contains("call-card") && el.matches(":hover")) return;
      el.style.transform = `translate3d(${-curX * d}px, ${-curY * d - y * d * 2}px, 0)`;
    });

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

  /* ---------- Testimonials: endless slow drift to the left (drag/swipe still works) ---------- */
  const testi = document.querySelector(".testi-track");
  if (testi) {
    const originals = [...testi.children];
    originals.forEach((f) => { const c = f.cloneNode(true); c.setAttribute("aria-hidden", "true"); testi.appendChild(c); });
    const half = () => testi.scrollWidth / 2;
    let pos = 0, paused = false, resumeT = 0, last = performance.now(), visible = true;
    let down = false, startX = 0, startPos = 0;
    const speed = reduceMotion ? 0 : 28; // px per second
    const wrap = () => { const h = half(); if (pos >= h) pos -= h; if (pos < 0) pos += h; };
    const pauseFor = (ms) => { paused = true; clearTimeout(resumeT); resumeT = setTimeout(() => { paused = false; pos = testi.scrollLeft; }, ms); };
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(testi);
    (function drift(now) {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      if (visible && !paused && !down) { pos += speed * dt; wrap(); testi.scrollLeft = pos; }
      requestAnimationFrame(drift);
    })(last);
    if (finePointer) {
      testi.addEventListener("mouseenter", () => { paused = true; clearTimeout(resumeT); });
      testi.addEventListener("mouseleave", () => { paused = false; pos = testi.scrollLeft; });
    }
    testi.addEventListener("touchstart", () => pauseFor(60000), { passive: true });
    testi.addEventListener("touchend", () => pauseFor(1800), { passive: true });
    testi.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true; startX = e.clientX; startPos = testi.scrollLeft;
      testi.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      pos = startPos - (e.clientX - startX) * 1.4; wrap();
      testi.scrollLeft = pos;
    });
    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = false; pos = testi.scrollLeft;
      testi.classList.remove("is-dragging");
    });
  }

  /* ---------- Plans: WhatsApp CTA (demo) ---------- */
  document.querySelectorAll("[data-plan]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      FX.toast(`Demo: abriria o WhatsApp sobre o plano ${a.dataset.plan} 💬`);
    })
  );

  /* ---------- Footer: giant word reacts to the cursor ---------- */
  const word = document.querySelector("[data-word]");
  if (word) {
    let i = 0;
    word.innerHTML = [...word.textContent].map((c) => (c === " " ? '<span class="ch sp"> </span>' : `<span class="ch" style="--i:${i++}">${c}</span>`)).join("");
    const chars = [...word.querySelectorAll(".ch:not(.sp)")];
    let liveT;
    new IntersectionObserver((es) => {
      const e = es[0];
      clearTimeout(liveT);
      if (e.isIntersecting) {
        word.classList.add("is-in");
        liveT = setTimeout(() => word.classList.add("is-live"), 1400);
      } else if (e.boundingClientRect.top > 0) {
        word.classList.remove("is-in", "is-live");
      }
    }, { threshold: 0.3 }).observe(word);
    if (finePointer && !reduceMotion) {
      let mx = -9999, my = -9999, raf = 0;
      const tick = () => {
        raf = 0;
        chars.forEach((ch) => {
          const r = ch.getBoundingClientRect();
          const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
          const f = Math.max(0, 1 - Math.hypot(dx, dy) / 260);
          ch.style.setProperty("--y", `${-f * 38}px`);
          ch.style.setProperty("--r", `${(dx > 0 ? -1 : 1) * f * 10}deg`);
          ch.classList.toggle("is-hot", f > 0.45);
        });
      };
      const stage = word.parentElement;
      stage.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; raf ||= requestAnimationFrame(tick); });
      stage.addEventListener("mouseleave", () => { mx = my = -9999; raf ||= requestAnimationFrame(tick); });
    }
  }
  document.querySelector("[data-to-top]")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ---------- Mobile carousels: dots ---------- */
  document.querySelectorAll("[data-swipe]").forEach((track) => {
    const items = [...track.children];
    const dots = document.createElement("div");
    dots.className = "swipe-dots";
    dots.innerHTML = items.map(() => "<i></i>").join("");
    track.after(dots);
    const marks = [...dots.children];
    const sync = () => {
      const x = track.scrollLeft + 20;
      let idx = 0;
      items.forEach((it, i) => { if (it.offsetLeft - track.offsetLeft <= x + it.offsetWidth / 2) idx = i; });
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) idx = items.length - 1;
      marks.forEach((m, i) => m.classList.toggle("on", i === idx));
    };
    marks.forEach((m, i) => m.addEventListener("click", () => track.scrollTo({ left: items[i].offsetLeft - track.offsetLeft - 20, behavior: "smooth" })));
    track.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
    sync();
  });

  /* ---------- FAQ: only one open ---------- */
  document.querySelectorAll(".faq details").forEach((d) =>
    d.addEventListener("toggle", () => {
      if (d.open) document.querySelectorAll(".faq details").forEach((o) => o !== d && (o.open = false));
    })
  );
})();
