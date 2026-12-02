/* ==========================================================
   English level test — 10 questions, rising difficulty
   ========================================================== */
(function () {
  const QUESTIONS = [
    { q: "What does “How you doing?” mean?", hint: "Uma expressão que você já conhece 😉", opts: ["O que você está fazendo?", "Como você está?", "Onde você está indo?", "Você está bem feito?"], a: 1, why: "“How you doing?” é um jeito informal de perguntar “Como você está?”.", diff: "Fácil" },
    { q: "___ you like coffee?", hint: "Complete a pergunta.", opts: ["Does", "Are", "Do", "Is"], a: 2, why: "Com “you” usamos o auxiliar “do” no Simple Present.", diff: "Fácil" },
    { q: "She ___ to school every day.", hint: "Simple Present, 3ª pessoa.", opts: ["go", "goes", "going", "gone"], a: 1, why: "He/she/it ganha “-s/-es”: she goes.", diff: "Fácil" },
    { q: "There ___ many people at the party yesterday.", hint: "Atenção ao tempo verbal.", opts: ["was", "is", "were", "are"], a: 2, why: "“Yesterday” pede passado, e “many people” é plural: were.", diff: "Médio" },
    { q: "I have lived here ___ 2019.", hint: "Present Perfect + ponto no tempo.", opts: ["for", "since", "in", "at"], a: 1, why: "“Since” marca o início (2019); “for” marca a duração.", diff: "Médio" },
    { q: "If I ___ more time, I would travel more.", hint: "Second conditional.", opts: ["have", "will have", "had", "would have"], a: 2, why: "Na second conditional: If + past simple, would + verbo.", diff: "Médio" },
    { q: "By the time we arrived, the movie ___.", hint: "Uma ação antes da outra no passado.", opts: ["has already started", "had already started", "already starts", "was already start"], a: 1, why: "Past Perfect (had + particípio) mostra o que aconteceu antes.", diff: "Médio" },
    { q: "I'm really looking forward ___ you!", hint: "Expressão fixa.", opts: ["to see", "for seeing", "seeing", "to seeing"], a: 3, why: "“Look forward to” + verbo com -ing: to seeing.", diff: "Difícil" },
    { q: "We need to ___ a solution before Friday.", hint: "Phrasal verb = criar, pensar em.", opts: ["come across", "come up with", "come down", "come over"], a: 1, why: "“Come up with” = ter/criar uma ideia ou solução.", diff: "Difícil" },
    { q: "Hardly ___ the room when the phone rang.", hint: "Inversão (nível avançado!)", opts: ["she had entered", "she entered", "had she entered", "did she entered"], a: 2, why: "Depois de “Hardly” no início, invertemos: had she entered.", diff: "Difícil" },
  ];

  const LEVELS = [
    { min: 0, name: "Básico", en: "Basic", cefr: "A1 – A2", text: "Você já deu os primeiros passos! Com aulas leves e foco em conversação, você vai destravar o inglês do dia a dia rapidinho." },
    { min: 5, name: "Intermediário", en: "Intermediate", cefr: "B1 – B2", text: "Você entende bastante! Agora é hora de ganhar fluidez, perder o medo de falar e dominar expressões do inglês real." },
    { min: 8, name: "Avançado", en: "Advanced", cefr: "C1 – C2", text: "Uau, que nível! Bora refinar nuances, pronúncia e soar cada vez mais natural — inclusive no trabalho." },
  ];

  const modal = document.getElementById("quiz");
  const body = document.getElementById("quiz-body");
  let idx = 0;
  let answers = [];
  let lastFocus = null;

  function open() {
    lastFocus = document.activeElement;
    modal.hidden = false;
    modal.classList.remove("is-closing");
    document.body.style.overflow = "hidden";
    renderIntro();
  }
  function close() {
    modal.classList.add("is-closing");
    setTimeout(() => {
      modal.hidden = true;
      document.body.style.overflow = "";
      lastFocus && lastFocus.focus();
    }, 280);
  }

  function renderIntro() {
    body.innerHTML = `
      <div class="q-intro">
        <div class="q-intro__logo">${FX.logoBadge()}</div>
        <h2 id="quiz-title">Qual é o seu <span class="retro hl-coral">nível?</span></h2>
        <p>10 perguntinhas rápidas, do básico ao avançado. Sem pressão — é só pra gente saber por onde começar ✨</p>
        <div class="q-intro__meta"><span>⏱ ~2 minutos</span><span>📝 10 perguntas</span><span>🎯 Resultado na hora</span></div>
        <button class="btn" data-q-start>Let's go! →</button>
      </div>`;
    body.querySelector("[data-q-start]").focus();
  }

  function renderQuestion() {
    const item = QUESTIONS[idx];
    const pct = (idx / QUESTIONS.length) * 100;
    body.innerHTML = `
      <div class="q-head">
        <span class="q-count">Pergunta ${idx + 1} de ${QUESTIONS.length}</span>
        <span class="q-diff">${item.diff}</span>
      </div>
      <div class="q-progress"><i style="width:${pct}%"></i></div>
      <div class="q-question">
        <h3 id="quiz-title">${item.q}</h3>
        <p class="q-hint">${item.hint}</p>
        <div class="q-options">
          ${item.opts.map((o, i) => `<button class="q-opt" data-q-opt="${i}"><b>${"ABCD"[i]}</b>${o}</button>`).join("")}
        </div>
        <div class="q-slot"></div>
      </div>`;
    requestAnimationFrame(() => {
      const bar = body.querySelector(".q-progress i");
      bar.style.width = ((idx + 0.5) / QUESTIONS.length) * 100 + "%";
    });
    body.querySelector(".q-opt").focus();
  }

  function choose(i) {
    const item = QUESTIONS[idx];
    const correct = i === item.a;
    answers[idx] = i;
    body.querySelectorAll(".q-opt").forEach((b, j) => {
      b.disabled = true;
      if (j === item.a) b.classList.add("is-correct");
      else if (j === i) b.classList.add("is-wrong");
    });
    body.querySelector(".q-progress i").style.width = ((idx + 1) / QUESTIONS.length) * 100 + "%";
    const last = idx === QUESTIONS.length - 1;
    body.querySelector(".q-slot").innerHTML = `
      <div class="q-feedback">${correct ? "✅ <strong>Isso aí!</strong>" : "💡 <strong>Quase!</strong>"} ${item.why}</div>
      <div class="q-next"><button class="btn" data-q-next>${last ? "Ver meu resultado ✦" : "Próxima →"}</button></div>`;
    body.querySelector("[data-q-next]").focus();
  }

  function next() {
    const q = body.querySelector(".q-question");
    q.classList.add("is-out");
    setTimeout(() => {
      idx++;
      idx < QUESTIONS.length ? renderQuestion() : renderResult();
    }, 260);
  }

  function renderResult() {
    const score = answers.filter((a, i) => a === QUESTIONS[i].a).length;
    const level = [...LEVELS].reverse().find((l) => score >= l.min);
    const C = 2 * Math.PI * 80;
    body.innerHTML = `
      <div class="q-result">
        <div class="q-result__ring">
          <svg viewBox="0 0 180 180"><circle class="bg" cx="90" cy="90" r="80"/><circle class="fg" cx="90" cy="90" r="80" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg>
          <div class="q-result__score"><div>${score}/10<small>acertos</small></div></div>
        </div>
        <p style="margin:0;color:var(--muted)">Seu nível é</p>
        <h2 id="quiz-title" class="q-result__level">${level.name}!</h2><br/>
        <span class="q-result__cefr">${level.en} · ${level.cefr}</span>
        <p>${level.text}</p>
        <div class="q-result__ctas">
          <button class="btn" data-q-book>Agendar aula experimental</button>
          <button class="btn btn--white" data-q-restart>Refazer teste</button>
        </div>
        <div class="q-review">
          ${QUESTIONS.map((q, i) => {
            const ok = answers[i] === q.a;
            return `<div><span class="${ok ? "ok" : "no"}">${ok ? "✓" : "✕"}</span><span>${i + 1}. ${q.q} — <strong>${q.opts[q.a]}</strong></span></div>`;
          }).join("")}
        </div>
      </div>`;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        body.querySelector(".fg").style.strokeDashoffset = C * (1 - score / 10);
      })
    );
    setTimeout(() => FX.confetti(score >= 5 ? 160 : 90), 400);
    try {
      localStorage.setItem("hyd-quiz-result", JSON.stringify({ score, level: level.en, at: Date.now() }));
    } catch (e) {}
  }

  body.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.matches("[data-q-start]")) { idx = 0; answers = []; renderQuestion(); }
    else if (t.matches("[data-q-opt]")) choose(+t.dataset.qOpt);
    else if (t.matches("[data-q-next]")) next();
    else if (t.matches("[data-q-restart]")) renderIntro();
    else if (t.matches("[data-q-book]")) FX.toast("Demo: aqui abriria o WhatsApp com o resultado do teste 💬");
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-quiz]")) { e.preventDefault(); open(); }
    if (e.target.closest("[data-close-quiz]")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") close();
    const opts = body.querySelectorAll(".q-opt:not(:disabled)");
    const k = e.key.toUpperCase();
    if (opts.length && "ABCD1234".includes(k) && k.length === 1) {
      const i = "ABCD".includes(k) ? "ABCD".indexOf(k) : +k - 1;
      if (opts[i]) choose(i);
    }
  });

  // open directly via URL: index.html#teste
  if (location.hash === "#teste") setTimeout(open, 400);
})();
