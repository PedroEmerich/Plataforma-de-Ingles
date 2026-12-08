/* ==========================================================
   Plataforma How You Doing? — front-end demo
   Perfis: admin, professora, aluno. Dados em localStorage.
   ========================================================== */
(function () {
  "use strict";

  const STORE = "hyd-demo-v3";
  const SESSION = "hyd-session";
  const DAY = 864e5;
  const root = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");

  /* ---------------- constants ---------------- */
  const LEVELS = {
    basic: { label: "Basic", cefr: "A1–A2" },
    intermediate: { label: "Intermediate", cefr: "B1–B2" },
    advanced: { label: "Advanced", cefr: "C1–C2" },
  };
  const TYPES = {
    exercicio: { label: "Exercício", emoji: "✏️" },
    listening: { label: "Listening", emoji: "🎧" },
    speaking: { label: "Speaking", emoji: "🎙️" },
    writing: { label: "Writing", emoji: "📝" },
    leitura: { label: "Leitura", emoji: "📖" },
    traducao: { label: "Tradução", emoji: "🔁" },
    video: { label: "Vídeo + resumo", emoji: "🎬" },
  };
  const RESP = {
    texto: { label: "Texto", emoji: "✍️" },
    audio: { label: "Áudio", emoji: "🎙️" },
    arquivo: { label: "Arquivo / foto / vídeo", emoji: "📎" },
    link: { label: "Link", emoji: "🔗" },
  };
  const MAX_FILE = 50 * 1024 * 1024;
  const ACCEPT = ".pdf,.doc,.docx,.odt,.txt,.ppt,.pptx,.xls,.xlsx,image/*,video/*,audio/*";
  const ROLE_LABEL = { admin: "Administrador", teacher: "Professora", student: "Aluno" };
  const REACTIONS = ["❤️", "🔥", "👏", "😂"];
  const YEARS = [2026, 2027, 2028];

  const ICONS = {
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
    play: '<path d="M7 5v14l12-7z"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
    camera: '<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"/>',
    palette: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="16" cy="10" r="1.2"/><path d="M12 21a3 3 0 0 1 0-6h2a3 3 0 0 0 3-3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6"/><path d="M16 4a4 4 0 0 1 0 8M22 21c0-3-2-5-4-5.5"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2M9 11h6M9 15h4"/>',
    megaphone: '<path d="M3 10v4h4l6 5V5L7 10z"/><path d="M17 8a5 5 0 0 1 0 8M20 5a9 9 0 0 1 0 14"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    log: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    logout: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    pin: '<path d="M12 17v5M8 3h8l-1 7 3 3H6l3-3z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    send: '<path d="m22 2-11 11M22 2l-7 20-4-9-9-4z"/>',
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    fire: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-6 6-6 10-1-1-2-2-2-4-1 2-1 4-1 6 0 4 3 7 7 7z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    swap: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H3v2a4 4 0 0 0 4 4M17 6h4v2a4 4 0 0 1-4 4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    clip: '<path d="m21 11-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6L15 6.6"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>',
    link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    star: '<path d="m12 3 2.7 5.6 6.3.9-4.5 4.4 1 6.1L12 17l-5.5 3 1-6.1L3 9.5l6.3-.9z"/>',
  };
  const icon = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || ""}</svg>`;

  /* ---------------- utils ---------------- */
  const uid = (p = "id") => p + "-" + Math.random().toString(36).slice(2, 9);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nl2br = (s) => esc(s).replace(/\n/g, "<br/>");
  const first = (n) => String(n).split(" ")[0];
  const initials = (n) => String(n).split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const startOfDay = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const fmtDate = (t) => new Date(t).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }).replace(".", "");
  const fmtDateTime = (t) => new Date(t).toLocaleString("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).replace(".", "");
  function rel(t) {
    const diff = Date.now() - t;
    const m = Math.round(diff / 60000);
    if (m < 1) return "agora";
    if (m < 60) return `há ${m} min`;
    const h = Math.round(m / 60);
    if (h < 24) return `há ${h} h`;
    const d = Math.round(h / 24);
    if (d < 30) return `há ${d} dia${d > 1 ? "s" : ""}`;
    return fmtDate(t);
  }
  function dueLabel(t) {
    const days = Math.round((startOfDay(t) - startOfDay(Date.now())) / DAY);
    if (days === 0) return { text: "Hoje", cls: "warn" };
    if (days === 1) return { text: "Amanhã", cls: "warn" };
    if (days > 1) return { text: `em ${days} dias`, cls: "" };
    return { text: `encerrada há ${-days} dia${days < -1 ? "s" : ""}`, cls: "late" };
  }
  function greeting() {
    const h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  }
  const todayLabel = () => new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });

  /* ---------------- files (IndexedDB) ---------------- */
  const IDB = (() => {
    let dbp;
    const open = () =>
      (dbp ||= new Promise((res, rej) => {
        const r = indexedDB.open("hyd-files", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("files");
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      }));
    const run = async (mode, fn) => {
      const d = await open();
      return new Promise((res, rej) => {
        const t = d.transaction("files", mode);
        const req = fn(t.objectStore("files"));
        t.oncomplete = () => res(req && req.result);
        t.onerror = () => rej(t.error);
      });
    };
    return {
      put: (id, blob) => run("readwrite", (st) => st.put(blob, id)),
      get: (id) => run("readonly", (st) => st.get(id)),
      del: (id) => run("readwrite", (st) => st.delete(id)),
      clear: () => run("readwrite", (st) => st.clear()),
    };
  })();
  const urlCache = new Map();
  async function fileURL(id) {
    if (urlCache.has(id)) return urlCache.get(id);
    try {
      const blob = await IDB.get(id);
      if (!blob) return null;
      const u = URL.createObjectURL(blob);
      urlCache.set(id, u);
      return u;
    } catch (e) { return null; }
  }
  function kindOf(mime = "", name = "") {
    if (mime.startsWith("image/")) return "image";
    if (mime.startsWith("video/")) return "video";
    if (mime.startsWith("audio/")) return "audio";
    if (mime === "application/pdf" || /\.pdf$/i.test(name)) return "pdf";
    if (/word|officedocument|opendocument|msword|powerpoint|excel|text\//.test(mime) || /\.(docx?|odt|txt|pptx?|xlsx?)$/i.test(name)) return "doc";
    return "file";
  }
  const KIND_EMOJI = { image: "🖼️", video: "🎬", audio: "🎙️", pdf: "📄", doc: "📝", file: "📎", link: "🔗" };
  const fmtSize = (b) => (b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB");
  const safeUrl = (u) => (/^https?:\/\//i.test(u) ? u : "#");

  function attView(a) {
    const name = esc(a.name);
    if (a.kind === "link") return `<a class="att att--link" href="${esc(safeUrl(a.url))}" target="_blank" rel="noopener">${icon("link")}<span><b>${name}</b><small>${esc(a.url.replace(/^https?:\/\//, "").slice(0, 48))}</small></span></a>`;
    if (a.kind === "image") return `<a class="att att--image" data-att-href="${a.id}" target="_blank" title="${name}"><img data-att-src="${a.id}" alt="${name}" /><span>${name}</span></a>`;
    if (a.kind === "video") return `<div class="att att--video"><video controls preload="metadata" data-att-src="${a.id}"></video><span>🎬 ${name}</span></div>`;
    if (a.kind === "audio") return `<div class="att att--audio"><span>🎙️ ${name}</span><audio controls preload="metadata" data-att-src="${a.id}"></audio></div>`;
    return `<a class="att att--file" data-att-href="${a.id}" download="${name}" target="_blank"><span class="att__ic">${KIND_EMOJI[a.kind] || "📎"}</span><span><b>${name}</b><small>${a.kind.toUpperCase()} · ${fmtSize(a.size || 0)}</small></span></a>`;
  }
  const attList = (list = []) => (list.length ? `<div class="atts">${list.map(attView).join("")}</div>` : "");
  const respChips = (resp = []) => (resp.length ? `<div class="resp-chips"><span class="muted small">Responder com:</span>${resp.map((r) => `<span class="tag tag--soft">${RESP[r].emoji} ${RESP[r].label}</span>`).join("")}</div>` : "");

  async function hydrate(scope = document) {
    for (const el of scope.querySelectorAll("[data-att-src], [data-att-href]")) {
      const id = el.dataset.attSrc || el.dataset.attHref;
      const u = await fileURL(id);
      if (!u) { el.closest(".att")?.classList.add("is-missing"); continue; }
      if (el.dataset.attSrc) el.src = u; else el.href = u;
    }
  }

  // minimal PDF generator for demo seed files
  function makePdf(title, lines) {
    const content = ["BT", "/F1 22 Tf", "50 780 Td", `(${title}) Tj`, "/F1 12 Tf", ...lines.flatMap((l) => ["0 -26 Td", `(${l}) Tj`]), "ET"].join("\n");
    const objs = [
      "<< /Type /Catalog /Pages 2 0 R >>",
      "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
      `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    ];
    let out = "%PDF-1.4\n";
    const offs = [];
    objs.forEach((o, i) => { offs.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
    const x = out.length;
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("") +
      `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
    return new Blob([out], { type: "application/pdf" });
  }
  async function ensureSeedFiles() {
    try {
      if (await IDB.get("att-pdf-aula7")) return false;
      await IDB.put("att-pdf-aula7", makePdf("Aula 7 - Simple Past x Present Perfect", [
        "1. I ______ (be) to London twice.", "2. She ______ (go) to the beach yesterday.", "3. They ______ (live) here since 2019.",
        "4. We ______ (not / see) that movie yet.", "5. He ______ (finish) the project last week.", "", "Justifique 3 respostas. Good luck! :)",
      ]));
      await IDB.put("att-pdf-routine", makePdf("Minha rotina (traducao PT > EN)", [
        "Eu acordo as 7h e tomo cafe com minha familia.", "Depois eu vou para o trabalho de onibus.", "A noite eu gosto de assistir series e ler.",
        "", "Traduza para o ingles e grave um audio lendo a sua traducao.",
      ]));
      return true;
    } catch (e) { return false; }
  }

  /* ---------------- data ---------------- */
  function seed() {
    const now = Date.now();
    const d = (n, h = 0) => now + n * DAY + h * 3600e3;
    const users = [
      { id: "u-admin", name: "Administrador", email: "admin@howyoudoing.com", role: "admin", active: true, color: "#2a1216", joinedAt: d(-200) },
      { id: "u-teacher", name: "Rafaella", email: "rafaella@howyoudoing.com", role: "teacher", active: true, color: "#ef4550", joinedAt: d(-200) },
    ];
    const palette = ["#f7a8b8", "#ffd97a", "#ef4550", "#fdd8e0", "#ffeebf"];
    [
      ["s-lucas", "Lucas Mendes", "c-inter26", 1240, 12],
      ["s-ana", "Ana Clara", "c-inter26", 1580, 21],
      ["s-gabriel", "Gabriel Costa", "c-inter26", 720, 3],
      ["s-bia", "Beatriz Souza", "c-basic26", 410, 5],
      ["s-joao", "João Pedro", "c-basic26", 380, 0],
      ["s-davi", "Davi Martins", "c-basic26", 290, 2],
      ["s-mari", "Mariana Lima", "c-adv26", 2210, 34],
      ["s-helena", "Helena Duarte", "c-adv26", 1960, 15],
      ["s-rafael", "Rafael Alves", "c-adv26", 1120, 1],
      ["s-sofia", "Sofia Ribeiro", null, 0, 0],
    ].forEach(([id, name, classId, xp, streak], i) =>
      users.push({
        id, name, classId, xp, streak, role: "student", active: true,
        email: name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, ".") + "@email.com",
        color: palette[i % palette.length], joinedAt: d(-120 + i * 9),
      })
    );

    const classes = [
      { id: "c-basic26", name: "Basic Stars", level: "basic", year: 2026, schedule: "Seg & Qua · 18h", description: "Primeiros passos com muita conversa e vocabulário do dia a dia.", createdAt: d(-150) },
      { id: "c-inter26", name: "Intermediate Talks", level: "intermediate", year: 2026, schedule: "Ter & Qui · 19h", description: "Destravando a fala com séries, músicas e situações reais.", createdAt: d(-150) },
      { id: "c-adv26", name: "Advanced Club", level: "advanced", year: 2026, schedule: "Sex · 20h", description: "Debates, inglês profissional e refinamento de pronúncia.", createdAt: d(-150) },
      { id: "c-basic27", name: "Basic Kids", level: "basic", year: 2027, schedule: "Sáb · 10h", description: "Turma infantil 2027 — inglês com jogos e música.", createdAt: d(-6) },
    ];

    const sub = (studentId, at, answer, grade = null, feedback = "", attachments = []) => ({ studentId, at: d(at, -3), answer, grade, feedback, attachments });
    const activities = [
      { id: "a-routine", classId: "c-inter26", title: "Tradução: minha rotina (PT → EN)", type: "traducao", due: d(2, 2), points: 15, createdAt: d(-0.1),
        response: ["audio", "texto"],
        attachments: [{ id: "att-pdf-routine", kind: "pdf", name: "minha-rotina-PT.pdf", size: 1200, mime: "application/pdf" }],
        description: "Leia o texto em português do PDF anexo, traduza para o inglês e grave um áudio lendo a sua tradução. 🎙️\n\nDica: use o Simple Present e os advérbios de frequência que vimos na aula!",
        submissions: [] },
      { id: "a-ted", classId: "c-adv26", title: "Vídeo: How to learn any language", type: "video", due: d(5), points: 10, createdAt: d(-0.4),
        response: ["texto", "arquivo"],
        attachments: [{ id: "att-link-ted", kind: "link", name: "TED-Ed no YouTube", url: "https://www.youtube.com/results?search_query=ted+how+to+learn+any+language" }],
        description: "Assista ao vídeo do link e escreva um resumo de 150 palavras em inglês. Se preferir, mande o resumo em foto do caderno ou em PDF.",
        submissions: [] },
      { id: "a-friends", classId: "c-inter26", title: "Listening: Friends S01E01", type: "listening", due: d(1, 3), points: 10, createdAt: d(-2),
        response: ["texto"],
        attachments: [{ id: "att-link-friends", kind: "link", name: "Cena de Friends (YouTube)", url: "https://www.youtube.com/results?search_query=friends+s01e01+how+you+doin" }],
        description: "Assista à primeira cena do episódio (até 5:30) sem legenda.\n\n1. Anote 5 expressões que você ouviu.\n2. O que significa “How you doin'?” no contexto do Joey?\n3. Escreva 3 frases usando as expressões.",
        submissions: [sub("s-ana", -0.3, "1. Expressions I heard:\n- \"There's nothing to tell!\"\n- \"Come on, you're going out with the guy!\"\n- \"Let's go!\"\n- \"I just feel like someone reached down my throat...\"\n- \"Welcome back to the world!\"\n\n2. \"How you doin'?\" is Joey's pick-up line. He says it with a special voice when he is flirting with a girl. It is not a real question about how the person is, it's a joke to show he is interested. 😂\n\n3. My sentences:\n- There's nothing to tell, we are just friends!\n- Come on, you can do it!\n- Welcome back to the world, I missed you!")] },
      { id: "a-past", classId: "c-inter26", title: "Simple Past vs Present Perfect", type: "exercicio", due: d(-2), points: 10, createdAt: d(-9),
        response: ["texto", "arquivo"],
        attachments: [{ id: "att-pdf-aula7", kind: "pdf", name: "exercicios-aula-7.pdf", size: 1400, mime: "application/pdf" }],
        description: "Complete as 15 frases do material da aula 7 escolhendo entre Simple Past e Present Perfect. Justifique 3 delas.",
        submissions: [
          sub("s-lucas", -3, "1. have been\n2. went\n3. has lived\n4. saw\n5. have never eaten\n6. finished\n7. has already left\n8. bought\n9. have known\n10. visited\n11. has worked since 2019\n12. didn't call\n13. have you ever been\n14. lost\n15. hasn't arrived yet\n\nJustificativas:\n- 2: \"yesterday\" é tempo terminado, então Simple Past.\n- 9: começou no passado e continua até hoje (Present Perfect).\n- 13: experiência de vida, sem tempo definido.", 9, "Muito bom, Lucas! Só cuidado com o 'since' na frase 11 ✨"),
          sub("s-ana", -4, "1. have been\n2. went\n3. has lived\n4. saw\n5. have never eaten\n6. finished\n7. has already left\n8. bought\n9. have known\n10. visited\n11. has worked\n12. didn't call\n13. have you ever been\n14. lost\n15. hasn't arrived yet\n\nJustificativas:\n- 4: \"last week\" marca o tempo terminado.\n- 7: \"already\" pede Present Perfect.\n- 15: \"yet\" em frase negativa → Present Perfect.", 10, "Perfect! 💯"),
          sub("s-gabriel", -2.1, "1. was\n2. went\n3. lived\n4. saw\n5. never ate\n6. finished\n7. already left\n8. bought\n9. knew\n10. visited\n11. worked\n12. didn't call\n13. did you ever go\n14. lost\n15. didn't arrive\n\nJustificativas:\n- 2: aconteceu ontem.\n- 5: acho que é passado porque é algo que não aconteceu.\n- 13: é uma pergunta sobre o passado."),
        ] },
      { id: "a-thanks", classId: "c-inter26", title: "Thanksgiving: 5 things you should know", type: "leitura", due: d(4), points: 5, createdAt: d(-1),
        description: "Leia o post sobre Thanksgiving e responda: qual tradição você achou mais curiosa e por quê? (mínimo 5 linhas, em inglês)",
        submissions: [] },
      { id: "a-intro", classId: "c-basic26", title: "Introduce yourself (áudio)", type: "speaking", due: d(2), points: 10, createdAt: d(-3),
        response: ["audio"],
        description: "Grave um áudio de até 1 minuto se apresentando: nome, idade, cidade, hobbies e por que quer aprender inglês. Use o botão “Gravar áudio” na entrega!",
        submissions: [sub("s-bia", -0.5, "Hi teacher! Mandei pelo link do Drive 😊", null, "", [{ id: "att-link-bia", kind: "link", name: "Áudio da Beatriz (Drive)", url: "https://drive.google.com/" }])] },
      { id: "a-numbers", classId: "c-basic26", title: "Numbers & colors", type: "exercicio", due: d(-5), points: 10, createdAt: d(-12),
        description: "Exercícios 1 a 4 da apostila: números de 1 a 100 e cores.",
        submissions: [sub("s-joao", -6, "Done! ex 1-4", 8, "Good job! Revise 'thirteen' x 'thirty' 😉"), sub("s-davi", -5.5, "ex 1 a 4 feitos", 7, "Nice! Vamos praticar os números de 40 a 90.")] },
      { id: "a-debate", classId: "c-adv26", title: "Debate: Social media & teens", type: "writing", due: d(3), points: 15, createdAt: d(-2),
        description: "Write a 250-word opinion essay: Should social media be banned for under-16s? Use at least 4 linking words.",
        submissions: [sub("s-mari", -0.2, "In recent years, the debate over whether social media should be banned for teenagers under 16 has become more intense. In my opinion, a total ban is not the best solution, although some limits are necessary.\n\nFirst of all, social media can be harmful. Many studies show that teens who spend hours on Instagram or TikTok feel more anxious and compare themselves with unrealistic images. Moreover, there is cyberbullying, which can be very dangerous.\n\nHowever, banning it completely would not work. Teenagers would simply lie about their age, and they would lose the positive side: talking to friends, learning new things and even practising English, like I do!\n\nTherefore, I believe the solution is education and control. Parents and schools should teach teens how to use these apps in a healthy way, and companies should create stricter rules for young users.\n\nIn conclusion, social media is a tool. Instead of banning it, we should teach young people to use it wisely.")] },
      { id: "a-come", classId: "c-adv26", title: "Phrasal verbs with “come”", type: "exercicio", due: d(-1), points: 10, createdAt: d(-7),
        description: "Use come up with, come across, come down with, come over e come along em frases sobre a sua semana.",
        submissions: [sub("s-helena", -2, "- I came across an old friend at the supermarket on Monday, I hadn't seen her in years!\n- On Tuesday I came up with a great idea for my sister's birthday party.\n- Unfortunately, I came down with a cold on Wednesday and stayed home.\n- My cousins came over on Friday night to watch a movie.\n- On Saturday I went to the beach and my best friend came along.", 10, "Brilliant! 🌟"), sub("s-rafael", -1.2, "- I came up with a new idea for my project at work.\n- I came across a very interesting video about space on YouTube.\n- My brother came down with flu, so I took care of him.\n- Some friends came over to my house on Saturday to play video games.\n- I went to the gym and my neighbour came along with me.")] },
    ];

    const reacts = (o) => Object.fromEntries(REACTIONS.map((r) => [r, o[r] || []]));
    const posts = [
      { id: "p-welcome", authorId: "u-teacher", classId: null, pinned: true, createdAt: d(-10),
        body: "Welcome to our new platform! ✨\n\nAqui vocês vão encontrar todas as atividades, avisos e o progresso de vocês. Qualquer dúvida, é só chamar. Let's do this! 💛",
        reactions: reacts({ "❤️": ["s-lucas", "s-ana", "s-mari", "s-bia"], "🔥": ["s-gabriel", "s-helena"] }),
        comments: [{ id: "cm1", authorId: "s-ana", body: "Amei!! 😍", at: d(-9.8) }, { id: "cm2", authorId: "s-mari", body: "So cool, teacher!", at: d(-9.5) }] },
      { id: "p-2027", authorId: "u-teacher", classId: null, pinned: false, createdAt: d(-1, -5),
        body: "📣 Matrículas para as turmas 2027 abertas! Indique um amigo e ganhe 10% de desconto na próxima mensalidade.",
        reactions: reacts({ "👏": ["s-lucas", "s-rafael"], "❤️": ["s-davi"] }), comments: [] },
      { id: "p-thanks", authorId: "u-teacher", classId: null, pinned: false, createdAt: d(-1, -8),
        body: "🦃 Happy Thanksgiving! Postei uma leitura com 5 coisas que você precisa saber sobre o feriado. Corre lá em Atividades!",
        reactions: reacts({ "🔥": ["s-ana", "s-lucas"], "😂": ["s-gabriel"] }),
        comments: [{ id: "cm3", authorId: "s-lucas", body: "Não sabia do perdão do peru 😂", at: d(-0.8) }] },
      { id: "p-inter", authorId: "u-teacher", classId: "c-inter26", pinned: false, createdAt: d(-0.2),
        body: "Intermediate Talks: a aula de quinta foi remarcada para sexta, 19h, ok? Same link! 💻",
        reactions: reacts({ "👏": ["s-ana"] }), comments: [] },
      { id: "p-adv", authorId: "u-teacher", classId: "c-adv26", pinned: false, createdAt: d(-2),
        body: "The debate topic is up! Preparem argumentos dos dois lados — vamos sortear na hora quem defende o quê. 😈",
        reactions: reacts({ "🔥": ["s-mari", "s-helena", "s-rafael"] }), comments: [] },
    ];

    const logs = [
      { id: uid("l"), at: d(-0.2), userId: "u-teacher", text: "publicou um aviso em Intermediate Talks" },
      { id: uid("l"), at: d(-0.2, -1), userId: "s-mari", text: "entregou “Debate: Social media & teens”" },
      { id: uid("l"), at: d(-0.3), userId: "s-ana", text: "entregou “Listening: Friends S01E01”" },
      { id: uid("l"), at: d(-0.5), userId: "s-bia", text: "entregou “Introduce yourself (áudio)”" },
      { id: uid("l"), at: d(-1), userId: "u-teacher", text: "criou a atividade “Thanksgiving: 5 things you should know”" },
      { id: uid("l"), at: d(-2), userId: "u-teacher", text: "criou a atividade “Listening: Friends S01E01”" },
      { id: uid("l"), at: d(-6), userId: "u-teacher", text: "criou a turma “Basic Kids” (2027)" },
      { id: uid("l"), at: d(-7), userId: "u-admin", text: "cadastrou a aluna Sofia Ribeiro" },
    ];

    activities.forEach((a) => { a.attachments ||= []; a.response ||= ["texto"]; });
    users.forEach((u) => { u.password = u.id === "s-sofia" ? null : "demo1234"; u.prefs = {}; });
    return { v: 3, users, classes, activities, posts, logs, settings: { schoolName: "English with Rafaella", whatsapp: "(11) 99999-0000", allowComments: true } };
  }

  let db = load();
  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(STORE));
      if (d && d.v === 3) {
        // respostas do demo antigo vinham cortadas com "..." → troca pela versão completa
        const fresh = seed();
        d.activities.forEach((a) => {
          const fa = fresh.activities.find((x) => x.id === a.id);
          a.submissions.forEach((sb) => {
            const fs = fa && fa.submissions.find((x) => x.studentId === sb.studentId);
            if (fs && /\.\.\.\s*$|\/ \.\.\./.test(sb.answer || "") && fs.answer.length > sb.answer.length) sb.answer = fs.answer;
          });
        });
        persist(d);
        return d;
      }
    } catch (e) {}
    const s = seed();
    persist(s);
    return s;
  }
  function persist(d = db) {
    try { localStorage.setItem(STORE, JSON.stringify(d)); } catch (e) {}
  }
  let session = (() => { try { return JSON.parse(localStorage.getItem(SESSION)) || {}; } catch (e) { return {}; } })();
  const saveSession = () => { try { localStorage.setItem(SESSION, JSON.stringify(session)); } catch (e) {} };

  const user = (id) => db.users.find((u) => u.id === id) || { name: "Usuário removido", color: "#ccc", role: "student" };
  const cls = (id) => db.classes.find((c) => c.id === id);
  const activity = (id) => db.activities.find((a) => a.id === id);
  const studentsOf = (classId) => db.users.filter((u) => u.role === "student" && u.classId === classId);
  const actualUser = () => db.users.find((u) => u.id === session.userId);
  const me = () => db.users.find((u) => u.id === (session.viewAs || session.userId));
  function log(text, who) {
    db.logs.unshift({ id: uid("l"), at: Date.now(), userId: who || (me() || {}).id, text });
    db.logs = db.logs.slice(0, 200);
  }
  function commit() { persist(); render(); }

  /* ---------------- ui state ---------------- */
  const ui = { year: "all", level: "all", actClass: "all", actTab: "pending", feed: "all", role: "all", q: "" };

  /* ---------------- components ---------------- */
  const avatar = (u, size = "") => `<span class="av ${size} ${u.photo ? "av--photo" : ""}" style="--c:${u.color}" title="${esc(u.name)}">${u.photo ? `<img src="${esc(u.photo)}" alt="" />` : esc(initials(u.name))}</span>`;
  const levelTag = (lv) => `<span class="lvl lvl--${lv}">${LEVELS[lv].label} <small>${LEVELS[lv].cefr}</small></span>`;
  const typeTag = (t) => `<span class="tag">${TYPES[t].emoji} ${TYPES[t].label}</span>`;
  const empty = (txt, emoji = "✨") => `<div class="empty"><span>${emoji}</span><p>${txt}</p></div>`;
  const tile = (label, value, ic, tone = "") => `
    <div class="tile ${tone ? "tile--" + tone : ""}">
      <span class="tile__ic">${icon(ic)}</span>
      <strong data-num="${value}">${value}</strong>
      <span class="tile__label">${label}</span>
    </div>`;
  const pageHead = (title, sub = "", actions = "") => `
    <div class="page-head">
      <div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div>
      ${actions ? `<div class="page-head__actions">${actions}</div>` : ""}
    </div>`;
  const chips = (key, options) => `
    <div class="chips" role="tablist">
      ${options.map(([v, l]) => `<button class="chip ${String(ui[key]) === String(v) ? "is-on" : ""}" data-action="filter" data-key="${key}" data-value="${v}">${l}</button>`).join("")}
    </div>`;
  const accessTag = (u) => (u.password ? '<span class="status status--done">Ativo</span>' : '<span class="status status--review" title="Ainda não criou a senha">Aguardando 1º acesso</span>');
  const backLink = (href, label) => `<a href="${href}" class="back">${icon("back")} ${label}</a>`;

  function classCard(c) {
    const st = studentsOf(c.id);
    const acts = db.activities.filter((a) => a.classId === c.id).length;
    return `
      <article class="class-card class-card--${c.level}" data-href="#/turma/${c.id}" data-tilt="6" tabindex="0">
        <div class="class-card__top">
          ${levelTag(c.level)}
          <span class="year">${c.year}</span>
        </div>
        <h3>${esc(c.name)}</h3>
        <p class="muted small">${esc(c.description || "")}</p>
        <div class="class-card__meta">
          <span>${icon("clock")} ${esc(c.schedule)}</span>
          <span>${icon("clipboard")} ${acts} atividade${acts !== 1 ? "s" : ""}</span>
        </div>
        <div class="class-card__foot">
          <div class="stack">${st.slice(0, 5).map((u) => avatar(u, "av--sm")).join("") || '<span class="muted small">Sem alunos ainda</span>'}</div>
          <span class="small"><b>${st.length}</b> aluno${st.length !== 1 ? "s" : ""}</span>
        </div>
      </article>`;
  }

  function activityRow(a, { showClass = true } = {}) {
    const c = cls(a.classId);
    const total = c ? studentsOf(c.id).length : 0;
    const done = a.submissions.length;
    const toGrade = a.submissions.filter((s) => s.grade == null).length;
    const due = dueLabel(a.due);
    const pct = total ? Math.round((done / total) * 100) : 0;
    return `
      <article class="act-row" data-href="#/atividade/${a.id}" tabindex="0">
        <span class="act-row__emoji">${TYPES[a.type].emoji}</span>
        <div class="act-row__main">
          <b>${esc(a.title)}</b>
          <div class="act-row__meta">
            ${showClass && c ? `<span class="tag tag--soft">${esc(c.name)} · ${c.year}</span>` : ""}
            <span class="due ${due.cls}">${icon("calendar")} ${fmtDate(a.due)} · ${due.text}</span>
            ${a.attachments.length ? `<span class="tag tag--soft">📎 ${a.attachments.length}</span>` : ""}
            ${toGrade ? `<span class="tag tag--coral">${toGrade} p/ corrigir</span>` : ""}
          </div>
        </div>
        <div class="act-row__prog">
          <span class="small"><b>${done}</b>/${total} entregas</span>
          <div class="bar"><i style="width:${pct}%"></i></div>
        </div>
      </article>`;
  }

  function postCard(p, viewer) {
    const author = user(p.authorId);
    const c = p.classId ? cls(p.classId) : null;
    const canMod = viewer.role !== "student";
    return `
      <article class="post ${p.pinned ? "post--pinned" : ""}">
        <header class="post__head">
          ${avatar(author)}
          <div class="post__who">
            <b>${esc(author.name)} <span class="role-badge role-badge--${author.role}">${ROLE_LABEL[author.role]}</span></b>
            <small>${rel(p.createdAt)} · ${c ? `${esc(c.name)} ${c.year}` : "📢 Canal geral"}</small>
          </div>
          ${p.pinned ? `<span class="pin-flag">${icon("pin")} Fixado</span>` : ""}
          ${canMod ? `
            <div class="post__tools">
              <button class="icon-btn" data-action="pin-post" data-id="${p.id}" title="${p.pinned ? "Desafixar" : "Fixar"}">${icon("pin")}</button>
              <button class="icon-btn" data-action="delete-post" data-id="${p.id}" title="Excluir">${icon("trash")}</button>
            </div>` : ""}
        </header>
        <div class="post__body">${nl2br(p.body)}</div>
        <div class="post__reactions">
          ${REACTIONS.map((r) => {
            const list = p.reactions[r] || [];
            const mine = list.includes(viewer.id);
            return `<button class="react ${mine ? "is-on" : ""}" data-action="react" data-id="${p.id}" data-emoji="${r}">${r} <span>${list.length || ""}</span></button>`;
          }).join("")}
          <span class="muted small post__ccount">${p.comments.length} comentário${p.comments.length !== 1 ? "s" : ""}</span>
        </div>
        ${p.comments.length ? `<div class="comments">${p.comments.map((cm) => {
          const u = user(cm.authorId);
          return `<div class="comment">${avatar(u, "av--xs")}<div><b>${esc(u.name)}</b> <span class="muted small">${rel(cm.at)}</span><p>${nl2br(cm.body)}</p></div></div>`;
        }).join("")}</div>` : ""}
        ${db.settings.allowComments ? `
        <form class="comment-form" data-form="comment" data-id="${p.id}">
          ${avatar(viewer, "av--xs")}
          <input name="body" placeholder="Escreva um comentário..." autocomplete="off" required maxlength="500" />
          <button class="icon-btn icon-btn--coral" aria-label="Enviar">${icon("send")}</button>
        </form>` : ""}
      </article>`;
  }

  function feedView(viewer, posts, { composer = false, filters = [] } = {}) {
    const sorted = [...posts].sort((a, b) => (b.pinned - a.pinned) || (b.createdAt - a.createdAt));
    return `
      ${composer ? `
      <form class="card composer" data-form="post">
        <div class="composer__row">
          ${avatar(viewer)}
          <textarea name="body" rows="3" placeholder="Escreva um aviso para seus alunos... ✨" required maxlength="2000"></textarea>
        </div>
        <div class="composer__foot">
          <label class="field field--inline">
            <span>Publicar em</span>
            <select name="classId">
              <option value="">📢 Canal geral (todos)</option>
              ${db.classes.map((c) => `<option value="${c.id}">${esc(c.name)} · ${c.year}</option>`).join("")}
            </select>
          </label>
          <label class="check"><input type="checkbox" name="pinned" /> <span>Fixar no topo</span></label>
          <button class="btn btn--sm">${icon("send")} Publicar</button>
        </div>
      </form>` : ""}
      ${filters.length ? chips("feed", filters) : ""}
      <div class="feed">${sorted.length ? sorted.map((p) => postCard(p, viewer)).join("") : empty("Nenhum aviso por aqui ainda.", "📭")}</div>`;
  }

  /* ==========================================================
     PROFILE (all roles)
     ========================================================== */
  function profileView(m) {
    const c = cls(m.classId);
    const p = m.prefs || {};
    const seg = (key, opts, def) => `<div class="seg" role="radiogroup">${opts.map(([v, l]) => `<button type="button" role="radio" aria-checked="${(p[key] || def) === v}" class="seg__btn ${(p[key] || def) === v ? "is-on" : ""}" data-action="pref" data-key="${key}" data-value="${v}">${l}</button>`).join("")}</div>`;
    const toggle = (key, label, desc, def = true) => {
      const on = p[key] ?? def;
      return `<div class="pref-row"><div><b>${label}</b><small>${desc}</small></div><button type="button" class="switch ${on ? "is-on" : ""}" data-action="pref-toggle" data-key="${key}" aria-pressed="${on}" aria-label="${label}"><i></i></button></div>`;
    };
    const goals = ["Viagem", "Trabalho", "Intercâmbio", "Escola / provas", "Séries e música", "Por diversão"];
    return `
      ${pageHead("Meu perfil", "Sua foto, seus dados e suas preferências.")}
      <section class="profile-hero">
        <div class="profile-photo">
          ${avatar(m, "av--xl")}
          <div class="profile-photo__actions">
            <label class="btn btn--butter btn--sm">${icon("image")} Enviar foto<input type="file" accept="image/*" data-photo-input hidden /></label>
            <button class="btn btn--white btn--sm" data-action="camera">${icon("camera")} Tirar foto</button>
            ${m.photo ? `<button class="btn btn--ghost btn--sm profile-remove" data-action="remove-photo">${icon("trash")} Remover</button>` : ""}
          </div>
        </div>
        <div class="profile-info">
          <div class="profile-info__tags"><span class="role-badge role-badge--${m.role}">${ROLE_LABEL[m.role]}</span>${c ? levelTag(c.level) + `<span class="year">${esc(c.name)} · ${c.year}</span>` : ""}</div>
          <h2>${esc(m.name)}</h2>
          <ul class="profile-meta">
            <li>${icon("mail")} ${esc(m.email)}</li>
            <li>${icon("calendar")} Na plataforma desde ${fmtDate(m.joinedAt)}</li>
            ${m.role === "student" ? `<li>🔥 ${m.streak || 0} dias seguidos · ${m.xp} XP</li>` : ""}
          </ul>
        </div>
      </section>
      <div class="profile-grid">
        <form class="card form" data-form="profile">
          <div class="card__head"><h3>${icon("user")} Dados pessoais</h3></div>
          <label class="field"><span>Nome completo</span><input name="name" value="${esc(m.name)}" required maxlength="80" /></label>
          <label class="field"><span>E-mail de acesso</span><input value="${esc(m.email)}" disabled /><small class="muted">${m.role === "student" ? "Definido pela professora no cadastro." : "Usado para entrar na plataforma."}</small></label>
          <div class="form__row">
            <label class="field"><span>WhatsApp</span><input name="phone" value="${esc(m.phone || "")}" placeholder="(00) 00000-0000" inputmode="tel" /></label>
            <label class="field"><span>Data de nascimento</span><input type="date" name="birth" value="${esc(m.birth || "")}" /></label>
          </div>
          ${m.role === "student" ? `<label class="field"><span>Meu objetivo com o inglês</span><select name="goal"><option value="">Escolha...</option>${goals.map((g) => `<option ${m.goal === g ? "selected" : ""}>${g}</option>`).join("")}</select></label>` : ""}
          <label class="field"><span>Sobre mim</span><textarea name="bio" rows="3" maxlength="300" placeholder="${m.role === "student" ? "Conte um pouco sobre você... (em inglês, se quiser praticar! 😉)" : "Uma frase sobre você"}">${esc(m.bio || "")}</textarea></label>
          <div class="form__actions"><button class="btn btn--sm">Salvar dados</button></div>
        </form>
        <div class="profile-col">
          <section class="card">
            <div class="card__head"><h3>${icon("palette")} Aparência</h3></div>
            <div class="pref-block"><b>Tema</b>${seg("theme", [["light", "☀️ Claro"], ["dark", "🌙 Escuro"], ["auto", "💻 Automático"]], "light")}</div>
            <div class="pref-block"><b>Tamanho do texto</b>${seg("size", [["normal", "Normal"], ["lg", "Grande"]], "normal")}</div>
            ${toggle("motion", "Animações", "Efeitos de movimento e confete", true)}
          </section>
          <section class="card">
            <div class="card__head"><h3>${icon("bell")} Notificações</h3></div>
            ${m.role === "student" ? toggle("nDue", "Lembrete de prazos", "Aviso por e-mail 1 dia antes da entrega") + toggle("nGrade", "Correções", "Quando a teacher corrigir uma atividade") : toggle("nSub", "Novas entregas", "Quando um aluno entregar uma atividade")}
            ${toggle("nPost", "Avisos do mural", "Novos avisos no canal geral e da turma")}
            ${toggle("nWeekly", "Resumo semanal", "Um e-mail com o resumo da semana", false)}
          </section>
        </div>
        <form class="card form" data-form="password">
          <div class="card__head"><h3>${icon("lock")} Segurança</h3></div>
          <label class="field"><span>Senha atual</span><input type="password" name="current" autocomplete="current-password" required /></label>
          <div class="form__row">
            <label class="field"><span>Nova senha</span><input type="password" name="next" minlength="8" autocomplete="new-password" required /></label>
            <label class="field"><span>Confirmar nova senha</span><input type="password" name="confirm" minlength="8" autocomplete="new-password" required /></label>
          </div>
          <small class="muted">Mínimo de 8 caracteres.</small>
          <div class="form__actions"><button type="button" class="btn btn--ghost btn--sm" data-action="logout">${icon("logout")} Sair da conta</button><button class="btn btn--sm">Alterar senha</button></div>
        </form>
      </div>`;
  }

  /* ==========================================================
     TEACHER VIEWS
     ========================================================== */
  const T = {};

  T.inicio = (m) => {
    const students = db.users.filter((u) => u.role === "student" && u.active);
    const open = db.activities.filter((a) => a.due >= startOfDay(Date.now()));
    const toGrade = [];
    db.activities.forEach((a) => a.submissions.forEach((s) => s.grade == null && toGrade.push({ a, s })));
    toGrade.sort((x, y) => y.s.at - x.s.at);
    const upcoming = [...open].sort((x, y) => x.due - y.due).slice(0, 4);
    const lastPosts = [...db.posts].sort((a, b) => b.createdAt - a.createdAt).slice(0, 2);
    return `
      <section class="hello">
        <div class="hello__text">
          <p class="hello__date">${todayLabel()}</p>
          <h1>${greeting()}, ${esc(first(m.name))}! ✨</h1>
          <p>Você tem <b>${toGrade.length} entrega${toGrade.length !== 1 ? "s" : ""}</b> para corrigir e <b>${open.length} atividade${open.length !== 1 ? "s" : ""}</b> abertas.</p>
          <div class="hello__actions">
            <button class="btn btn--butter btn--sm" data-action="new-activity">${icon("plus")} Nova atividade</button>
            <button class="btn btn--white btn--sm" data-action="new-post">${icon("megaphone")} Novo aviso</button>
            <button class="btn btn--white btn--sm" data-action="new-class">${icon("layers")} Nova turma</button>
          </div>
        </div>
        <span class="hello__logo" data-logo></span>
      </section>
      <div class="tiles">
        ${tile("Alunos ativos", students.length, "users")}
        ${tile("Turmas", db.classes.length, "layers", "butter")}
        ${tile("Atividades abertas", open.length, "clipboard", "pink")}
        ${tile("Para corrigir", toGrade.length, "check", "coral")}
      </div>
      <div class="grid-2">
        <section class="card">
          <div class="card__head"><h3>Para corrigir</h3><a href="#/atividades" class="link">Ver atividades →</a></div>
          ${toGrade.length ? `<ul class="list">${toGrade.slice(0, 5).map(({ a, s }) => {
            const u = user(s.studentId);
            return `<li class="list__item" data-href="#/atividade/${a.id}">${avatar(u)}<div class="list__main"><b>${esc(u.name)}</b><small>${esc(a.title)}</small></div><span class="muted small">${rel(s.at)}</span></li>`;
          }).join("")}</ul>` : empty("Tudo corrigido! 🎉", "🏆")}
        </section>
        <section class="card">
          <div class="card__head"><h3>Próximos prazos</h3></div>
          ${upcoming.length ? `<ul class="list">${upcoming.map((a) => {
            const c = cls(a.classId);
            const due = dueLabel(a.due);
            return `<li class="list__item" data-href="#/atividade/${a.id}"><span class="emoji-box">${TYPES[a.type].emoji}</span><div class="list__main"><b>${esc(a.title)}</b><small>${c ? esc(c.name) : ""}</small></div><span class="due ${due.cls}">${due.text}</span></li>`;
          }).join("")}</ul>` : empty("Nenhum prazo próximo.")}
        </section>
      </div>
      <section class="card">
        <div class="card__head"><h3>Suas turmas</h3><a href="#/turmas" class="link">Gerenciar →</a></div>
        <div class="class-grid class-grid--compact">${db.classes.map(classCard).join("")}</div>
      </section>
      <section class="card">
        <div class="card__head"><h3>Últimos avisos</h3><a href="#/mural" class="link">Abrir mural →</a></div>
        <div class="mini-feed">${lastPosts.map((p) => `<div class="mini-post">${avatar(user(p.authorId), "av--sm")}<p>${esc(p.body.slice(0, 140))}${p.body.length > 140 ? "…" : ""}</p><span class="muted small">${rel(p.createdAt)}</span></div>`).join("")}</div>
      </section>`;
  };

  T.turmas = (m) => {
    let list = db.classes;
    if (ui.year !== "all") list = list.filter((c) => String(c.year) === String(ui.year));
    if (ui.level !== "all") list = list.filter((c) => c.level === ui.level);
    const years = [...new Set(db.classes.map((c) => c.year))].sort();
    return `
      ${pageHead("Turmas", "Organize suas turmas por nível e por ano.", `<button class="btn btn--sm" data-action="new-class">${icon("plus")} Nova turma</button>`)}
      <div class="filters">
        ${chips("year", [["all", "Todos os anos"], ...years.map((y) => [y, y])])}
        ${chips("level", [["all", "Todos os níveis"], ...Object.entries(LEVELS).map(([k, v]) => [k, v.label])])}
      </div>
      ${list.length ? `<div class="class-grid">${list.map(classCard).join("")}</div>` : empty("Nenhuma turma com esses filtros.", "🔍")}`;
  };

  T.turma = (m, id) => {
    const c = cls(id);
    if (!c) return empty("Turma não encontrada.", "😕");
    const st = studentsOf(c.id);
    const acts = db.activities.filter((a) => a.classId === c.id).sort((a, b) => b.due - a.due);
    const posts = db.posts.filter((p) => p.classId === c.id);
    return `
      ${backLink("#/turmas", "Turmas")}
      <section class="class-hero class-hero--${c.level}">
        <div>
          <div class="class-hero__tags">${levelTag(c.level)}<span class="year">${c.year}</span></div>
          <h1>${esc(c.name)}</h1>
          <p>${esc(c.description || "")}</p>
          <div class="class-hero__meta"><span>${icon("clock")} ${esc(c.schedule)}</span><span>${icon("users")} ${st.length} alunos</span><span>${icon("clipboard")} ${acts.length} atividades</span></div>
        </div>
        <div class="class-hero__actions">
          <button class="btn btn--sm" data-action="new-activity" data-class="${c.id}">${icon("plus")} Atividade</button>
          <button class="btn btn--white btn--sm" data-action="new-post" data-class="${c.id}">${icon("megaphone")} Aviso</button>
          <button class="btn btn--white btn--sm" data-action="edit-class" data-id="${c.id}">Editar</button>
          <button class="btn btn--ghost btn--sm" data-action="delete-class" data-id="${c.id}">${icon("trash")}</button>
        </div>
      </section>
      <div class="grid-2 grid-2--wide">
        <section class="card">
          <div class="card__head"><h3>Atividades da turma</h3></div>
          ${acts.length ? `<div class="act-list">${acts.map((a) => activityRow(a, { showClass: false })).join("")}</div>` : empty("Nenhuma atividade ainda.", "📝")}
          <h3 class="sub-title">Avisos da turma</h3>
          ${posts.length ? `<div class="mini-feed">${posts.map((p) => `<div class="mini-post">${avatar(user(p.authorId), "av--sm")}<p>${esc(p.body)}</p><span class="muted small">${rel(p.createdAt)}</span></div>`).join("")}</div>` : empty("Sem avisos específicos.", "📭")}
        </section>
        <section class="card">
          <div class="card__head"><h3>Alunos (${st.length})</h3><button class="btn btn--white btn--sm" data-action="add-student" data-class="${c.id}">${icon("plus")} Adicionar</button></div>
          ${st.length ? `<ul class="list">${st.map((u) => {
            const delivered = db.activities.filter((a) => a.classId === c.id && a.submissions.some((s) => s.studentId === u.id)).length;
            return `<li class="list__item">${avatar(u)}<div class="list__main"><b>${esc(u.name)}</b><small>${delivered}/${acts.length} entregas · ${u.xp} XP</small></div>
              <button class="icon-btn" data-action="remove-from-class" data-user="${u.id}" title="Remover da turma">${icon("x")}</button></li>`;
          }).join("")}</ul>` : empty("Turma vazia. Adicione alunos!", "👋")}
        </section>
      </div>`;
  };

  T.atividades = (m) => {
    let list = [...db.activities].sort((a, b) => b.createdAt - a.createdAt);
    if (ui.actClass !== "all") list = list.filter((a) => a.classId === ui.actClass);
    return `
      ${pageHead("Atividades", "Crie, acompanhe entregas e corrija.", `<button class="btn btn--sm" data-action="new-activity">${icon("plus")} Nova atividade</button>`)}
      ${chips("actClass", [["all", "Todas as turmas"], ...db.classes.map((c) => [c.id, `${c.name} · ${c.year}`])])}
      ${list.length ? `<div class="act-list">${list.map((a) => activityRow(a)).join("")}</div>` : empty("Nenhuma atividade nesta turma.", "📝")}`;
  };

  T.atividade = (m, id) => {
    const a = activity(id);
    if (!a) return empty("Atividade não encontrada.", "😕");
    const c = cls(a.classId);
    const st = c ? studentsOf(c.id) : [];
    const due = dueLabel(a.due);
    const graded = a.submissions.filter((s) => s.grade != null);
    const avg = graded.length ? (graded.reduce((s, x) => s + x.grade, 0) / graded.length).toFixed(1) : "—";
    return `
      ${backLink("#/atividades", "Atividades")}
      <section class="card act-detail">
        <div class="act-detail__head">
          <span class="act-row__emoji act-row__emoji--lg">${TYPES[a.type].emoji}</span>
          <div>
            <div class="act-detail__tags">${typeTag(a.type)}${c ? `<span class="tag tag--soft">${esc(c.name)} · ${c.year}</span>` : ""}<span class="due ${due.cls}">${icon("calendar")} ${fmtDate(a.due)} · ${due.text}</span></div>
            <h1>${esc(a.title)}</h1>
          </div>
          <button class="btn btn--ghost btn--sm" data-action="delete-activity" data-id="${a.id}">${icon("trash")} Excluir</button>
        </div>
        <div class="act-detail__desc">${nl2br(a.description)}</div>
        ${a.attachments.length ? `<h3 class="sub-title">Materiais anexados</h3>${attList(a.attachments)}` : ""}
        <div style="margin-top:14px">${respChips(a.response)}</div>
        <div class="tiles tiles--3">
          ${tile("Entregas", `${a.submissions.length}/${st.length}`, "check")}
          ${tile("Corrigidas", graded.length, "star", "butter")}
          ${tile("Média", avg, "trophy", "pink")}
        </div>
      </section>
      <section class="card">
        <div class="card__head"><h3>Entregas dos alunos</h3></div>
        ${st.length ? `<div class="subs">${st.map((u) => {
          const s = a.submissions.find((x) => x.studentId === u.id);
          if (!s) return `<div class="sub sub--pending">${avatar(u)}<div class="sub__main"><b>${esc(u.name)}</b><small>Ainda não entregou</small></div><span class="status status--pending">Pendente</span></div>`;
          return reviewCard(a, u, s);
        }).join("")}</div>` : empty("Esta turma não tem alunos.", "👋")}
      </section>`;
  };

  const QUICK_FB = ["Excelente! 🌟", "Muito bom, continue assim! 💪", "Ótima pronúncia! 🎙️", "Revise a gramática da aula 😉", "Cuidado com a ortografia ✍️", "Faltou desenvolver mais a resposta"];
  function reviewCard(a, u, s) {
    const done = s.grade != null;
    const onTime = s.at <= a.due;
    const words = (s.answer || "").trim().split(/\s+/).filter(Boolean).length;
    const xp = (g) => Math.round(g * 5) + (g === 10 ? 25 : 0);
    return `
      <article class="sub sub--review ${done ? "is-graded" : ""}">
        <header class="sub__head">
          ${avatar(u)}
          <div class="sub__main"><b>${esc(u.name)}</b><small>Entregue ${rel(s.at)} · <span class="${onTime ? "ok" : "late"}">${onTime ? "no prazo" : "com atraso"}</span></small></div>
          <span class="status ${done ? "status--done" : "status--review"}">${done ? `Nota ${s.grade}` : "Para corrigir"}</span>
        </header>
        <div class="review">
          <div class="review__answer">
            <div class="review__label"><span>${icon("edit")} Resposta do aluno</span>${words ? `<small>${words} palavras</small>` : ""}</div>
            ${s.answer ? `<div class="sub__answer">${esc(s.answer)}</div>` : '<p class="muted small">Sem texto — veja os anexos abaixo.</p>'}
            ${s.attachments && s.attachments.length ? `<div class="review__label review__label--sm"><span>${icon("clip")} Anexos</span></div>${attList(s.attachments)}` : ""}
          </div>
          <form class="grade-box" data-form="grade" data-id="${a.id}" data-user="${u.id}">
            <div class="review__label"><span>${icon("star")} ${done ? "Correção enviada" : "Sua correção"}</span></div>
            <div class="grade-box__score">
              <label class="grade-box__input"><input type="number" name="grade" min="0" max="10" step="0.5" value="${s.grade ?? ""}" placeholder="–" required aria-label="Nota de 0 a 10" /><span>/10</span></label>
              <div class="score-pick" role="group" aria-label="Nota rápida">${[5, 6, 7, 8, 9, 10].map((g) => `<button type="button" class="${s.grade === g ? "on" : ""}" data-action="pick-grade" data-g="${g}">${g}</button>`).join("")}</div>
            </div>
            <label class="field"><span>Feedback para ${esc(first(u.name))}</span><textarea name="feedback" rows="4" placeholder="Comente o que ficou bom e o que dá pra melhorar ✨">${esc(s.feedback)}</textarea></label>
            <div class="fb-chips">${QUICK_FB.map((t) => `<button type="button" class="chip" data-action="fb-chip" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>
            <div class="grade-box__foot">
              <small class="muted" data-xp-hint>${done ? "Já corrigida — você pode ajustar a nota ou o feedback." : s.grade != null ? "" : "O aluno ganha XP quando você envia a nota."}</small>
              <button class="btn btn--sm ${done ? "btn--white" : ""}">${icon("check")} ${done ? "Atualizar correção" : "Enviar correção"}</button>
            </div>
          </form>
        </div>
      </article>`;
  }

  T.mural = (m) => {
    let posts = db.posts;
    if (ui.feed === "general") posts = posts.filter((p) => !p.classId);
    else if (ui.feed !== "all") posts = posts.filter((p) => p.classId === ui.feed);
    return `
      ${pageHead("Mural de avisos", "Comunique-se com todos os alunos ou com uma turma específica.")}
      <div class="with-aside with-aside--solo">
        <div class="with-aside__main">${feedView(m, posts, { composer: true, filters: [["all", "Tudo"], ["general", "📢 Canal geral"], ...db.classes.map((c) => [c.id, c.name])] })}</div>
      </div>`;
  };

  const studentStats = (u) => ({
    delivered: db.activities.filter((a) => a.submissions.some((s) => s.studentId === u.id)).length,
    total: db.activities.filter((a) => a.classId === u.classId).length,
  });
  const activeTag = (u) => (u.active ? '<span class="status status--done">Ativo</span>' : '<span class="status status--pending">Inativo</span>');

  T.alunos = (m) => {
    const q = ui.q.trim().toLowerCase();
    const list = db.users.filter((u) => u.role === "student" && (!q || u.name.toLowerCase().includes(q) || u.email.includes(q)));
    return `
      ${pageHead("Alunos", `${list.length} aluno${list.length !== 1 ? "s" : ""} cadastrados`, `<button class="btn btn--sm" data-action="add-student">${icon("plus")} Novo aluno</button>`)}
      <div class="search">${icon("search")}<input data-input="q" value="${esc(ui.q)}" placeholder="Buscar por nome ou e-mail..." /></div>
      <div class="card card--flush">
        <div class="table-wrap">
          <table class="table table--students">
            <thead><tr><th>Aluno</th><th>Turma</th><th>Acesso</th><th>Status</th><th>XP</th><th>Sequência</th><th>Entregas</th><th class="t-right">Ações</th></tr></thead>
            <tbody>
              ${list.map((u) => {
                const c = cls(u.classId);
                const st = studentStats(u);
                return `<tr class="is-link ${u.active ? "" : "is-off"}" data-action="student-detail" data-id="${u.id}" tabindex="0">
                  <td><div class="cell-user">${avatar(u, "av--sm")}<div><b>${esc(u.name)}</b><small>${esc(u.email)}</small></div><span class="cell-chev">${icon("chevron")}</span></div></td>
                  <td>${c ? `<span class="class-pill class-pill--${c.level}">${esc(c.name)}</span>` : '<span class="muted">Sem turma</span>'}</td>
                  <td>${accessTag(u)}</td>
                  <td>${activeTag(u)}</td>
                  <td><b>${u.xp}</b></td>
                  <td>${u.streak ? `🔥 ${u.streak} dias` : '<span class="muted">—</span>'}</td>
                  <td>${st.delivered}/${st.total}</td>
                  <td><div class="row-actions">
                    ${u.active
                      ? `<button class="icon-btn" data-action="toggle-student" data-id="${u.id}" title="Inativar">${icon("pause")}</button>
                    <button class="icon-btn" data-action="edit-student" data-id="${u.id}" title="Editar">${icon("edit")}</button>`
                      : `<button class="icon-btn" data-action="toggle-student" data-id="${u.id}" title="Reativar">${icon("play")}</button>
                    <button class="icon-btn icon-btn--danger" data-action="delete-student" data-id="${u.id}" title="Excluir">${icon("trash")}</button>`}
                  </div></td>
                </tr>`;
              }).join("") || `<tr><td colspan="8">${empty("Nenhum aluno encontrado.", "🔍")}</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>`;
  };

  function studentDetail(u) {
    const c = cls(u.classId);
    const st = studentStats(u);
    const row = (label, val) => `<div class="info-item"><small>${label}</small><span>${val}</span></div>`;
    return `
      <div class="sd-head">${avatar(u, "av--lg")}<div><h3>${esc(u.name)}</h3><p class="muted">${esc(u.email)}</p></div></div>
      <div class="info-grid">
        ${row("Turma", c ? `${esc(c.name)} · ${c.year}` : '<span class="muted">Sem turma</span>')}
        ${row("Nível", c ? levelTag(c.level) : '<span class="muted">—</span>')}
        ${row("Acesso", accessTag(u))}
        ${row("Status", activeTag(u))}
        ${row("XP", `<b>${u.xp}</b>`)}
        ${row("Sequência", u.streak ? `🔥 ${u.streak} dias` : "—")}
        ${row("Entregas", `${st.delivered}/${st.total}`)}
        ${row("WhatsApp", u.phone ? esc(u.phone) : '<span class="muted">—</span>')}
        ${row("Na plataforma desde", fmtDate(u.joinedAt))}
      </div>
      <div class="sd-actions">
        ${u.active
          ? `<button class="btn btn--ghost btn--sm" data-action="toggle-student" data-id="${u.id}">${icon("pause")} Inativar</button>
        <button class="btn btn--sm" data-action="edit-student" data-id="${u.id}">${icon("edit")} Editar</button>`
          : `<button class="btn btn--ghost btn--sm" data-action="toggle-student" data-id="${u.id}">${icon("play")} Reativar</button>
        <button class="btn btn--danger btn--sm" data-action="delete-student" data-id="${u.id}">${icon("trash")} Excluir</button>`}
      </div>
      ${u.active ? "" : '<p class="muted small sd-note">Aluno inativo: reative para editar.</p>'}`;
  }
  function studentEdit(u) {
    return `
      <form class="form" data-form="edit-student" data-id="${u.id}">
        <div class="sd-head">${avatar(u, "av--lg")}<div><h3>Editar aluno</h3><p class="muted">Altere os dados e salve.</p></div></div>
        <label class="field"><span>Nome completo</span><input name="name" value="${esc(u.name)}" required maxlength="80" /></label>
        <label class="field"><span>E-mail de acesso</span><input type="email" name="email" value="${esc(u.email)}" required /></label>
        <div class="form__row">
          <label class="field"><span>Turma</span><select name="classId"><option value="">— Sem turma —</option>${db.classes.map((c) => `<option value="${c.id}" ${u.classId === c.id ? "selected" : ""}>${esc(c.name)} · ${c.year}</option>`).join("")}</select></label>
          <label class="field"><span>WhatsApp</span><input name="phone" value="${esc(u.phone || "")}" inputmode="tel" placeholder="(00) 00000-0000" /></label>
        </div>
        <div class="form__actions"><button type="button" class="btn btn--ghost" data-action="student-detail" data-id="${u.id}">Cancelar</button><button class="btn">Salvar</button></div>
      </form>`;
  }

  /* ==========================================================
     STUDENT VIEWS
     ========================================================== */
  const S = {};
  const myActs = (m) => db.activities.filter((a) => a.classId === m.classId);
  const subOf = (a, m) => a.submissions.find((s) => s.studentId === m.id);
  const xpLevel = (xp) => ({ lvl: Math.floor(xp / 500) + 1, cur: xp % 500, pct: ((xp % 500) / 500) * 100 });

  S.inicio = (m) => {
    const c = cls(m.classId);
    const acts = myActs(m);
    const pending = acts.filter((a) => !subOf(a, m)).sort((a, b) => a.due - b.due);
    const graded = acts.map((a) => subOf(a, m)).filter((s) => s && s.grade != null);
    const avg = graded.length ? (graded.reduce((s, x) => s + x.grade, 0) / graded.length).toFixed(1) : "—";
    const lv = xpLevel(m.xp);
    const pinned = db.posts.filter((p) => p.pinned && (!p.classId || p.classId === m.classId)).sort((a, b) => b.createdAt - a.createdAt)[0];
    const latest = db.posts.filter((p) => !p.classId || p.classId === m.classId).sort((a, b) => b.createdAt - a.createdAt)[0];
    return `
      <section class="hello hello--student">
        <div class="hello__text">
          <p class="hello__date">${todayLabel()}</p>
          <h1>${greeting()}, ${esc(first(m.name))}! ✨</h1>
          <p>${pending.length ? `Você tem <b>${pending.length} atividade${pending.length !== 1 ? "s" : ""}</b> esperando por você.` : "Tudo em dia! Você está arrasando. 💛"}</p>
          <div class="xp">
            <div class="xp__top"><b>Nível ${lv.lvl}</b><span>${lv.cur}/500 XP</span></div>
            <div class="xp__bar"><i style="--w:${lv.pct}%"></i></div>
          </div>
        </div>
        <div class="streak">
          <span class="streak__fire">🔥</span>
          <strong>${m.streak || 0}</strong>
          <span>dias seguidos</span>
        </div>
      </section>
      <div class="tiles">
        ${tile("Pendentes", pending.length, "clipboard", "coral")}
        ${tile("Entregues", acts.length - pending.length, "check", "butter")}
        ${tile("Média", avg, "star", "pink")}
        ${tile("XP total", m.xp, "trophy")}
      </div>
      <div class="grid-2">
        <section class="card">
          <div class="card__head"><h3>Para fazer</h3><a href="#/atividades" class="link">Ver todas →</a></div>
          ${pending.length ? `<ul class="list">${pending.map((a) => {
            const due = dueLabel(a.due);
            return `<li class="list__item" data-action="open-activity" data-id="${a.id}"><span class="emoji-box">${TYPES[a.type].emoji}</span><div class="list__main"><b>${esc(a.title)}</b><small class="due ${due.cls}">${due.text}</small></div><span class="btn btn--sm">Fazer</span></li>`;
          }).join("")}</ul>` : empty("Nada pendente. Bora descansar? 😌", "🎉")}
        </section>
        <section class="card next-class">
          <div class="card__head"><h3>Minha turma</h3></div>
          ${c ? `
            <div class="next-class__box next-class__box--${c.level}">
              ${levelTag(c.level)}
              <h4>${esc(c.name)} <span class="year">${c.year}</span></h4>
              <p>${icon("clock")} ${esc(c.schedule)}</p>
              <a href="#/turma" class="link">Ver turma →</a>
            </div>` : empty("Você ainda não está em uma turma.", "👋")}
          ${(pinned || latest) ? `<div class="mini-post mini-post--hl">${avatar(user((pinned || latest).authorId), "av--sm")}<p>${esc((pinned || latest).body.slice(0, 130))}…</p><a href="#/mural" class="link small">Ler</a></div>` : ""}
        </section>
      </div>`;
  };

  S.atividades = (m) => {
    const acts = myActs(m).sort((a, b) => a.due - b.due);
    const groups = {
      pending: acts.filter((a) => !subOf(a, m)),
      sent: acts.filter((a) => subOf(a, m) && subOf(a, m).grade == null),
      graded: acts.filter((a) => subOf(a, m) && subOf(a, m).grade != null),
    };
    const list = groups[ui.actTab] || groups.pending;
    return `
      ${pageHead("Minhas atividades", "Clique em uma atividade para abrir.")}
      ${chips("actTab", [["pending", `Pendentes (${groups.pending.length})`], ["sent", `Entregues (${groups.sent.length})`], ["graded", `Corrigidas (${groups.graded.length})`]])}
      ${list.length ? `<div class="task-grid">${list.map((a) => {
        const s = subOf(a, m);
        const due = dueLabel(a.due);
        return `
          <article class="task" data-action="open-activity" data-id="${a.id}" tabindex="0">
            <div class="task__top"><span class="emoji-box">${TYPES[a.type].emoji}</span><span>${a.attachments.length ? `<span class="tag tag--soft">📎 ${a.attachments.length}</span> ` : ""}${typeTag(a.type)}</span></div>
            <h3>${esc(a.title)}</h3>
            <p class="muted small">${esc(a.description.slice(0, 90))}…</p>
            <div class="task__foot">
              <span class="due ${s ? "" : due.cls}">${icon("calendar")} ${fmtDate(a.due)}${s ? "" : " · " + due.text}</span>
              ${s ? (s.grade != null ? `<span class="status status--done">Nota ${s.grade}</span>` : `<span class="status status--review">Enviada</span>`) : `<span class="status status--pending">+${a.points * 5} XP</span>`}
            </div>
          </article>`;
      }).join("")}</div>` : empty(ui.actTab === "pending" ? "Nenhuma atividade pendente! 🎉" : "Nada por aqui ainda.", ui.actTab === "pending" ? "🏆" : "📭")}`;
  };

  S.mural = (m) => {
    let posts = db.posts.filter((p) => !p.classId || p.classId === m.classId);
    if (ui.feed === "general") posts = posts.filter((p) => !p.classId);
    else if (ui.feed === "class") posts = posts.filter((p) => p.classId);
    const c = cls(m.classId);
    return `
      ${pageHead("Mural", "Avisos da escola e da sua turma.")}
      <div class="with-aside with-aside--solo">
        <div class="with-aside__main">${feedView(m, posts, { filters: [["all", "Tudo"], ["general", "📢 Canal geral"], ...(c ? [["class", c.name]] : [])] })}</div>
      </div>`;
  };

  S.turma = (m) => {
    const c = cls(m.classId);
    if (!c) return pageHead("Minha turma") + empty("Você ainda não foi adicionado a uma turma. Fale com a teacher! 💬", "👋");
    const st = studentsOf(c.id).sort((a, b) => b.xp - a.xp);
    const teacher = db.users.find((u) => u.role === "teacher");
    return `
      <section class="class-hero class-hero--${c.level}">
        <div>
          <div class="class-hero__tags">${levelTag(c.level)}<span class="year">${c.year}</span></div>
          <h1>${esc(c.name)}</h1>
          <p>${esc(c.description || "")}</p>
          <div class="class-hero__meta"><span>${icon("clock")} ${esc(c.schedule)}</span><span>${icon("users")} ${st.length} alunos</span></div>
        </div>
        ${teacher ? `<div class="teacher-card">${avatar(teacher, "av--lg")}<div><small>Sua teacher</small><b>${esc(teacher.name)}</b></div></div>` : ""}
      </section>
      <section class="card">
        <div class="card__head"><h3>🏆 Ranking de XP da turma</h3></div>
        <ol class="ranking">${st.map((u, i) => `
          <li class="${u.id === m.id ? "is-me" : ""}">
            <span class="ranking__pos">${["🥇", "🥈", "🥉"][i] || i + 1}</span>
            ${avatar(u)}
            <b>${esc(u.name)}${u.id === m.id ? " (você)" : ""}</b>
            <div class="bar"><i style="width:${(u.xp / st[0].xp) * 100}%"></i></div>
            <span class="ranking__xp">${u.xp} XP</span>
          </li>`).join("")}
        </ol>
      </section>`;
  };

  // Past activity from before this demo's sample data (so tiers have something to show).
  const HIST = {
    "s-lucas": { tens: 6, delivered: 22, onTime: 18, listening: 4, speaking: 7, writing: 3, bestStreak: 21 },
    "s-ana": { tens: 11, delivered: 30, onTime: 27, listening: 6, speaking: 9, writing: 8, bestStreak: 34 },
    "s-mari": { tens: 14, delivered: 41, onTime: 39, listening: 12, speaking: 10, writing: 15, bestStreak: 40 },
  };
  const TIERS = [
    { key: "bronze", label: "Bronze", medal: "🥉", xp: 50 },
    { key: "silver", label: "Prata", medal: "🥈", xp: 100 },
    { key: "gold", label: "Ouro", medal: "🥇", xp: 200 },
    { key: "diamond", label: "Diamante", medal: "💎", xp: 400 },
  ];
  function achievements(m) {
    const h = HIST[m.id] || {};
    const subs = db.activities.map((a) => [a, a.submissions.find((x) => x.studentId === m.id)]).filter(([, x]) => x);
    const count = (fn) => subs.filter(([a, x]) => fn(a, x)).length;
    const n = {
      tens: (h.tens || 0) + count((a, x) => x.grade === 10),
      delivered: (h.delivered || 0) + subs.length,
      onTime: (h.onTime || 0) + count((a, x) => x.at <= a.due),
      listening: (h.listening || 0) + count((a) => a.type === "listening" || a.type === "video"),
      speaking: (h.speaking || 0) + count((a, x) => a.type === "speaking" || (x.attachments || []).some((t) => t.kind === "audio")),
      writing: (h.writing || 0) + count((a) => a.type === "writing" || a.type === "traducao"),
      streak: Math.max(h.bestStreak || 0, m.streak || 0),
      level: xpLevel(m.xp).lvl,
    };
    const fam = [
      ["💯", "Nota máxima", "tens", [1, 5, 10, 25], (t) => `Tirar 10 em ${t} atividade${t > 1 ? "s" : ""}`],
      ["✏️", "Mão na massa", "delivered", [1, 10, 25, 50], (t) => `Entregar ${t} atividade${t > 1 ? "s" : ""}`],
      ["⏰", "Sempre no prazo", "onTime", [3, 10, 25, 50], (t) => `Entregar ${t} atividades no prazo`],
      ["🔥", "On fire", "streak", [7, 30, 60, 100], (t) => `Estudar ${t} dias seguidos`],
      ["🎧", "Good listener", "listening", [1, 5, 15, 30], (t) => `Entregar ${t} listening${t > 1 ? "s" : ""} ou vídeo${t > 1 ? "s" : ""}`],
      ["🎙️", "Speaking star", "speaking", [1, 5, 15, 30], (t) => `Enviar ${t} áudio${t > 1 ? "s" : ""} falando inglês`],
      ["📝", "Writer", "writing", [1, 5, 15, 30], (t) => `Entregar ${t} texto${t > 1 ? "s" : ""} ou traduç${t > 1 ? "ões" : "ão"}`],
      ["🚀", "Level up", "level", [2, 5, 10, 20], (t) => `Chegar ao nível ${t}`],
    ];
    return fam.map(([emoji, title, key, steps, goal]) => {
      const v = n[key];
      const tier = steps.filter((t) => v >= t).length; // 0..4
      const next = steps[tier];
      const prev = tier ? steps[tier - 1] : 0;
      return { emoji, title, v, tier, next, goal: next ? goal(next) : goal(steps[3]), pct: next ? Math.min(100, ((v - prev) / (next - prev)) * 100) : 100 };
    });
  }

  S.progresso = (m) => {
    const lv = xpLevel(m.xp);
    const ach = achievements(m);
    const medals = ach.reduce((k, a) => k + a.tier, 0);
    const rules = [
      ["📤", "Entregar uma atividade", "valor da atividade (50–100 XP)"],
      ["⏰", "Entregar no prazo", "+20% de bônus"],
      ["✅", "Nota da correção", "nota × 5 (até +50 XP)"],
      ["💯", "Tirar 10", "+25 XP extra"],
      ["🔥", "Dia de estudo seguido", "+10 XP · a cada 7 dias +50"],
      ["🏅", "Subir uma medalha", "🥉 +50 · 🥈 +100 · 🥇 +200 · 💎 +400"],
    ];
    return `
      ${pageHead("Meu progresso", "Cada atividade conta. Keep going! 💪")}
      <div class="grid-2">
        <section class="card progress-card">
          <div class="ring" style="--p:${lv.pct}">
            <div><strong>${lv.lvl}</strong><span>nível</span></div>
          </div>
          <div>
            <h3>${m.xp} XP</h3>
            <p class="muted">Faltam <b>${500 - lv.cur} XP</b> para o nível ${lv.lvl + 1}.</p>
            <p class="muted small">🏅 ${medals} medalha${medals !== 1 ? "s" : ""} conquistada${medals !== 1 ? "s" : ""}</p>
          </div>
        </section>
        <section class="card">
          <div class="card__head"><h3>Como ganhar XP</h3></div>
          <ul class="xp-rules">${rules.map(([e, t, v]) => `<li><span>${e}</span><b>${t}</b><em>${v}</em></li>`).join("")}</ul>
        </section>
      </div>
      <section class="card">
        <div class="card__head"><h3>Conquistas</h3><span class="muted small">${medals}/${ach.length * 4} medalhas</span></div>
        <div class="badges">${ach.map((a) => {
          const t = a.tier ? TIERS[a.tier - 1] : null;
          return `
          <div class="badge ${a.tier ? `is-on badge--${t.key}` : ""}">
            <div class="badge__icon"><span>${a.emoji}</span>${t ? `<i class="badge__medal" title="${t.label}">${t.medal}</i>` : ""}</div>
            <b>${a.title}</b>
            <small class="badge__tier">${t ? (a.next ? t.label : `${t.label} · nível máximo!`) : "Bloqueada"}</small>
            <div class="badge__bar"><i style="width:${a.pct}%"></i></div>
            <small>${a.next ? `Próximo: ${a.goal} <span class="badge__count">(${a.v}/${a.next})</span>` : "Você completou todos os níveis 🎉"}</small>
            <div class="badge__pips">${TIERS.map((x, i) => `<i class="${i < a.tier ? "on" : ""}" title="${x.label}"></i>`).join("")}</div>
          </div>`;
        }).join("")}
        </div>
      </section>`;
  };

  /* ==========================================================
     ADMIN VIEWS
     ========================================================== */
  const A = {};

  A.inicio = (m) => {
    const students = db.users.filter((u) => u.role === "student");
    const active = students.filter((u) => u.active);
    const totalSubs = db.activities.reduce((s, a) => s + a.submissions.length, 0);
    const expected = db.activities.reduce((s, a) => s + studentsOf(a.classId).length, 0);
    const rate = expected ? Math.round((totalSubs / expected) * 100) : 0;
    return `
      ${pageHead("Visão geral do sistema", `Painel do administrador · ${todayLabel()}`, `<a href="index.html" class="btn btn--white btn--sm">${icon("globe")} Ver site</a>`)}
      <div class="tiles tiles--6">
        ${tile("Usuários", db.users.length, "users")}
        ${tile("Alunos ativos", active.length, "users", "pink")}
        ${tile("Turmas", db.classes.length, "layers", "butter")}
        ${tile("Atividades", db.activities.length, "clipboard")}
        ${tile("Avisos", db.posts.length, "megaphone")}
        ${tile("Taxa de entrega", rate + "%", "chart", "coral")}
      </div>
      <div class="grid-2">
        <section class="card">
          <div class="card__head"><h3>Engajamento por turma</h3><span class="muted small">% de entregas</span></div>
          <div class="hbars">${db.classes.map((c) => {
            const acts = db.activities.filter((a) => a.classId === c.id);
            const n = studentsOf(c.id).length;
            const exp = acts.length * n;
            const got = acts.reduce((s, a) => s + a.submissions.length, 0);
            const pct = exp ? Math.round((got / exp) * 100) : 0;
            return `<div class="hbar"><span class="hbar__label">${esc(c.name)} <small>${c.year}</small></span><div class="hbar__track"><i class="hbar__fill hbar__fill--${c.level}" style="--w:${pct}%"></i></div><b>${exp ? pct + "%" : "—"}</b></div>`;
          }).join("")}</div>
        </section>
        <section class="card">
          <div class="card__head"><h3>Status do sistema</h3></div>
          <ul class="sys">
            <li><span class="dot dot--ok"></span>Plataforma online<b>99,9%</b></li>
            <li><span class="dot dot--ok"></span>Último backup<b>hoje, 03:00</b></li>
            <li><span class="dot dot--ok"></span>Armazenamento<b>1,2 / 10 GB</b></li>
            <li><span class="dot dot--warn"></span>Entregas sem correção<b>${db.activities.reduce((s, a) => s + a.submissions.filter((x) => x.grade == null).length, 0)}</b></li>
            <li><span class="dot ${db.users.filter((u) => u.role === "student" && !u.classId).length ? "dot--warn" : "dot--ok"}"></span>Alunos sem turma<b>${db.users.filter((u) => u.role === "student" && !u.classId).length}</b></li>
          </ul>
        </section>
      </div>
      <section class="card">
        <div class="card__head"><h3>Atividade recente</h3><a href="#/logs" class="link">Ver tudo →</a></div>
        ${logList(db.logs.slice(0, 7))}
      </section>`;
  };

  function logList(logs) {
    if (!logs.length) return empty("Nenhum registro.", "📜");
    return `<ul class="timeline">${logs.map((l) => {
      const u = user(l.userId);
      return `<li>${avatar(u, "av--sm")}<p><b>${esc(u.name)}</b> ${esc(l.text)}</p><span class="muted small">${fmtDateTime(l.at)}</span></li>`;
    }).join("")}</ul>`;
  }

  A.usuarios = (m) => {
    const q = ui.q.trim().toLowerCase();
    let list = db.users;
    if (ui.role !== "all") list = list.filter((u) => u.role === ui.role);
    if (q) list = list.filter((u) => u.name.toLowerCase().includes(q) || u.email.includes(q));
    return `
      ${pageHead("Usuários", "Gerencie acessos e veja a plataforma como qualquer usuário.", `<button class="btn btn--sm" data-action="add-user">${icon("plus")} Novo usuário</button>`)}
      <div class="filters">
        ${chips("role", [["all", "Todos"], ["admin", "Admin"], ["teacher", "Professora"], ["student", "Alunos"]])}
        <div class="search search--inline">${icon("search")}<input data-input="q" value="${esc(ui.q)}" placeholder="Buscar..." /></div>
      </div>
      <div class="card card--flush">
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Usuário</th><th>Perfil</th><th>Turma</th><th>Acesso</th><th>Desde</th><th>Status</th><th></th></tr></thead>
            <tbody>${list.map((u) => {
              const c = cls(u.classId);
              return `<tr class="${u.active ? "" : "is-off"}">
                <td><div class="cell-user">${avatar(u, "av--sm")}<div><b>${esc(u.name)}</b><small>${esc(u.email)}</small></div></div></td>
                <td><span class="role-badge role-badge--${u.role}">${ROLE_LABEL[u.role]}</span></td>
                <td>${c ? `${esc(c.name)} · ${c.year}` : '<span class="muted">—</span>'}</td>
                <td>${accessTag(u)}</td>
                <td class="muted">${fmtDate(u.joinedAt)}</td>
                <td>${u.role === "admin" ? '<span class="muted small">—</span>' : `<button class="switch ${u.active ? "is-on" : ""}" data-action="toggle-user" data-id="${u.id}" aria-label="Ativar/desativar"><i></i></button>`}</td>
                <td>${u.role !== "admin" ? `<button class="btn btn--white btn--sm" data-action="view-as" data-id="${u.id}">${icon("eye")} Ver como</button>` : ""}</td>
              </tr>`;
            }).join("")}</tbody>
          </table>
        </div>
      </div>`;
  };

  A.turmas = (m) => `
    ${pageHead("Turmas", "Todas as turmas da escola.", `<button class="btn btn--sm" data-action="new-class">${icon("plus")} Nova turma</button>`)}
    <div class="card card--flush">
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Turma</th><th>Nível</th><th>Ano</th><th>Horário</th><th>Alunos</th><th>Atividades</th></tr></thead>
          <tbody>${db.classes.map((c) => `
            <tr class="is-link" data-href="#/turma/${c.id}">
              <td><b>${esc(c.name)}</b></td><td>${levelTag(c.level)}</td><td>${c.year}</td><td>${esc(c.schedule)}</td>
              <td>${studentsOf(c.id).length}</td><td>${db.activities.filter((a) => a.classId === c.id).length}</td>
            </tr>`).join("")}</tbody>
        </table>
      </div>
    </div>`;
  A.turma = T.turma;
  A.atividade = T.atividade;
  A.mural = T.mural;

  A.logs = () => `${pageHead("Logs de auditoria", "Tudo o que acontece na plataforma, em ordem cronológica.")}<section class="card">${logList(db.logs)}</section>`;

  A.config = () => `
    ${pageHead("Configurações", "Ajustes gerais da plataforma.")}
    <div class="grid-2">
      <form class="card form" data-form="settings">
        <div class="card__head"><h3>Escola</h3></div>
        <label class="field"><span>Nome exibido</span><input name="schoolName" value="${esc(db.settings.schoolName)}" required /></label>
        <label class="field"><span>WhatsApp de contato</span><input name="whatsapp" value="${esc(db.settings.whatsapp)}" /></label>
        <label class="check"><input type="checkbox" name="allowComments" ${db.settings.allowComments ? "checked" : ""}/> <span>Permitir comentários no mural</span></label>
        <button class="btn btn--sm">Salvar alterações</button>
      </form>
      <section class="card">
        <div class="card__head"><h3>Dados da demonstração</h3></div>
        <p class="muted">Esta é uma versão demonstrativa: os dados ficam salvos apenas neste navegador. Você pode restaurar os dados de exemplo a qualquer momento.</p>
        <button class="btn btn--white btn--sm" data-action="reset-demo">${icon("swap")} Restaurar dados de exemplo</button>
      </section>
    </div>`;

  /* ---------------- nav ---------------- */
  const NAV = {
    teacher: [["inicio", "Início", "home"], ["turmas", "Turmas", "layers"], ["atividades", "Atividades", "clipboard"], ["mural", "Mural", "megaphone"], ["alunos", "Alunos", "users"]],
    student: [["inicio", "Início", "home"], ["atividades", "Atividades", "clipboard"], ["mural", "Mural", "megaphone"], ["turma", "Minha turma", "users"], ["progresso", "Progresso", "trophy"]],
    admin: [["inicio", "Visão geral", "chart"], ["usuarios", "Usuários", "users"], ["turmas", "Turmas", "layers"], ["mural", "Mural", "megaphone"], ["logs", "Logs", "log"], ["config", "Configurações", "settings"]],
  };
  T.perfil = S.perfil = A.perfil = profileView;
  const VIEWS = { teacher: T, student: S, admin: A };
  const pageLabel = (role, page) => (page === "perfil" ? "Meu perfil" : (NAV[role].find((n) => n[0] === page) || NAV[role][0])[1]);
  const PARENT = { turma: "turmas", atividade: "atividades" };

  /* ---------------- shell ---------------- */
  function shell(m, page, content) {
    const nav = NAV[m.role];
    const active = PARENT[page] && m.role !== "student" ? PARENT[page] : page;
    const real = actualUser();
    const viewing = session.viewAs && real && real.id !== m.id;
    const pendingCount = m.role === "student" ? myActs(m).filter((a) => !subOf(a, m)).length
      : db.activities.reduce((s, a) => s + a.submissions.filter((x) => x.grade == null).length, 0);
    const badgeFor = { atividades: pendingCount };
    return `
      <div class="shell">
        <svg class="goo-defs" aria-hidden="true"><filter id="goo" x="-60%" y="-30%" width="220%" height="160%"><feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b" /><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" result="g" /><feComposite in="SourceGraphic" in2="g" operator="atop" /></filter></svg>
        <aside class="side ${sideHover ? "is-open" : ""}">
          <a class="side__brand" href="#/inicio"><span class="side__logo" data-logo></span><div><b>How You Doing?</b><small>${esc(db.settings.schoolName)}</small></div></a>
          <nav class="side__nav">
            <span class="side__goo" aria-hidden="true"><i class="side__blob side__blob--tail"></i><i class="side__drop"></i><i class="side__drop"></i><i class="side__drop"></i><i class="side__drop"></i><i class="side__splash"></i><i class="side__splash"></i><i class="side__blob side__blob--head"></i></span>
            ${nav.map(([k, l, ic]) => `<a href="#/${k}" class="side__link ${active === k ? "is-on" : ""}">${icon(ic)}<span>${l}</span>${badgeFor[k] && m.role !== "admin" ? `<em>${badgeFor[k]}</em>` : ""}</a>`).join("")}
          </nav>
          ${m.role === "student" ? (() => { const lv = xpLevel(m.xp); return `<div class="side__promo"><b>Nível ${lv.lvl}</b><div class="xp__bar"><i style="--w:${lv.pct}%"></i></div><small>${m.xp} XP · 🔥 ${m.streak || 0} dias</small></div>`; })()
            : ""}
          <div class="side__user ${page === "perfil" ? "is-on" : ""}">
            <a href="#/perfil" class="side__me" title="Meu perfil">${avatar(m)}<div><b>${esc(m.name)}</b><small>${ROLE_LABEL[m.role]} · ver perfil</small></div></a>
            <button class="icon-btn" data-action="logout" title="Sair">${icon("logout")}</button>
          </div>
        </aside>
        <div class="side-overlay" data-action="close-side"></div>
        <main class="main">
          ${viewing ? `<div class="viewas">${icon("eye")} Você está vendo a plataforma como <b>${esc(m.name)}</b> (${ROLE_LABEL[m.role]}) <button class="btn btn--sm btn--butter" data-action="exit-view-as">Voltar ao admin</button></div>` : ""}
          <button class="icon-btn top__burger" data-action="open-side" aria-label="Abrir menu">${icon("menu")}</button>
          <div class="content">${content}</div>
        </main>
      </div>`;
  }

  /* ---------------- sidebar: hover expand + liquid indicator ---------------- */
  let sideHover = false;
  let lastNavIdx = null;
  const setSide = (on) => {
    if (on === sideHover) return;
    sideHover = on;
    root.querySelector(".side")?.classList.toggle("is-open", on);
  };
  document.addEventListener("mouseover", (e) => setSide(!!e.target.closest?.(".side")));
  document.addEventListener("mouseout", (e) => { if (!e.relatedTarget) setSide(false); });

  function moveBlob() {
    const nav = root.querySelector(".side__nav");
    if (!nav) return;
    const links = [...nav.querySelectorAll(".side__link")];
    const idx = links.findIndex((l) => l.classList.contains("is-on"));
    const goo = nav.querySelector(".side__goo");
    if (idx < 0) { goo.style.opacity = 0; lastNavIdx = null; return; }
    const to = links[idx];
    const from = lastNavIdx != null && lastNavIdx !== idx ? links[lastNavIdx] : null;
    lastNavIdx = idx;
    const T = to.offsetTop, H = to.offsetHeight;
    const head = goo.querySelector(".side__blob--head");
    const tail = goo.querySelector(".side__blob--tail");
    const drops = [...goo.querySelectorAll(".side__drop")];
    const splash = [...goo.querySelectorAll(".side__splash")];
    [head, tail].forEach((el) => { el.style.top = T + "px"; el.style.height = H + "px"; });
    [...drops, ...splash].forEach((el) => { el.style.top = T + H / 2 + "px"; });
    goo.style.opacity = 1;
    const still = !from || document.documentElement.dataset.motion === "off" || FX.reduceMotion || !head.animate;
    if (still) return;

    const dy = from.offsetTop - T; // where the liquid starts, relative to the target
    const dir = Math.sign(dy) || 1;
    const dist = Math.abs(dy);
    const D = Math.min(1500, 900 + dist * 1.6); // longer trips take a bit longer
    const ease = "cubic-bezier(0.65, 0, 0.35, 1)";
    const k = (o, y, sx = 1, sy = 1) => ({ offset: o, transform: `translateY(${y}px) scale(${sx}, ${sy})` });

    // old item keeps light text while the liquid drains out of it
    from.classList.add("was-on");
    nav.classList.add("is-moving");

    // head: pulls away, stretches thin along the way, lands with a jelly wobble
    head.animate([
      k(0, dy), k(0.12, dy + dir * -4, 1.04, 0.92), k(0.55, dy * 0.12, 0.78, 1.32),
      k(0.7, 0, 1.12, 0.82), k(0.8, 0, 0.94, 1.08), k(0.9, 0, 1.03, 0.97), k(1, 0),
    ], { duration: D, easing: ease });
    // tail: stays a moment, necks down and gets sucked into the head
    tail.animate([
      k(0, dy), k(0.25, dy, 0.85, 1), k(0.7, dy * 0.25, 0.42, 1.1), k(1, 0, 0.5, 0.6),
    ], { duration: D, easing: "cubic-bezier(0.7, 0, 0.3, 1)" });
    // droplets: a trail that stretches between both ends
    drops.forEach((el, i) => {
      const lag = 0.1 + i * 0.09;
      el.animate([
        { offset: 0, transform: `translateY(${dy}px) scale(0.4)` },
        { offset: lag, transform: `translateY(${dy}px) scale(1)` },
        { offset: Math.min(0.62 + i * 0.07, 0.92), transform: `translateY(${dy * (0.18 - i * 0.02)}px) scale(${1 - i * 0.12})` },
        { offset: 1, transform: "translateY(0) scale(0.3)" },
      ], { duration: D, easing: ease });
    });
    // splash: two drops jump out on arrival and fall back in
    splash.forEach((el, i) => {
      const x = (i ? 1 : -1) * 34;
      el.animate([
        { offset: 0, transform: "translate(0, 0) scale(0)" },
        { offset: 0.66, transform: "translate(0, 0) scale(0)" },
        { offset: 0.78, transform: `translate(${x}px, ${-dir * 22}px) scale(1)` },
        { offset: 0.92, transform: `translate(${x * 0.6}px, 0) scale(0.6)` },
        { offset: 1, transform: "translate(0, 0) scale(0)" },
      ], { duration: D, easing: "ease-out" });
    });
    setTimeout(() => from.classList.remove("was-on"), D * 0.3);
    setTimeout(() => nav.classList.remove("is-moving"), D);
  }

  /* ---------------- login ---------------- */
  let otp = null; // { mode, email, code, password, expires }
  const maskEmail = (e) => e.replace(/^(.{2}).*(@.*)$/, (_, a, b) => a + "•••" + b);
  function backFace(mode, step, email = "") {
    const isReset = mode === "reset";
    if (step === 2) return `
      <span class="demo-pill demo-pill--pink">${icon("mail")} Verificação</span>
      <h2>Confira seu e-mail</h2>
      <p class="muted">Enviamos um código de 6 dígitos para <b>${esc(maskEmail(otp.email))}</b>. Ele vale por 10 minutos.</p>
      <form class="form" data-form="verify-code">
        <label class="field"><span>Código</span><input name="code" class="code-input" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" placeholder="••••••" required /></label>
        <div class="demo-hint">🧪 <b>Demo:</b> no sistema real o código chega no e-mail. Aqui ele é <b>${otp.code}</b>.</div>
        <button class="btn" style="width:100%">${isReset ? "Redefinir senha" : "Confirmar e entrar"}</button>
      </form>
      <div class="login__links"><button type="button" class="link-btn" data-action="resend-code">Reenviar código</button><button type="button" class="link-btn" data-action="flip-front">${icon("back")} Voltar ao login</button></div>`;
    return `
      <span class="demo-pill demo-pill--pink">${isReset ? "🔑 Recuperar acesso" : "👋 Primeiro acesso"}</span>
      <h2>${isReset ? "Redefinir senha" : "Crie sua senha"}</h2>
      <p class="muted">${isReset ? "Informe seu e-mail e escolha uma nova senha. Vamos confirmar que o e-mail é seu." : "Use o e-mail que a professora cadastrou. Depois é só confirmar o código que enviamos pra você."}</p>
      <form class="form" data-form="first-access" data-mode="${mode}">
        <label class="field"><span>E-mail</span><input type="email" name="email" value="${esc(email)}" placeholder="voce@email.com" autocomplete="email" required /></label>
        <label class="field"><span>${isReset ? "Nova senha" : "Senha"}</span><input type="password" name="password" minlength="8" autocomplete="new-password" required /></label>
        <label class="field"><span>Confirmar senha</span><input type="password" name="confirm" minlength="8" autocomplete="new-password" required /></label>
        <small class="muted">Mínimo de 8 caracteres.</small>
        <button class="btn" style="width:100%">Continuar →</button>
      </form>
      ${!isReset ? '<div class="demo-hint">🧪 <b>Demo:</b> teste com <b>sofia.ribeiro@email.com</b> (aluna cadastrada que ainda não criou senha).</div>' : ""}
      <div class="login__links"><button type="button" class="link-btn" data-action="flip-front">${icon("back")} Já tenho senha</button></div>`;
  }
  function flipTo(mode, step, email) {
    const back = root.querySelector(".flip__back");
    if (!back) return;
    back.innerHTML = backFace(mode, step, email);
    root.querySelector(".flip").classList.add("is-flipped");
    setTimeout(() => { const i = back.querySelector("input:not([value]), input[value=''], .code-input") || back.querySelector("input"); i && i.focus(); }, 500);
  }
  function renderLogin() {
    lastNavIdx = null;
    const roles = [
      ["u-admin", "Administrador", "Monitore tudo: usuários, turmas, logs e engajamento.", "admin", "chart"],
      ["u-teacher", "Professora", "Crie turmas, poste atividades e avisos, corrija entregas.", "teacher", "layers"],
      ["s-lucas", "Aluno", "Veja atividades, entregue tarefas e acompanhe seu progresso.", "student", "trophy"],
    ];
    root.innerHTML = `
      <div class="login">
        <section class="login__brand">
          <a href="index.html" class="back back--light">${icon("back")} Voltar ao site</a>
          <div class="login__badge" data-logo></div>
          <h1>Welcome<br/><span class="retro">back!</span></h1>
          <p>Inglês real, leve e sem medo de errar — agora com tudo da sua turma num só lugar.</p>
          <svg class="login__star login__star--1" viewBox="-10 -10 20 20"><path d="${FX.starPath}"/></svg>
          <svg class="login__star login__star--2" viewBox="-10 -10 20 20"><path d="${FX.starPath}"/></svg>
        </section>
        <section class="login__panel">
          <div class="flip">
            <div class="flip__inner">
              <div class="flip__face flip__front login__box">
                <span class="demo-pill">✦ Modo demonstração</span>
                <h2>Entrar como</h2>
                <p class="muted">Escolha um perfil para explorar a plataforma.</p>
                <div class="role-cards">
                  ${roles.map(([id, title, desc, r, ic], i) => `
                    <button class="role-card role-card--${r}" data-action="login" data-id="${id}" style="--i:${i}">
                      <span class="role-card__ic">${icon(ic)}</span>
                      <span class="role-card__txt"><b>${title}</b><small>${desc}</small></span>
                      <span class="role-card__go">→</span>
                    </button>`).join("")}
                </div>
                <div class="divider"><span>ou entre com e-mail</span></div>
                <form class="form" data-form="login">
                  <label class="field"><span>E-mail</span><input type="email" name="email" placeholder="voce@email.com" value="lucas.mendes@email.com" autocomplete="email" required /></label>
                  <label class="field"><span>Senha</span><input type="password" name="password" value="demo1234" autocomplete="current-password" required /></label>
                  <button class="btn" style="width:100%">Entrar</button>
                </form>
                <div class="login__links">
                  <button type="button" class="link-btn link-btn--strong" data-action="flip-first">✨ Primeiro acesso</button>
                  <button type="button" class="link-btn" data-action="flip-reset">Esqueci minha senha</button>
                </div>
              </div>
              <div class="flip__face flip__back login__box" aria-live="polite"></div>
            </div>
          </div>
        </section>
      </div>`;
    FX.mountLogos(root);
  }

  /* ---------------- attach widget ---------------- */
  let pending = [];
  let recorder = null;
  const attachWidget = (hint = "PDF, Word, imagens, vídeos e áudios · até 50 MB por arquivo") => `
    <div class="attach" data-attach>
      <label class="attach__drop" data-cursor="anexar">
        <input type="file" multiple accept="${ACCEPT}" data-file-input />
        <span class="attach__ic">${icon("clip")}</span>
        <span><b>Arraste arquivos ou clique para anexar</b><small>${hint}</small></span>
      </label>
      <div class="attach__tools">
        <button type="button" class="chip" data-action="record-audio">${icon("mic")} <span>Gravar áudio</span></button>
        <button type="button" class="chip" data-action="add-link">${icon("link")} Adicionar link</button>
      </div>
      <div class="attach__list" data-attach-list></div>
    </div>`;
  function renderPending() {
    const box = modalRoot.querySelector("[data-attach-list]");
    if (!box) return;
    box.innerHTML = pending.map((p, i) => `
      <div class="pending">
        <span class="att__ic">${KIND_EMOJI[p.meta.kind]}</span>
        <span class="pending__name"><b>${esc(p.meta.name)}</b><small>${p.meta.kind === "link" ? esc(p.meta.url) : fmtSize(p.meta.size)}</small></span>
        ${p.url && p.meta.kind === "audio" ? `<audio controls src="${p.url}"></audio>` : ""}
        ${p.url && p.meta.kind === "image" ? `<img src="${p.url}" alt="" />` : ""}
        <button type="button" class="icon-btn" data-action="remove-pending" data-i="${i}" aria-label="Remover">${icon("x")}</button>
      </div>`).join("");
  }
  function addFiles(files) {
    for (const f of files) {
      if (f.size > MAX_FILE) { FX.toast(`“${f.name}” passa de 50 MB 😕`); continue; }
      pending.push({ blob: f, url: URL.createObjectURL(f), meta: { id: uid("att"), kind: kindOf(f.type, f.name), name: f.name, size: f.size, mime: f.type } });
    }
    renderPending();
  }
  async function savePending() {
    const out = [];
    for (const p of pending) {
      if (p.blob) {
        try { await IDB.put(p.meta.id, p.blob); urlCache.set(p.meta.id, p.url); }
        catch (e) { FX.toast(`Não deu para salvar “${p.meta.name}” neste navegador.`); continue; }
      }
      out.push(p.meta);
    }
    pending = [];
    return out;
  }
  function stopRecorder() {
    if (recorder && recorder.state === "recording") recorder.stop();
  }

  /* ---------------- modal ---------------- */
  function openModal(title, html) {
    modalRoot.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <div class="modal__backdrop" data-action="close-modal"></div>
        <div class="modal__panel">
          <header class="modal__head"><h2>${title}</h2><button class="icon-btn" data-action="close-modal" aria-label="Fechar">${icon("x")}</button></header>
          <div class="modal__body">${html}</div>
        </div>
      </div>`;
    pending = [];
    const f = modalRoot.querySelector("input:not([type=file]), textarea, select");
    f && f.focus();
    hydrate(modalRoot);
  }
  function closeModal() {
    stopRecorder();
    stopCam();
    pending = [];
    const m = modalRoot.querySelector(".modal");
    if (!m) return;
    m.classList.add("is-closing");
    setTimeout(() => (modalRoot.innerHTML = ""), 250);
  }

  const classOptions = (sel) => db.classes.map((c) => `<option value="${c.id}" ${sel === c.id ? "selected" : ""}>${esc(c.name)} · ${c.year}</option>`).join("");
  const isoDate = (t) => new Date(t - new Date(t).getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  function classForm(c = {}) {
    return `
      <form class="form" data-form="class" data-id="${c.id || ""}">
        <label class="field"><span>Nome da turma</span><input name="name" value="${esc(c.name || "")}" placeholder="Ex.: Intermediate Talks" required /></label>
        <div class="form__row">
          <label class="field"><span>Nível</span><select name="level">${Object.entries(LEVELS).map(([k, v]) => `<option value="${k}" ${c.level === k ? "selected" : ""}>${v.label} (${v.cefr})</option>`).join("")}</select></label>
          <label class="field"><span>Ano</span><select name="year">${YEARS.map((y) => `<option ${+c.year === y || (!c.year && y === 2027) ? "selected" : ""}>${y}</option>`).join("")}</select></label>
        </div>
        <label class="field"><span>Dias e horário</span><input name="schedule" value="${esc(c.schedule || "")}" placeholder="Ex.: Ter & Qui · 19h" required /></label>
        <label class="field"><span>Descrição</span><textarea name="description" rows="2" placeholder="Sobre a turma...">${esc(c.description || "")}</textarea></label>
        <div class="form__actions"><button type="button" class="btn btn--ghost" data-action="close-modal">Cancelar</button><button class="btn">${c.id ? "Salvar" : "Criar turma"}</button></div>
      </form>`;
  }

  const darkMQ = window.matchMedia("(prefers-color-scheme: dark)");
  function applyPrefs(m) {
    const p = (m && m.prefs) || {};
    const t = p.theme || "light";
    const html = document.documentElement;
    html.dataset.theme = t === "dark" || (t === "auto" && darkMQ.matches) ? "dark" : "light";
    html.dataset.size = p.size || "normal";
    html.dataset.motion = p.motion === false ? "off" : "on";
  }
  darkMQ.addEventListener?.("change", () => applyPrefs(me()));

  /* ---------------- photo ---------------- */
  let camStream = null;
  function stopCam() {
    camStream && camStream.getTracks().forEach((t) => t.stop());
    camStream = null;
  }
  function toAvatar(src, w, h, mirror = false) {
    const size = 320;
    const cv = document.createElement("canvas");
    cv.width = cv.height = size;
    const ctx = cv.getContext("2d");
    if (mirror) { ctx.translate(size, 0); ctx.scale(-1, 1); }
    const s = Math.min(w, h);
    ctx.drawImage(src, (w - s) / 2, (h - s) / 2, s, s, 0, 0, size, size);
    return cv.toDataURL("image/jpeg", 0.85);
  }
  function setPhoto(data) {
    const m = me();
    m.photo = data;
    log(data ? "atualizou a foto de perfil" : "removeu a foto de perfil");
    commit();
    FX.toast(data ? "Foto de perfil atualizada 📸" : "Foto removida");
  }
  async function photoFromFile(file) {
    if (!file || !file.type.startsWith("image/")) return FX.toast("Escolha um arquivo de imagem 🖼️");
    const img = new Image();
    img.src = URL.createObjectURL(file);
    try { await img.decode(); } catch (e) { return FX.toast("Não consegui abrir essa imagem 😕"); }
    setPhoto(toAvatar(img, img.naturalWidth, img.naturalHeight));
    URL.revokeObjectURL(img.src);
  }

  /* ---------------- render ---------------- */
  let lastRoute = "";
  function render() {
    const m = me();
    applyPrefs(m);
    if (!m) { document.body.classList.remove("side-open"); renderLogin(); return; }
    const h = location.hash.replace(/^#\/?/, "") || "inicio";
    const [page, param] = h.split("/");
    const views = VIEWS[m.role];
    const view = views[page] ? page : "inicio";
    const content = views[view](m, param);
    const routeChanged = h !== lastRoute;
    lastRoute = h;
    root.innerHTML = shell(m, view, content);
    moveBlob();
    FX.mountLogos(root);
    FX.initTilt("#app [data-tilt]");
    hydrate(root);
    if (routeChanged) {
      root.querySelector(".content").classList.add("view-enter");
      window.scrollTo(0, 0);
      animateNumbers();
    }
    document.title = `${pageLabel(m.role, PARENT[view] || view)} · How You Doing?`;
  }

  function animateNumbers() {
    root.querySelectorAll("[data-num]").forEach((el) => {
      const raw = el.dataset.num;
      const end = parseFloat(raw);
      if (isNaN(end) || !/^\d+$/.test(raw) || FX.reduceMotion) return;
      const t0 = performance.now();
      (function step(t) {
        const p = Math.min((t - t0) / 900, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }

  /* ---------------- actions ---------------- */
  const actions = {
    login(el) {
      session = { userId: el.dataset.id };
      saveSession();
      log("entrou na plataforma", el.dataset.id);
      persist();
      location.hash = "#/inicio";
      lastRoute = "";
      render();
      FX.toast(`Bem-vindo(a), ${first(user(el.dataset.id).name)}! ✨`);
    },
    logout() {
      document.body.classList.remove("side-open");
      session = {};
      saveSession();
      location.hash = "";
      render();
    },
    "open-side"() { document.body.classList.add("side-open"); },
    "close-side"() { document.body.classList.remove("side-open"); },
    "close-modal": closeModal,
    filter(el) {
      ui[el.dataset.key] = el.dataset.value;
      render();
    },
    "new-class"() { openModal("Nova turma", classForm()); },
    "edit-class"(el) { openModal("Editar turma", classForm(cls(el.dataset.id))); },
    "delete-class"(el) {
      const c = cls(el.dataset.id);
      if (!confirm(`Excluir a turma “${c.name}”? Os alunos ficarão sem turma.`)) return;
      db.classes = db.classes.filter((x) => x.id !== c.id);
      db.activities = db.activities.filter((a) => a.classId !== c.id);
      db.posts = db.posts.filter((p) => p.classId !== c.id);
      db.users.forEach((u) => u.classId === c.id && (u.classId = null));
      log(`excluiu a turma “${c.name}”`);
      location.hash = "#/turmas";
      commit();
      FX.toast("Turma excluída.");
    },
    "new-activity"(el) {
      if (!db.classes.length) return FX.toast("Crie uma turma primeiro!");
      openModal("Nova atividade", `
        <form class="form" data-form="activity">
          <label class="field"><span>Título</span><input name="title" placeholder="Ex.: Listening — Friends S01E02" required /></label>
          <div class="form__row">
            <label class="field"><span>Turma</span><select name="classId">${classOptions(el.dataset.class)}</select></label>
            <label class="field"><span>Tipo</span><select name="type">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${v.emoji} ${v.label}</option>`).join("")}</select></label>
          </div>
          <div class="form__row">
            <label class="field"><span>Prazo</span><input type="date" name="due" value="${isoDate(Date.now() + 3 * DAY)}" required /></label>
            <label class="field"><span>Pontos</span><input type="number" name="points" value="10" min="1" max="100" /></label>
          </div>
          <label class="field"><span>Instruções</span><textarea name="description" rows="5" placeholder="Explique o que o aluno deve fazer... Ex.: assista ao vídeo e faça um resumo, traduza o texto e mande um áudio..." required></textarea></label>
          <div class="field"><span>Materiais da atividade</span>${attachWidget()}</div>
          <div class="field"><span>Como o aluno deve responder?</span>
            <div class="resp-pick">${Object.entries(RESP).map(([k, v], i) => `<label class="check-chip"><input type="checkbox" name="response" value="${k}" ${i === 0 ? "checked" : ""}/><span>${v.emoji} ${v.label}</span></label>`).join("")}</div>
          </div>
          <div class="form__actions"><button type="button" class="btn btn--ghost" data-action="close-modal">Cancelar</button><button class="btn">${icon("send")} Publicar atividade</button></div>
        </form>`);
    },
    "delete-activity"(el) {
      const a = activity(el.dataset.id);
      if (!confirm(`Excluir a atividade “${a.title}”?`)) return;
      db.activities = db.activities.filter((x) => x.id !== a.id);
      [...a.attachments, ...a.submissions.flatMap((x) => x.attachments || [])].forEach((x) => x.kind !== "link" && IDB.del(x.id).catch(() => {}));
      log(`excluiu a atividade “${a.title}”`);
      location.hash = "#/atividades";
      commit();
      FX.toast("Atividade excluída.");
    },
    "new-post"(el) {
      openModal("Novo aviso", `
        <form class="form" data-form="post">
          <label class="field"><span>Mensagem</span><textarea name="body" rows="5" placeholder="Escreva um aviso para seus alunos... ✨" required></textarea></label>
          <label class="field"><span>Publicar em</span><select name="classId"><option value="">📢 Canal geral (todos)</option>${classOptions(el.dataset.class)}</select></label>
          <label class="check"><input type="checkbox" name="pinned"/> <span>Fixar no topo do mural</span></label>
          <div class="form__actions"><button type="button" class="btn btn--ghost" data-action="close-modal">Cancelar</button><button class="btn">${icon("send")} Publicar</button></div>
        </form>`);
    },
    "pin-post"(el) {
      const p = db.posts.find((x) => x.id === el.dataset.id);
      p.pinned = !p.pinned;
      commit();
      FX.toast(p.pinned ? "Aviso fixado 📌" : "Aviso desafixado");
    },
    "delete-post"(el) {
      if (!confirm("Excluir este aviso?")) return;
      db.posts = db.posts.filter((x) => x.id !== el.dataset.id);
      log("excluiu um aviso do mural");
      commit();
    },
    react(el) {
      const p = db.posts.find((x) => x.id === el.dataset.id);
      const list = (p.reactions[el.dataset.emoji] ||= []);
      const id = me().id;
      const i = list.indexOf(id);
      i >= 0 ? list.splice(i, 1) : list.push(id);
      commit();
      const btn = root.querySelector(`[data-action="react"][data-id="${p.id}"][data-emoji="${el.dataset.emoji}"]`);
      btn && btn.classList.add("pop");
    },
    "add-student"(el) {
      const free = db.users.filter((u) => u.role === "student" && !u.classId);
      openModal("Adicionar aluno", `
        ${el.dataset.class && free.length ? `
          <form class="form" data-form="enroll" data-class="${el.dataset.class}">
            <label class="field"><span>Alunos sem turma</span><select name="userId">${free.map((u) => `<option value="${u.id}">${esc(u.name)}</option>`).join("")}</select></label>
            <div class="form__actions"><button class="btn">Adicionar à turma</button></div>
          </form>
          <div class="divider"><span>ou cadastre um novo aluno</span></div>` : ""}
        <form class="form" data-form="student">
          <label class="field"><span>Nome completo</span><input name="name" placeholder="Ex.: Laura Fernandes" required /></label>
          <label class="field"><span>E-mail</span><input type="email" name="email" placeholder="laura@email.com" required /></label>
          <label class="field"><span>Turma</span><select name="classId"><option value="">— Sem turma —</option>${classOptions(el.dataset.class)}</select></label>
          <div class="form__actions"><button type="button" class="btn btn--ghost" data-action="close-modal">Cancelar</button><button class="btn">Cadastrar aluno</button></div>
        </form>`);
    },
    "remove-from-class"(el) {
      const u = user(el.dataset.user);
      u.classId = null;
      log(`removeu ${u.name} da turma`);
      commit();
      FX.toast(`${first(u.name)} removido(a) da turma.`);
    },
    "add-user"() {
      openModal("Novo usuário", `
        <form class="form" data-form="student" data-any-role="1">
          <label class="field"><span>Nome completo</span><input name="name" required /></label>
          <label class="field"><span>E-mail</span><input type="email" name="email" required /></label>
          <div class="form__row">
            <label class="field"><span>Perfil</span><select name="role"><option value="student">Aluno</option><option value="teacher">Professora</option></select></label>
            <label class="field"><span>Turma (alunos)</span><select name="classId"><option value="">— Sem turma —</option>${classOptions()}</select></label>
          </div>
          <div class="form__actions"><button type="button" class="btn btn--ghost" data-action="close-modal">Cancelar</button><button class="btn">Criar usuário</button></div>
        </form>`);
    },
    "student-detail"(el) { openModal("Aluno", studentDetail(user(el.dataset.id))); },
    "pick-grade"(el) {
      const f = el.closest("form");
      f.grade.value = el.dataset.g;
      f.querySelectorAll(".score-pick button").forEach((b) => b.classList.toggle("on", b === el));
      const g = +el.dataset.g, hint = f.querySelector("[data-xp-hint]");
      if (hint && !f.closest(".is-graded")) hint.textContent = `${first(user(f.dataset.user).name)} vai ganhar +${Math.round(g * 5) + (g === 10 ? 25 : 0)} XP${g === 10 ? " (bônus de nota máxima!)" : ""}.`;
    },
    "fb-chip"(el) {
      const ta = el.closest("form").feedback;
      ta.value = ta.value.trim() ? `${ta.value.trim()} ${el.dataset.t}` : el.dataset.t;
      ta.focus();
    },
    "edit-student"(el) { openModal("Aluno", studentEdit(user(el.dataset.id))); },
    "toggle-student"(el) {
      const u = user(el.dataset.id);
      u.active = !u.active;
      log(`${u.active ? "reativou" : "inativou"} o aluno ${u.name}`);
      commit();
      if (modalRoot.innerHTML.trim()) openModal("Aluno", studentDetail(u));
      FX.toast(`${first(u.name)} ${u.active ? "reativado(a)" : "inativado(a)"}.`);
    },
    "delete-student"(el) {
      const u = user(el.dataset.id);
      if (u.active) return FX.toast("Inative o aluno antes de excluir.");
      if (!confirm(`Excluir ${u.name} definitivamente? Essa ação não pode ser desfeita.`)) return;
      db.users = db.users.filter((x) => x.id !== u.id);
      log(`excluiu o aluno ${u.name}`);
      closeModal();
      commit();
      FX.toast(`${first(u.name)} foi excluído(a).`);
    },
    "toggle-user"(el) {
      const u = user(el.dataset.id);
      u.active = !u.active;
      log(`${u.active ? "ativou" : "desativou"} o acesso de ${u.name}`);
      commit();
      FX.toast(`Acesso de ${first(u.name)} ${u.active ? "ativado" : "desativado"}.`);
    },
    "view-as"(el) {
      session.viewAs = el.dataset.id;
      saveSession();
      log(`visualizou a plataforma como ${user(el.dataset.id).name}`, session.userId);
      persist();
      location.hash = "#/inicio";
      lastRoute = "";
      render();
    },
    "exit-view-as"() {
      delete session.viewAs;
      saveSession();
      location.hash = "#/usuarios";
      lastRoute = "";
      render();
    },
    "open-activity"(el) {
      const m = me();
      const a = activity(el.dataset.id);
      const s = subOf(a, m);
      const due = dueLabel(a.due);
      openModal(`${TYPES[a.type].emoji} ${esc(a.title)}`, `
        <div class="act-modal">
          <div class="act-detail__tags">${typeTag(a.type)}<span class="due ${s ? "" : due.cls}">${icon("calendar")} ${fmtDate(a.due)} · ${due.text}</span><span class="tag tag--soft">+${a.points * 5} XP</span></div>
          <div class="act-detail__desc">${nl2br(a.description)}</div>
          ${attList(a.attachments)}
          ${s ? `
            <div class="answer-box"><small>Sua resposta · enviada ${rel(s.at)}</small>${s.answer ? `<p>${nl2br(s.answer)}</p>` : ""}${attList(s.attachments)}</div>
            ${s.grade != null ? `<div class="feedback-box"><div class="feedback-box__grade">${s.grade}<small>/10</small></div><div><b>Feedback da teacher</b><p>${esc(s.feedback || "Bom trabalho!")}</p></div></div>`
              : `<div class="info-box">⏳ Aguardando correção da teacher.</div>`}`
          : `
            <form class="form" data-form="submit" data-id="${a.id}">
              ${respChips(a.response)}
              <label class="field"><span>Sua resposta</span><textarea name="answer" rows="5" placeholder="Write your answer here... ✨"></textarea></label>
              <div class="field"><span>Anexos (áudio, foto, vídeo, PDF, Word...)</span>${attachWidget("Grave um áudio, mande foto do caderno, vídeo ou documento")}</div>
              <div class="form__actions"><button type="button" class="btn btn--ghost" data-action="close-modal">Depois</button><button class="btn">${icon("send")} Entregar atividade</button></div>
            </form>`}
        </div>`);
    },
    "flip-first"() { otp = null; flipTo("first", 1, ""); },
    "flip-reset"() {
      otp = null;
      const email = root.querySelector('[data-form="login"] [name="email"]')?.value || "";
      flipTo("reset", 1, email);
    },
    "flip-front"() { otp = null; root.querySelector(".flip")?.classList.remove("is-flipped"); },
    "resend-code"() {
      if (!otp) return;
      otp.code = String(Math.floor(100000 + Math.random() * 900000));
      otp.expires = Date.now() + 10 * 60000;
      root.querySelector(".flip__back").innerHTML = backFace(otp.mode, 2);
      FX.toast(`Novo código enviado ✉️ (demo: ${otp.code})`);
    },
    pref(el) {
      const m = me();
      m.prefs = { ...(m.prefs || {}), [el.dataset.key]: el.dataset.value };
      commit();
    },
    "pref-toggle"(el) {
      const m = me();
      const p = (m.prefs ||= {});
      p[el.dataset.key] = !el.classList.contains("is-on");
      commit();
      FX.toast("Preferência salva ✨");
    },
    "remove-photo"() { setPhoto(null); },
    async camera() {
      if (!navigator.mediaDevices?.getUserMedia) return FX.toast("Câmera indisponível neste navegador 😕");
      openModal("Tirar foto", `
        <div class="cam"><video autoplay playsinline muted data-cam></video><div class="cam__ring"></div><p class="cam__wait">Abrindo câmera...</p></div>
        <div class="form__actions"><button type="button" class="btn btn--ghost" data-action="close-modal">Cancelar</button><button type="button" class="btn" data-action="snap">${icon("camera")} Capturar</button></div>`);
      try {
        camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 720 }, height: { ideal: 720 } }, audio: false });
        const v = modalRoot.querySelector("[data-cam]");
        if (!v) return stopCam();
        v.srcObject = camStream;
        modalRoot.querySelector(".cam__wait")?.remove();
      } catch (e) {
        closeModal();
        FX.toast("Permita o acesso à câmera para tirar a foto 📷");
      }
    },
    snap() {
      const v = modalRoot.querySelector("[data-cam]");
      if (!v || !v.videoWidth) return FX.toast("A câmera ainda está abrindo...");
      const data = toAvatar(v, v.videoWidth, v.videoHeight, true);
      closeModal();
      setPhoto(data);
    },
    "remove-pending"(el) {
      pending.splice(+el.dataset.i, 1);
      renderPending();
    },
    "add-link"() {
      const url = (prompt("Cole o link (YouTube, Google Drive, site...):") || "").trim();
      if (!url) return;
      if (!/^https?:\/\//i.test(url)) return FX.toast("O link precisa começar com http:// ou https://");
      let name = url;
      try { const u = new URL(url); name = /youtu/.test(u.hostname) ? "Vídeo do YouTube" : /drive|docs\.google/.test(u.hostname) ? "Arquivo no Google Drive" : u.hostname.replace(/^www\./, ""); } catch (e) {}
      pending.push({ meta: { id: uid("att"), kind: "link", name, url } });
      renderPending();
    },
    async "record-audio"(el) {
      if (recorder && recorder.state === "recording") { recorder.stop(); return; }
      if (!navigator.mediaDevices || !window.MediaRecorder) return FX.toast("Seu navegador não permite gravar áudio aqui 😕");
      let stream;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch (e) { return FX.toast("Permita o acesso ao microfone para gravar 🎙️"); }
      const chunks = [];
      recorder = new MediaRecorder(stream);
      const label = el.querySelector("span");
      const t0 = Date.now();
      const timer = setInterval(() => {
        const sec = Math.floor((Date.now() - t0) / 1000);
        label.textContent = `Parar gravação · ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
      }, 250);
      el.classList.add("is-rec");
      recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      recorder.onstop = () => {
        clearInterval(timer);
        stream.getTracks().forEach((t) => t.stop());
        el.classList.remove("is-rec");
        label.textContent = "Gravar áudio";
        if (!chunks.length || !modalRoot.querySelector("[data-attach]")) return;
        const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        const n = pending.filter((p) => p.meta.kind === "audio").length + 1;
        pending.push({ blob, url: URL.createObjectURL(blob), meta: { id: uid("att"), kind: "audio", name: `Gravação ${n}.webm`, size: blob.size, mime: blob.type } });
        renderPending();
        FX.toast("Áudio gravado 🎙️");
      };
      recorder.start();
    },
    "reset-demo"() {
      if (!confirm("Restaurar todos os dados de exemplo? As alterações feitas serão perdidas.")) return;
      const keep = session.userId;
      db = seed();
      persist();
      IDB.clear().then(ensureSeedFiles).then(() => { urlCache.clear(); render(); });
      session = { userId: keep };
      saveSession();
      render();
      FX.toast("Dados de exemplo restaurados ✨");
    },
  };

  /* ---------------- forms ---------------- */
  const forms = {
    login(f, data) {
      const u = db.users.find((x) => x.email.toLowerCase() === String(data.email).trim().toLowerCase());
      if (!u) return FX.toast("E-mail não encontrado. Fale com a professora 💬");
      if (!u.active) return FX.toast("Este acesso está desativado pelo administrador.");
      if (!u.password) {
        FX.toast("Você ainda não criou sua senha. Bora fazer o primeiro acesso! ✨");
        return flipTo("first", 1, u.email);
      }
      if (u.password !== data.password) return FX.toast("Senha incorreta 🔒");
      actions.login({ dataset: { id: u.id } });
    },
    "first-access"(f, data) {
      const mode = f.dataset.mode;
      const email = data.email.trim().toLowerCase();
      const u = db.users.find((x) => x.email.toLowerCase() === email);
      if (!u) return FX.toast("Esse e-mail não foi cadastrado pela professora. Fale com ela 💬");
      if (!u.active) return FX.toast("Este acesso está desativado pelo administrador.");
      if (mode === "first" && u.password) return FX.toast("Essa conta já tem senha. Faça login ou use “Esqueci minha senha”.");
      if (mode === "reset" && !u.password) { FX.toast("Essa conta ainda não tem senha — vamos para o primeiro acesso."); return flipTo("first", 1, u.email); }
      if (data.password.length < 8) return FX.toast("A senha precisa ter pelo menos 8 caracteres.");
      if (data.password !== data.confirm) return FX.toast("As senhas não conferem 🙃");
      otp = { mode, email: u.email, userId: u.id, password: data.password, code: String(Math.floor(100000 + Math.random() * 900000)), expires: Date.now() + 10 * 60000, tries: 0 };
      root.querySelector(".flip__back").innerHTML = backFace(mode, 2);
      root.querySelector(".code-input")?.focus();
      FX.toast("Código enviado para o seu e-mail ✉️");
    },
    "verify-code"(f, data) {
      if (!otp) return actions["flip-front"]();
      if (Date.now() > otp.expires) return FX.toast("O código expirou. Clique em “Reenviar código”.");
      if (++otp.tries > 5) { otp = null; actions["flip-front"](); return FX.toast("Muitas tentativas. Comece de novo."); }
      if (data.code.trim() !== otp.code) return FX.toast("Código incorreto ❌");
      const u = user(otp.userId);
      u.password = otp.password;
      log(otp.mode === "reset" ? "redefiniu a senha" : "fez o primeiro acesso e criou a senha", u.id);
      otp = null;
      persist();
      actions.login({ dataset: { id: u.id } });
    },
    "edit-student"(f, data) {
      const u = user(f.dataset.id);
      const email = data.email.trim().toLowerCase();
      if (db.users.some((x) => x.id !== u.id && x.email.toLowerCase() === email)) return FX.toast("Já existe alguém com esse e-mail.");
      Object.assign(u, { name: data.name.trim(), email, classId: data.classId || null, phone: data.phone.trim() });
      log(`editou os dados de ${u.name}`);
      commit();
      openModal("Aluno", studentDetail(u));
      FX.toast("Dados do aluno salvos ✨");
    },
    profile(f, data) {
      const m = me();
      if (!data.name.trim()) return FX.toast("O nome não pode ficar vazio.");
      Object.assign(m, { name: data.name.trim(), phone: data.phone.trim(), birth: data.birth, bio: data.bio.trim() });
      if ("goal" in data) m.goal = data.goal;
      log("atualizou os dados do perfil");
      commit();
      FX.toast("Dados salvos ✨");
    },
    password(f, data) {
      const m = me();
      if (m.password && data.current !== m.password) return FX.toast("Senha atual incorreta 🔒");
      if (data.next.length < 8) return FX.toast("A nova senha precisa ter pelo menos 8 caracteres.");
      if (data.next !== data.confirm) return FX.toast("As senhas não conferem 🙃");
      m.password = data.next;
      log("alterou a senha");
      persist();
      f.reset();
      FX.toast("Senha alterada com sucesso 🔐");
    },
    class(f, data) {
      const id = f.dataset.id;
      const payload = { name: data.name.trim(), level: data.level, year: +data.year, schedule: data.schedule.trim(), description: data.description.trim() };
      if (id) {
        Object.assign(cls(id), payload);
        log(`editou a turma “${payload.name}”`);
        FX.toast("Turma atualizada ✨");
      } else {
        const c = { id: uid("c"), createdAt: Date.now(), ...payload };
        db.classes.push(c);
        log(`criou a turma “${c.name}” (${c.year})`);
        FX.toast(`Turma “${c.name}” criada! 🎉`);
      }
      closeModal();
      commit();
    },
    async activity(f, data) {
      const [y, mo, d] = data.due.split("-").map(Number);
      const response = new FormData(f).getAll("response");
      const attachments = await savePending();
      const a = {
        id: uid("a"), classId: data.classId, title: data.title.trim(), type: data.type,
        due: new Date(y, mo - 1, d, 23, 59).getTime(), points: +data.points || 10,
        description: data.description.trim(), createdAt: Date.now(), submissions: [],
        attachments, response: response.length ? response : ["texto"],
      };
      db.activities.push(a);
      log(`criou a atividade “${a.title}”`);
      closeModal();
      commit();
      FX.toast("Atividade publicada! Os alunos já podem ver ✨");
    },
    post(f, data) {
      const p = {
        id: uid("p"), authorId: me().id, classId: data.classId || null, pinned: !!data.pinned,
        body: data.body.trim(), createdAt: Date.now(), reactions: Object.fromEntries(REACTIONS.map((r) => [r, []])), comments: [],
      };
      db.posts.push(p);
      const c = cls(p.classId);
      log(`publicou um aviso ${c ? "em " + c.name : "no canal geral"}`);
      closeModal();
      ui.feed = "all";
      commit();
      FX.toast("Aviso publicado 📢");
    },
    comment(f, data) {
      const p = db.posts.find((x) => x.id === f.dataset.id);
      p.comments.push({ id: uid("cm"), authorId: me().id, body: data.body.trim(), at: Date.now() });
      commit();
      const input = root.querySelector(`[data-form="comment"][data-id="${p.id}"] input`);
      input && input.focus();
    },
    grade(f, data) {
      const a = activity(f.dataset.id);
      const s = a.submissions.find((x) => x.studentId === f.dataset.user);
      const isFirst = s.grade == null;
      s.grade = Math.max(0, Math.min(10, +data.grade));
      s.feedback = data.feedback.trim();
      const st = user(s.studentId);
      if (isFirst) st.xp += Math.round(s.grade * 5) + (s.grade === 10 ? 25 : 0);
      log(`corrigiu a entrega de ${st.name} em “${a.title}” (nota ${s.grade})`);
      commit();
      FX.toast(`Nota ${s.grade} enviada para ${first(st.name)} ✅`);
    },
    async submit(f, data) {
      const m = me();
      const a = activity(f.dataset.id);
      if (!data.answer.trim() && !pending.length) return FX.toast("Escreva uma resposta ou anexe algo antes de entregar ✍️");
      if (recorder && recorder.state === "recording") return FX.toast("Pare a gravação antes de entregar 🎙️");
      const attachments = await savePending();
      a.submissions.push({ studentId: m.id, at: Date.now(), answer: data.answer.trim(), grade: null, feedback: "", attachments });
      const onTime = Date.now() <= a.due;
      const gained = Math.round(a.points * 5 * (onTime ? 1.2 : 1));
      m.xp += gained;
      log(`entregou “${a.title}”`);
      closeModal();
      commit();
      if (document.documentElement.dataset.motion !== "off") FX.confetti(90);
      FX.toast(`Entregue! +${gained} XP${onTime ? " (bônus no prazo ⏰)" : ""} 🎉`);
    },
    student(f, data) {
      const role = data.role || "student";
      if (db.users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) return FX.toast("Já existe um usuário com esse e-mail.");
      const u = {
        id: uid("u"), name: data.name.trim(), email: data.email.trim(), role, active: true,
        classId: role === "student" ? data.classId || null : undefined, xp: 0, streak: 0,
        color: ["#f7a8b8", "#ffd97a", "#ef4550", "#fdd8e0"][db.users.length % 4], joinedAt: Date.now(),
        password: null, prefs: {},
      };
      db.users.push(u);
      log(`cadastrou ${role === "student" ? "o(a) aluno(a)" : "o usuário"} ${u.name}`);
      closeModal();
      commit();
      FX.toast(`${first(u.name)} cadastrado(a)! Já pode fazer o primeiro acesso com ${u.email} ✨`);
    },
    enroll(f, data) {
      const u = user(data.userId);
      u.classId = f.dataset.class;
      log(`adicionou ${u.name} à turma “${cls(u.classId).name}”`);
      closeModal();
      commit();
      FX.toast(`${first(u.name)} entrou na turma! 👋`);
    },
    settings(f, data) {
      db.settings.schoolName = data.schoolName.trim();
      db.settings.whatsapp = data.whatsapp.trim();
      db.settings.allowComments = !!data.allowComments;
      log("atualizou as configurações da plataforma");
      commit();
      FX.toast("Configurações salvas ✨");
    },
  };

  /* ---------------- events ---------------- */
  document.addEventListener("click", (e) => {
    const act = e.target.closest("[data-action]");
    if (act && actions[act.dataset.action]) {
      e.preventDefault();
      actions[act.dataset.action](act, e);
      return;
    }
    const link = e.target.closest("[data-href]");
    if (link && !e.target.closest("a, button, input, select, form")) {
      location.hash = link.dataset.href;
    }
    if (e.target.closest(".side__link, .side__me, .side__brand")) document.body.classList.remove("side-open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeModal(); document.body.classList.remove("side-open"); }
    if (e.key === "Enter" && e.target.matches("[data-href], [data-action][tabindex]")) e.target.click();
  });

  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-form]");
    if (!f) return;
    e.preventDefault();
    const fd = new FormData(f);
    const data = Object.fromEntries(fd.entries());
    forms[f.dataset.form] && forms[f.dataset.form](f, data);
  });

  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-photo-input]")) {
      photoFromFile(e.target.files[0]);
      e.target.value = "";
      return;
    }
    if (e.target.matches("[data-file-input]")) {
      addFiles([...e.target.files]);
      e.target.value = "";
      return;
    }
    const el = e.target.closest("[data-change]");
    if (!el) return;
    if (el.dataset.change === "move-student") {
      const u = user(el.dataset.user);
      u.classId = el.value || null;
      const c = cls(u.classId);
      log(c ? `moveu ${u.name} para “${c.name}”` : `removeu ${u.name} da turma`);
      commit();
      FX.toast(c ? `${first(u.name)} agora está em ${c.name} ✨` : `${first(u.name)} ficou sem turma.`);
    }
  });

  let searchTimer;
  document.addEventListener("input", (e) => {
    const el = e.target.closest("[data-input]");
    if (!el) return;
    ui[el.dataset.input] = el.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      const pos = el.selectionStart;
      render();
      const again = root.querySelector(`[data-input="${el.dataset.input}"]`);
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    }, 180);
  });

  document.addEventListener("dragover", (e) => {
    const drop = e.target.closest(".attach__drop");
    if (!drop) return;
    e.preventDefault();
    drop.classList.add("is-over");
  });
  document.addEventListener("dragleave", (e) => e.target.closest?.(".attach__drop")?.classList.remove("is-over"));
  document.addEventListener("drop", (e) => {
    const drop = e.target.closest(".attach__drop");
    if (!drop) return;
    e.preventDefault();
    drop.classList.remove("is-over");
    addFiles([...e.dataTransfer.files]);
  });

  window.addEventListener("hashchange", render);
  window.addEventListener("storage", (e) => { if (e.key === STORE) { db = load(); render(); } });

  FX.initCursor({ sparkles: false });
  render();
  ensureSeedFiles().then((created) => created && hydrate(document));
})();
