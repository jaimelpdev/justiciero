"use strict";

/* ============================================================
   Justiciero · versión web (PWA)
   El contenido viene de data.js (generado desde los ficheros Swift).
   ============================================================ */

const STORAGE_KEY = "justiciero.v1";
// El despliegue sustituye "dev" por el commit publicado (se ve al final de Más).
const APP_VERSION = "dev";
const XP = { task: 20, lesson: 15, workout: 30, scenarioPerPoint: 10, test: 25, journal: 5, dojoClass: 40, belt: 150, mental: 15 };

const RANKS = [
  { name: "Recluta", minXP: 0, emoji: "🧑", motto: "Todo héroe empezó sin saber nada." },
  { name: "Aprendiz", minXP: 400, emoji: "🚶", motto: "La disciplina empieza a notarse." },
  { name: "Centinela", minXP: 1000, emoji: "👁️", motto: "Ves lo que otros no ven." },
  { name: "Vigilante", minXP: 2000, emoji: "🛡️", motto: "Preparado para actuar con cabeza." },
  { name: "Guardián", minXP: 3500, emoji: "⚔️", motto: "Tu barrio está mejor contigo en él." },
  { name: "Caballero de la Noche", minXP: 5500, emoji: "🌙", motto: "No necesitas máscara: la gente sabe quién eres." },
];

const CATEGORIES = {
  fisico: { label: "Físico", emoji: "🏃", color: "var(--orange)" },
  mente: { label: "Mente", emoji: "🧠", color: "var(--purple)" },
  ley: { label: "Ley", emoji: "⚖️", color: "var(--info)" },
  habilidad: { label: "Habilidad", emoji: "⛑️", color: "var(--danger)" },
  comunidad: { label: "Comunidad", emoji: "🤝", color: "var(--success)" },
  equipo: { label: "Equipo", emoji: "🎒", color: "var(--accent)" },
};

const PHASE_EMOJI = ["🏠", "🔥", "🏙️", "🔍", "🛡️", "🌙"];
const MODULE_STYLE = {
  ley: ["⚖️", "var(--info)"], ciber: ["💻", "var(--info)"], intervencion: ["✋", "var(--danger)"], fortaleza: ["💜", "var(--purple)"], auxilios: ["⛑️", "var(--danger)"], desescalada: ["🗣️", "var(--success)"],
  defensa: ["🥋", "var(--orange)"], observacion: ["👁️", "var(--purple)"], ciudad: ["🌃", "#2dd4bf"],
  mentalidad: ["🧠", "#f472b6"], caminos: ["🧭", "var(--accent)"], reinicio: ["🔄", "var(--teal)"],
};
const SCENARIO_EMOJI = {
  tiron: "👜", "pelea-bar": "🍺", inconsciente: "🧍", "me-siguen": "👣", coche: "🚗",
  metro: "🚇", navaja: "🔪", puente: "🌉", venganza: "✊", incendio: "🔥",
  "suelo-patadas": "🆘", arrastran: "🚐", "cuchillo-tercero": "⚠️", retencion: "🤲", huye: "🏃",
};
const GEAR_STATUS = {
  recomendado: { label: "Recomendado", emoji: "✅", color: "var(--success)" },
  condicionado: { label: "Con condiciones", emoji: "⚠️", color: "var(--accent)" },
  prohibido: { label: "No llevar", emoji: "⛔", color: "var(--danger)" },
};
const JOURNAL_KINDS = {
  entrenamiento: { label: "Entrenamiento", emoji: "🏃", prompt: "¿Qué has entrenado? ¿Cómo te has sentido? ¿Alguna molestia?" },
  salida: { label: "Salida nocturna", emoji: "🌙", prompt: "Ruta, duración, qué has observado, qué harías distinto." },
  observacion: { label: "Observación", emoji: "👁️", prompt: "Describe de arriba abajo: edad aprox., altura, complexión, ropa, calzado, rasgo distintivo. Sin nombres ni datos que identifiquen a nadie." },
  estudio: { label: "Estudio", emoji: "📚", prompt: "¿Qué has aprendido hoy? Explícalo con tus palabras." },
  voluntariado: { label: "Voluntariado", emoji: "❤️", prompt: "¿Qué servicio has hecho? ¿Qué has aprendido de tus compañeros?" },
  reflexion: { label: "Reflexión", emoji: "✍️", prompt: "¿Por qué haces esto? ¿Cómo te sientes? ¿Qué te preocupa?" },
};
const KIM_POOL = [
  "🔑", "🚗", "🚲", "🔦", "📱", "☂️", "👜", "☕", "📕", "👓", "✂️", "🔨", "🔧", "🔔", "⏰", "📷",
  "🎧", "🎮", "💡", "🍃", "🔥", "💧", "🌙", "⭐", "❤️", "🏠", "✈️", "🚌", "🗺️", "🚩", "🏷️", "💳",
  "🎁", "💊", "✉️", "📌", "✏️", "🗑️", "🔒", "⚡", "👕", "🎸", "⚽", "🍎", "🧲", "🕯️", "🧭", "🪑",
];
const EXERCISE_EMOJI = {
  jacks: "🤸", squat: "🦵", pushup: "💪", bridge: "🍑", plank: "🧱", sideplank: "🧱", superman: "🦸",
  climbers: "⛰️", lunge: "🚶", dips: "🪑", burpee: "🔥", row: "🚣", bulgarian: "🦵", hollow: "🍌",
  shadow: "🥊", sprawl: "🤼", "ukemi-back": "🥋", "ukemi-side": "🥋", roll: "🔄", mobility: "🔃",
  hip: "🧘", hamstring: "🧘", breath: "🌬️", "jog-warm": "🚶", jog: "🏃", strides: "⚡", balance: "🧍",
  precision: "🎯", stepup: "🪜", quad: "🐾",
  "pushup-incline": "💪", "pushup-knee": "💪", "pushup-decline": "💪", "pushup-diamond": "💎", "pushup-archer": "🏹",
  pike: "🔺", "pike-elevated": "🔺", "row-towel": "🚪", "row-feet": "🚣", "row-towel-one": "🚪", hang: "🧗",
  "pullup-negative": "🧗", "pullup-assisted": "🧗", pullup: "🧗", "sit-stand": "🪑", "lunge-back": "🚶",
  "squat-jump": "🦘", "squat-pause": "🦵", "pistol-box": "🦵", "bridge-single": "🍑", "rdl-single": "🦩",
  deadbug: "🪲", birddog: "🐕", legraise: "🦵", "plank-taps": "🧱", march: "🥁", skaters: "⛸️", knees: "🦵",
  slips: "🥊", walk: "🚶",
};

/* ---------- Estado ---------- */

function defaultState() {
  return {
    profile: { alias: "", isAdult: true, onboarded: false, startDate: Date.now(), contactName: "", contactPhone: "" },
    xp: 0,
    completedTasks: [],
    completedLessons: [],
    scenarioBest: {},
    kimBest: 0,
    kimGames: 0,
    workouts: [],
    tests: [],
    journal: [],
    activeDays: [],
    outing: null,
    dojoClasses: {},
    dojoExam: [],
    dojoBelts: [],
    habitLog: {},
    rebootLog: {},
    rebootUntil: null,
    rebootBarriers: [],
    trainingPlan: null,
    weights: [],
    aiSessions: {},
    glowStart: null,
    glowCheckins: [],
    levelSuggestionSeen: null,
    careProfile: null,
    products: [],
    routineReview: null,
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return Object.assign(defaultState(), JSON.parse(raw));
  } catch (e) { /* almacenamiento no disponible */ }
  return defaultState();
}

let state = load();

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* sin espacio o bloqueado */ }
}

function commit(fn, rerender = true) {
  fn(state);
  save();
  if (rerender) render();
}

/* ---------- Utilidades ---------- */

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
const pad = (n) => String(n).padStart(2, "0");
const mmss = (s) => `${Math.floor(s / 60)}:${pad(s % 60)}`;
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fmtDate = (t, opts = { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) =>
  new Date(t).toLocaleString("es-ES", opts);
const telLink = (n) => `tel:${String(n).replace(/[^\d+]/g, "")}`;
const smsLink = (phone, body) => `sms:${String(phone).replace(/[^\d+]/g, "")}&body=${encodeURIComponent(body)}`;

function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove("show"), 1800);
}

function markActive() {
  const k = dayKey();
  if (!state.activeDays.includes(k)) state.activeDays.push(k);
}

function gainXP(n) {
  if (n > 0) {
    state.xp += n;
    toast(`+${n} XP`);
  }
}

function streak() {
  const days = new Set(state.activeDays);
  const d = new Date();
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

function programWeek() {
  const start = new Date(state.profile.startDate); start.setHours(0, 0, 0, 0);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.floor(Math.max(0, Math.round((today - start) / 86400000)) / 7) + 1;
}

function rank() { return [...RANKS].reverse().find((r) => state.xp >= r.minXP) || RANKS[0]; }
function nextRank(r) { return RANKS[RANKS.indexOf(r) + 1]; }
function rankProgress() {
  const r = rank(), n = nextRank(r);
  return n ? (state.xp - r.minXP) / (n.minXP - r.minXP) : 1;
}

const isDone = (task) => state.completedTasks.includes(task.id);
function completion(phase) {
  return phase.tasks.filter(isDone).length / phase.tasks.length;
}
function isUnlocked(phase) {
  if (phase.id === 0) return true;
  const prev = PHASES[phase.id - 1];
  return isUnlocked(prev) && completion(prev) >= 0.8;
}
function currentPhase() { return [...PHASES].reverse().find(isUnlocked) || PHASES[0]; }
function weeksLabel(p) {
  return p.id === PHASES.length - 1 ? `Semana ${p.weeks[0]}+` : `Semanas ${p.weeks[0]}–${p.weeks[1]}`;
}
function workoutsThisWeek() {
  const now = new Date();
  const monday = new Date(now); monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return state.workouts.filter((w) => w.date >= monday.getTime()).length;
}
const doneToday = (workoutID) => state.workouts.some((w) => w.workoutID === workoutID && dayKey(new Date(w.date)) === dayKey());
function logWorkout(w, minutes, feel = null) {
  commit((s) => {
    s.workouts.unshift({ id: String(Date.now()), date: Date.now(), workoutID: w.id, name: w.name, minutes, feel });
    gainXP(XP.workout); markActive();
    // Solo las sesiones del plan cuentan como el entreno del día; la postura marca su rutina.
    if (w.id.startsWith("plan-")) markHabit("entreno");
    if (w.id === "postura") { const k = dayKey(); s.habitLog[k] = s.habitLog[k] || []; if (!s.habitLog[k].includes("glow-postura")) s.habitLog[k].push("glow-postura"); }
  }, false);
}
function logDojoClass(b) {
  commit((s) => { s.dojoClasses[b.id] = (s.dojoClasses[b.id] || 0) + 1; gainXP(XP.dojoClass); markActive(); markHabit("dojo"); }, false);
}
/* ---------- Plan diario ---------- */

const AUTO_KINDS = ["entreno", "dojo", "leccion", "mision", "kim", "escenario", "bitacora", "test", "ruta", "mental", "reinicio"];
const BLOCKS = [["manana", "🌅", "Mañana"], ["tarde", "☀️", "Tarde"], ["noche", "🌙", "Noche"]];
const weekdayIndex = (d) => (d.getDay() + 6) % 7; // lunes = 0

function plan(date = new Date()) {
  const phase = currentPhase().id;
  const template = [...HABITS.weeks].reverse().find((w) => w.minPhase <= phase) || HABITS.weeks[0];
  const idx = weekdayIndex(date);
  let items;
  if (isRebootActive(date)) items = [...HABITS.daily, ...REBOOT.daily, ...REBOOT.week.days[idx]];
  else {
    items = [...HABITS.daily, ...template.days[idx]];
  }
  // El entreno físico del día siempre sale del plan personalizado.
  items = items.filter((i) => i.kind !== "entreno" && i.id !== "trote");
  if (!state.trainingPlan) {
    items.push({ id: "plan", block: "tarde", kind: "entreno", title: "Crea tu plan de entreno", detail: "8 preguntas y la app te dirá qué entrenar cada día, con progresión semana a semana.", minutes: 5, workout: null });
  } else {
    const s = planSessionFor(date);
    if (s) items.push({ id: "plan", block: "tarde", kind: "entreno", title: s.name, detail: s.focus, minutes: s.minutes, workout: s.id });
  }
  if (state.glowStart && date >= startOfDay(state.glowStart)) {
    items.push(...GLOW.daily);
    if (idx === 6) items.push(GLOW.weeklyCare);
    if (glowReviewDue(date) || glowCheckins().some((c) => dayKey(new Date(c.date)) === dayKey(date))) items.push(GLOW.review);
  }
  const last = state.tests[state.tests.length - 1];
  if (idx === 6 && (!last || date.getTime() - last.date >= 25 * 86400000)) items.push(HABITS.test);
  const order = BLOCKS.map((b) => b[0]);
  return items.map((it, i) => [it, i]).sort((a, b) => order.indexOf(a[0].block) - order.indexOf(b[0].block) || a[1] - b[1]).map((x) => x[0]);
}
const habitLogFor = (date) => (state.habitLog || {})[dayKey(date)] || [];
function habitDone(item, date = new Date()) {
  const log = habitLogFor(date);
  return log.includes(item.id) || (AUTO_KINDS.includes(item.kind) && log.includes(`kind:${item.kind}`));
}
function markHabit(kind) {
  state.habitLog = state.habitLog || {};
  const k = dayKey();
  const log = state.habitLog[k] || (state.habitLog[k] = []);
  if (!log.includes(`kind:${kind}`)) log.push(`kind:${kind}`);
}
function habitProgress(date = new Date()) {
  const items = plan(date);
  return { done: items.filter((i) => habitDone(i, date)).length, total: items.length };
}
function habitStreak() {
  const met = (d) => { const p = habitProgress(d); return p.total > 0 && p.done / p.total >= 0.8; };
  const d = new Date();
  if (!met(d)) d.setDate(d.getDate() - 1);
  let n = 0;
  while (met(d) && n < 3650) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function currentWeekDays() {
  const monday = new Date(); monday.setHours(12, 0, 0, 0);
  monday.setDate(monday.getDate() - weekdayIndex(monday));
  return [...Array(7)].map((_, i) => { const d = new Date(monday); d.setDate(monday.getDate() + i); return d; });
}
function nextLesson() {
  // Durante la semana de reinicio, primero las lecciones del módulo de reinicio.
  const modules = isRebootActive() ? [...MODULES.filter((m) => m.id === "reinicio"), ...MODULES.filter((m) => m.id !== "reinicio")] : MODULES;
  for (const m of modules) { const l = m.lessons.find((x) => !state.completedLessons.includes(x.id)); if (l) return [m, l]; }
  return null;
}
/** Título, detalle y enlace concretos de una tarea del plan. */
function resolveHabit(item) {
  const r = { title: item.title, detail: item.detail, href: null };
  switch (item.kind) {
    case "entreno": r.href = item.workout ? `#/entreno/${item.workout}` : "#/plan-test"; break;
    case "dojo": { const b = currentBelt(); r.title = `Clase del Dojo · cinturón ${b.name.toLowerCase()}`; r.href = `#/cinturon/${b.id}`; break; }
    case "leccion": {
      const n = nextLesson();
      if (n) { r.title = `Lección: ${n[1].title}`; r.detail = `${n[0].title} · ${n[1].minutes} min. Léela y márcala como aprendida.`; r.href = `#/leccion/${n[0].id}/${n[1].id}`; }
      else { r.title = "Repasa una lección"; r.detail = "Ya has aprendido todas las lecciones: repasa la que peor recuerdes."; r.href = "#/academia"; }
      break;
    }
    case "mision": {
      const p = currentPhase();
      const t = p.tasks.filter((x) => !isDone(x)).sort((a, b) => a.week - b.week)[0];
      if (t) { r.title = `Misión: ${t.title}`; r.detail = t.detail; } else { r.title = "Misiones de la fase completadas"; r.detail = "Repasa las misiones de tu fase o adelanta el test físico."; }
      r.href = `#/fase/${p.id}`;
      break;
    }
    case "ruta": {
      const route = currentRoute(), step = nextStep(route);
      r.title = step ? `${route.title}: ${step.title}` : `${route.title}: ruta completada`;
      r.detail = step ? step.detail : "Has completado todos los pasos de esta ruta. Elige otra en Más › Ruta a la autoridad.";
      r.href = `#/ruta/${route.id}`;
      break;
    }
    case "mental": { const p = practiceOfTheDay(); r.title = `Mente: ${p.title}`; r.detail = `${p.minutes} min. ${p.why}`; r.href = `#/practica/${p.id}`; break; }
    case "kim": r.href = "#/kim"; break;
    case "escenario": r.href = "#/escenarios"; break;
    case "bitacora": r.href = "#/bitacora-nueva/reflexion"; break;
    case "test": r.href = "#/test"; break;
    case "salida": r.href = "#/salida"; break;
    case "glow": r.href = item.id === "glow-revision" ? "#/glow-revision" : item.id === "glow-postura" ? "#/entreno/postura" : "#/glow"; break;
    case "reinicio": {
      const st = rebootStatus();
      if (st !== undefined) r.title = st ? "Check-in de reinicio: día libre" : "Check-in de reinicio: hecho";
      r.href = "#/reinicio";
      break;
    }
  }
  if (["leccion", "mision", "ruta", "mental"].includes(item.kind) && habitDone(item)) {
    r.detail = r.href && r.title !== item.title ? `Hecha. Si te apetece adelantar: ${r.title}.` : "Hecha.";
    r.title = item.title;
  }
  return r;
}

function habitRow(item) {
  const done = habitDone(item);
  const r = resolveHabit(item);
  return `
    <div class="card row top ${done ? "done" : ""}">
      <button class="check ${done ? "on" : ""}" data-act="toggle-habit" data-id="${item.id}" aria-label="Hecho">${done ? "✓" : ""}</button>
      <div class="grow stack" style="gap:6px">
        <p class="title task-title">${esc(r.title)}</p>
        <p class="small muted">${esc(r.detail)}</p>
        <div class="row">
          <div class="pills grow">${item.minutes ? pill(`⏱ ${item.minutes} min`, "var(--info)") : ""}${AUTO_KINDS.includes(item.kind) && !done ? pill("Se marca sola", "var(--muted)") : ""}</div>
          ${r.href ? `<a class="linkbtn small" style="font-weight:700;padding:4px 0" href="${r.href}">Ir →</a>` : ""}
        </div>
      </div>
    </div>`;
}

/* ---------- Entrenamiento mental ---------- */

const PRACTICE_EMOJI = { respiracion: "🌬️", anclaje: "🖐️", musculos: "🧘", pensamientos: "💬", logros: "⭐", escalera: "🪜", ensayo: "🧠", autocompasion: "✉️", red: "🤝" };
const practiceOfTheDay = () => MIND.practices[Math.floor(Date.now() / 86400000) % MIND.practices.length];
const breathingCircle = () => `<div class="breath"><div class="breath-circle"></div><p class="breath-label"><span>Inspira</span><span>Retén</span><span>Suelta</span><span>Retén</span></p></div>`;

function practiceRow(p, hi) {
  return link(`#/practica/${p.id}`, `<div class="tile-ico" style="--c:var(--purple)">${PRACTICE_EMOJI[p.id] || "🧠"}</div>
    <div class="grow"><p class="title">${esc(p.title)}</p><p class="tiny muted">${p.minutes} min</p></div>`, `card row chev ${hi ? "hi" : ""}`);
}

function viewMental() {
  const today = practiceOfTheDay();
  const mod = MODULES.find((m) => m.id === "fortaleza");
  return {
    title: "Entrenamiento mental", back: "#/mas",
    html: `<div class="stack">
      <p class="muted">${esc(MIND.intro)}</p>
      ${callout("info", MIND.professional)}
      <a class="btn" style="--c:var(--purple);color:#fff" href="#/sos-mental">💜 Momento difícil: calma guiada ahora</a>
      <a class="btn ghost" href="#/oraculo">💬 Oráculo: hablar ahora (chat y voz)</a>
      <a class="btn ghost" href="#/reinicio">🔄 Reinicio: recuperar el control de un hábito</a>
      ${section("Práctica de hoy", "☀️")}
      ${practiceRow(today, true)}
      ${section("Todas las prácticas", "📋")}
      ${MIND.practices.map((p) => practiceRow(p, false)).join("")}
      ${mod ? link(`#/modulo/${mod.id}`, `<div class="tile-ico" style="--c:var(--purple)">💜</div><div class="grow"><p class="title">${esc(mod.title)}</p><p class="tiny muted">${learnedCount(mod)}/${mod.lessons.length} lecciones</p></div>`) : ""}
    </div>`,
  };
}

function viewPractice(id) {
  const p = MIND.practices.find((x) => x.id === id);
  if (!p) return null;
  return {
    title: p.title, back: "#/mente",
    html: `<div class="stack lesson">
      <div class="row"><span style="font-size:2.2rem">${PRACTICE_EMOJI[p.id] || "🧠"}</span><div><p class="h2">${esc(p.title)}</p><p class="tiny muted">${p.minutes} minutos</p></div></div>
      ${callout("info", `**Por qué funciona:** ${p.why}`)}
      ${section("Paso a paso", "🔢")}
      <ol style="--c:var(--purple)">${p.steps.map((x) => `<li><span>${md(x)}</span></li>`).join("")}</ol>
      ${p.id === "respiracion" ? breathingCircle() : ""}
      <button class="btn" style="--c:var(--purple);color:#fff" data-act="practice-done" data-id="${p.id}">✓ Hecho (+${XP.mental} XP)</button>
      <p class="tiny muted">Si una práctica te remueve demasiado, para. Haz el ejercicio 5-4-3-2-1 y habla con alguien de confianza o con un profesional.</p>
    </div>`,
  };
}

function viewSOSMind() {
  const p = state.profile;
  const call = (label, number, color) => `<a class="card" style="color:${color};font-weight:700" href="${telLink(number)}">📞 ${label}</a>`;
  return {
    title: "Momento difícil", back: "#/base",
    html: `<div class="stack lesson">
      <p class="h2" style="font-size:1.3rem">Estás haciendo lo correcto. Vamos paso a paso.</p>
      ${breathingCircle()}
      <ol style="--c:var(--purple)">${MIND.sosSteps.map((x) => `<li><span>${md(x)}</span></li>`).join("")}</ol>
      ${section("Habla con alguien", "📞")}
      ${p.contactPhone ? call(`Llamar a ${esc(p.contactName || "tu contacto")}`, p.contactPhone, "var(--success)") : ""}
      ${call("024 · Atención a la conducta suicida (gratis, 24 h)", "024", "var(--purple)")}
      ${call("016 · Violencia de género (gratis, 24 h, no deja rastro)", "016", "var(--purple)")}
      ${call("112 · Si estás en peligro ahora", "112", "var(--danger)")}
      ${callout("info", "Para trabajar lo que viviste con ayuda profesional y gratuita: tu médico de cabecera o la **Oficina de Asistencia a las Víctimas del Delito** de tu provincia.")}
    </div>`,
  };
}

/* ---------- Reinicio ---------- */

function isRebootActive(date = new Date()) {
  if (!state.rebootUntil) return false;
  const start = new Date(state.rebootUntil);
  start.setDate(start.getDate() - REBOOT.length);
  return date >= start && date.getTime() < state.rebootUntil;
}
function rebootDaysLeft() {
  if (!isRebootActive()) return 0;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.max(1, Math.round((state.rebootUntil - today.getTime()) / 86400000));
}
const rebootStatus = (d = new Date()) => (state.rebootLog || {})[dayKey(d)];
function rebootStreak() {
  const d = new Date();
  if (rebootStatus(d) === undefined) d.setDate(d.getDate() - 1);
  let n = 0;
  while (rebootStatus(d) === true && n < 3650) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function bestRebootStreak() {
  const days = Object.keys(state.rebootLog || {}).filter((k) => state.rebootLog[k]).sort()
    .map((k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d, 12).getTime(); });
  let best = 0, run = 0;
  days.forEach((t, i) => { run = i > 0 && Math.round((t - days[i - 1]) / 86400000) === 1 ? run + 1 : 1; best = Math.max(best, run); });
  return best;
}

function rebootCard() {
  const n = rebootStreak();
  return link("#/reinicio", `<span style="font-size:1.5rem">🔄</span><div class="grow"><p class="title">Reinicio</p>
    <p class="small muted">${n} ${n === 1 ? "día libre" : "días libres"} · quedan ${rebootDaysLeft()} de ${REBOOT.length}</p></div>`);
}

function viewReboot() {
  const st = rebootStatus();
  const mod = MODULES.find((m) => m.id === "reinicio");
  const barriers = state.rebootBarriers || [];
  const days = [...Array(28)].map((_, i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - 27 + i); return d; });
  const dayColor = (v) => (v === true ? "var(--success)" : v === false ? "var(--teal)" : "var(--card-hi)");
  const streakN = rebootStreak();
  return {
    title: "Reinicio", back: "#/mas",
    html: `<div class="stack">
      <div class="grid2">${stat(streakN, streakN === 1 ? "día libre seguido" : "días libres seguidos", "🔥")}${stat(bestRebootStreak(), "tu mejor racha", "🏆")}</div>
      <div class="card stack" style="gap:10px">
        <p class="title">¿Cómo ha ido hoy?</p>
        ${st === true ? `<p style="color:var(--success)">Día libre. Uno más. Así se recupera el control.</p>`
          : st === false ? `<p class="muted">Has sido sincero, y eso ya es entrenar. Escribe en la Bitácora qué pasó justo antes y vuelve a empezar esta noche. Tu mejor racha sigue ahí.</p>
            <a class="linkbtn small" style="color:var(--teal);font-weight:700" href="#/bitacora-nueva/reflexion?t=${encodeURIComponent("Reinicio: qué pasó antes")}">✎ Escribir en la Bitácora</a>`
          : `<p class="small muted">Hazlo antes de dormir, con sinceridad. Las dos respuestas cuentan como hábito cumplido.</p>`}
        <div class="grid2">
          <button class="btn" style="--c:${st === true ? "var(--success)" : "var(--card-hi)"};${st === true ? "" : "color:var(--text)"}" data-act="reboot-checkin" data-v="1">✓ Hoy libre</button>
          <button class="btn" style="--c:${st === false ? "var(--teal)" : "var(--card-hi)"};${st === false ? "" : "color:var(--text)"}" data-act="reboot-checkin" data-v="0">↺ He recaído</button>
        </div>
      </div>
      <a class="btn" style="--c:var(--teal)" href="#/impulso">🌊 Tengo un impulso ahora</a>
      <div class="card hi stack" style="gap:10px">
        ${isRebootActive()
          ? `<p class="title" style="color:var(--teal)">🔄 Semana de reinicio activa</p>
            <p class="small muted">Te ${rebootDaysLeft() === 1 ? "queda 1 día" : `quedan ${rebootDaysLeft()} días`}. Tu plan diario se centra en la mente y los hábitos, con menos carga física.</p>
            <button class="linkbtn small muted" data-act="reboot-stop">Terminar antes</button>`
          : `<p class="small muted">${esc(REBOOT.intro)}</p>
            <button class="btn" style="--c:var(--teal)" data-act="reboot-start">▶ Empezar semana de reinicio (${REBOOT.length} días)</button>`}
      </div>
      <div class="card stack" style="gap:8px">
        <p class="title">Últimos 28 días</p>
        <div class="days28">${days.map((d) => { const v = rebootStatus(d); return `<span style="background:${dayColor(v)};${v === undefined ? "color:var(--muted)" : "color:#000"}">${d.getDate()}</span>`; }).join("")}</div>
        <p class="tiny muted">Verde: día libre · Turquesa: recaída (información, no fracaso) · Gris: sin check-in</p>
      </div>
      ${section("Barreras en tu entorno", "🔒")}
      <div class="card list" style="padding:4px 16px">${REBOOT.barriers.map((b, i) => `
        <button class="list-item" data-act="reboot-barrier" data-i="${i}"><span class="check sq ${barriers.includes(i) ? "on" : ""}">${barriers.includes(i) ? "✓" : ""}</span><span class="grow small">${esc(b)}</span></button>`).join("")}</div>
      ${mod ? section("Entiende lo que te pasa", "📖") + link(`#/modulo/${mod.id}`, `<div class="tile-ico" style="--c:var(--teal)">🔄</div><div class="grow"><p class="title">${esc(mod.title)}</p><p class="tiny muted">${learnedCount(mod)}/${mod.lessons.length} lecciones</p></div>`) : ""}
      ${callout("info", REBOOT.professional)}
    </div>`,
  };
}

let urgeStart = null;
const URGE_SECONDS = 15 * 60;
function urgeTimerHTML() {
  if (!urgeStart) return `<button class="btn" style="--c:var(--teal)" data-act="urge-start">⏱ Empezar 15 minutos</button>`;
  const left = Math.max(0, URGE_SECONDS - Math.floor((Date.now() - urgeStart) / 1000));
  return left > 0
    ? `<div class="card hi center stack" style="gap:8px"><div class="big-timer">${mmss(left)}</div>${bar(1 - left / URGE_SECONDS, "var(--teal)")}
        <p class="tiny muted">Sigue con una distracción. El impulso está bajando aunque no lo notes.</p></div>`
    : `<div class="card hi center stack" style="gap:8px"><p class="h2" style="color:var(--success)">La ola ha pasado.</p>
        <p class="small muted">Lo has surfeado. Cada vez que lo haces, el siguiente impulso llega con menos fuerza.</p></div>`;
}
setInterval(() => { const el = document.getElementById("urge-timer"); if (el && urgeStart) el.innerHTML = urgeTimerHTML(); }, 1000);

function viewUrge() {
  const p = state.profile;
  return {
    title: "La ola pasa", back: "#/reinicio",
    html: `<div class="stack lesson">
      <p class="h2" style="font-size:1.2rem">${esc(REBOOT.urgeIntro)}</p>
      <div id="urge-timer">${urgeTimerHTML()}</div>
      ${breathingCircle()}
      <ol style="--c:var(--teal)">${REBOOT.urgeSteps.map((x) => `<li><span>${md(x)}</span></li>`).join("")}</ol>
      ${section("Ideas para estos 15 minutos", "✨")}
      <ul style="--c:var(--teal)">${REBOOT.distractions.map((x) => `<li><span>${md(x)}</span></li>`).join("")}</ul>
      ${p.contactPhone ? `<a class="btn" style="--c:var(--success)" href="${telLink(p.contactPhone)}">📞 Llamar a ${esc(p.contactName || "tu contacto")}</a>` : ""}
      <p class="tiny muted">Si te sientes muy mal, no solo con el impulso, abre <a href="#/sos-mental" style="color:var(--purple)">Momento difícil</a> o habla con un profesional.</p>
    </div>`,
  };
}

/* ---------- Plan personalizado (copia de Store/PlanEngine.swift: si cambias una, cambia la otra) ---------- */

const PLAN_WEEKS = 12;
const PLAN_LEVELS = ["0–3", "4–10", "11–20", "Más de 20"];
const PLAN_LEVEL_NAMES = ["Principiante", "Básico", "Intermedio", "Avanzado"];
const PLAN_GOALS = {
  forma: ["⚡", "Ponerme en forma", "Fuerza, resistencia y agilidad equilibradas."],
  grasa: ["🔥", "Perder grasa", "Más ritmo, menos descanso y algo de déficit calórico."],
  musculo: ["🏋️", "Ganar músculo", "Más series, descansos más largos y algo de superávit."],
};
const PLAN_FOCUS = { pecho: ["💪", "Pecho y brazos"], espalda: ["🧗", "Espalda"], abdomen: ["🧱", "Abdomen y core"], piernas: ["🦵", "Piernas y glúteos"], resistencia: ["🏃", "Resistencia"] };
const PLAN_KIND = { A: ["💪", "Fuerza · Empuje y piernas"], B: ["🧗", "Fuerza · Tirón y cadera"], C: ["🥊", "Combate y condición"], D: ["🏃", "Resistencia"], E: ["🔥", "Cuerpo completo"] };
const DAY_SHORT = ["L", "M", "X", "J", "V", "S", "D"];
const DAY_LONG = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const defaultPlanAnswers = () => ({ goal: "forma", focus: [], level: 0, days: 3, minutes: 25, pullupBar: false, lowImpact: false, sex: "hombre", age: 25, heightCm: 175, weightKg: 75, targetKg: 72, start: Date.now() });

const planSchedule = (days) => (days === 4 ? [[0, "A"], [1, "B"], [3, "C"], [5, "D"]]
  : days === 5 ? [[0, "A"], [1, "B"], [2, "C"], [4, "E"], [5, "D"]] : [[0, "A"], [2, "B"], [4, "C"]]);
function mondayOf(date) { const d = new Date(date); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - weekdayIndex(d)); return d; }
function planWeekOf(a, date = new Date()) {
  const days = Math.round((mondayOf(date) - mondayOf(new Date(a.start))) / 86400000);
  return days < 0 ? 0 : Math.floor(days / 7) + 1;
}
const dayNumber = (d) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
const dateFromDayNumber = (n) => new Date(Math.floor(n / 10000), Math.floor(n / 100) % 100 - 1, n % 100, 12);
function planSession(a, date = new Date()) {
  const slot = planSchedule(a.days).find(([d]) => d === weekdayIndex(date));
  return planWeekOf(a, date) > 0 && slot ? planBuild(a, date, slot[1]) : null;
}
function planSessions(a, week) {
  const first = mondayOf(new Date(a.start));
  first.setDate(first.getDate() + (week - 1) * 7);
  return planSchedule(a.days).map(([day, kind]) => {
    const date = new Date(first);
    date.setDate(first.getDate() + day);
    return { day, date, workout: planBuild(a, date, kind) };
  });
}
const planCycleWeek = (w) => (w <= PLAN_WEEKS ? w : 9 + ((w - 9) % 4));
/** Sesión del plan para ese día (la adaptada por la IA si la hay). */
function planSessionFor(date = new Date()) {
  const a = state.trainingPlan, s = a && planSession(a, date);
  if (!s) return null;
  const ai = (state.aiSessions || {})[dayNumber(date)];
  return ai ? aiWorkout(ai, dayNumber(date), s.focus) : s;
}
function findWorkout(id) {
  const w = WORKOUTS.find((x) => x.id === id);
  if (w || !state.trainingPlan || !id) return w;
  let m = /^plan-ai-(\d{8})$/.exec(id);
  if (m) { const ai = (state.aiSessions || {})[m[1]]; return ai ? aiWorkout(ai, Number(m[1]), "Adaptada por tu entrenador IA") : null; }
  m = /^plan-d(\d{8})-([A-E])$/.exec(id);
  return m ? planBuild(state.trainingPlan, dateFromDayNumber(Number(m[1])), m[2]) : null;
}
const planDayOf = (id) => { const m = /^plan-(?:ai-|d)(\d{8})/.exec(id); return m ? m[1] : null; };
const planDone = (date) => state.workouts.some((w) => planDayOf(w.workoutID) === String(dayNumber(date)));
function planEstimate(blocks) {
  const s = blocks.reduce((t, b) => t + b.sets * ((b.seconds != null ? b.seconds : (parseInt(b.reps, 10) || 0) * 3 * (b.reps.includes("lado") ? 2 : 1)) + b.rest), 0);
  return Math.max(10, Math.round(s / 60));
}
const planBlock = (exercise, sets, reps, seconds, rest) => ({ exercise, sets, reps, seconds, rest });

/** Generador con semilla (mulberry32), igual que PlanEngine.Seeded en Swift. */
function seeded(seed) {
  let a = seed | 0;
  const next = () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return { next, index: (n) => Math.min(n - 1, Math.floor(next() * n)) };
}
const PLAN_FORMATS = ["series", "circuito", "superseries"];
const FORMAT_NAME = { circuito: "Circuito", superseries: "Superseries" };
const FORMAT_NOTE = {
  circuito: "Hoy en circuito: haz un ejercicio detrás de otro descansando solo 15 s y descansa al terminar cada vuelta.",
  superseries: "Hoy en superseries: ejercicios por parejas, uno detrás de otro, y descansas después de la pareja.",
};

function planBuild(a, date, kind) {
  const weekNumber = Math.max(1, planWeekOf(a, date));
  const w = planCycleWeek(weekNumber);
  const block = Math.floor((w - 1) / 4), deload = (w - 1) % 4 === 3, step = deload ? 0 : (w - 1) % 4;
  const focus = weekNumber > PLAN_WEEKS
    ? `Semana ${weekNumber} · Mantenimiento (repites el bloque Rendimiento)`
    : `Semana ${weekNumber} de ${PLAN_WEEKS} · Bloque ${PLAN.blocks[block]}${deload ? " · descarga" : ""}`;
  const note = deload ? PLAN.deloadNote : PLAN.blockNotes[block];
  const id = `plan-d${dayNumber(date)}-${kind}`;
  const rng = seeded(dayNumber(date));
  const blocks = [planBlock(PLAN.ex.mobility, 1, null, 90, 10)];
  if (kind === "D") {
    const available = Math.max(10, a.minutes - 5) * 60;
    let runNote = "Por zonas iluminadas o de día. ";
    if (a.lowImpact) {
      blocks.push(planBlock(PLAN.ex.briskWalk, 1, null, deload ? Math.floor(available * 3 / 4) : available, 0));
      runNote += "Caminata rápida: sin impacto para tus articulaciones.";
    } else if (a.level <= 1 || (w <= 4 && a.level === 2)) {
      const runS = Math.min(300, 60 + 30 * (w - 1)), walkS = w <= 4 ? 90 : 60;
      const rounds = Math.max(2, Math.floor(available / (runS + walkS)) - (deload ? 1 : 0));
      blocks.push(planBlock(PLAN.ex.easyRun, rounds, null, runS, walkS));
      runNote += "Intervalos de carrera: en cada descanso, camina en vez de pararte.";
    } else {
      blocks.push(planBlock(PLAN.ex.warmJog, 1, null, 300, 0));
      const main = Math.max(300, available - 300 - 240 - (deload ? 300 : 0));
      blocks.push(planBlock(PLAN.ex.easyRun, 1, null, Math.floor(main / 60) * 60, 60));
      const strides = 4 + 2 * rng.index(2);
      blocks.push(planBlock(PLAN.ex.strides, strides, null, 20, 40));
      runNote += `Carrera continua a ritmo de conversación y ${strides} progresivos al final.`;
    }
    return { id, name: PLAN_KIND.D[1], focus, place: "Exterior", minPhase: 0, minutes: planEstimate(blocks), notes: `${runNote} ${note}`, blocks, format: null };
  }
  const format = PLAN_FORMATS[rng.index(PLAN_FORMATS.length)];
  const baseSets = a.minutes >= 45 ? 4 : a.minutes >= 25 ? 3 : 2;
  const count = a.minutes >= 45 ? 7 : a.minutes >= 35 ? 6 : a.minutes >= 25 ? 5 : 4;
  const strengthRest = a.goal === "grasa" ? 40 : a.goal === "musculo" ? 75 : 60;
  const fastRest = a.goal === "grasa" ? 20 : 30;
  let slots = kind === "A" ? ["push", "leg", "push2", "core", "cardio", "hinge", "core2"]
    : kind === "B" ? ["pull", "hinge", "back", "core", "cardio", "leg", "core2"]
    : kind === "C" ? ["combat0", "cardio", "combat2", "combat1", "core", "combat3", "core2"]
    : ["leg", "push", "pull", "hinge", "core", "cardio", "push2"];
  if (a.goal === "grasa" && kind !== "C") slots = [slots[0], "cardio", ...slots.slice(1).filter((s) => s !== "cardio")];
  const chosen = slots.slice(0, count);
  if (chosen.length > 2) {
    for (let i = chosen.length - 1; i > 1; i--) {
      const j = 1 + rng.index(i);
      [chosen[i], chosen[j]] = [chosen[j], chosen[i]];
    }
  }
  const emphasis = { push: "pecho", push2: "pecho", pull: "espalda", back: "espalda", leg: "piernas", hinge: "piernas", core: "abdomen", core2: "abdomen" };
  for (const slot of chosen) {
    let move, easier = false;
    if (slot.startsWith("combat")) {
      move = PLAN.combat[Number(slot.slice(6))];
      if (a.lowImpact && move.impact) move = PLAN.cardio[0];
    } else {
      const moves = PLAN[slot in PLAN ? slot : "cardio"].filter((m) => !(a.lowImpact && m.impact));
      const top = Math.min(a.level + block, moves.length - 1);
      if (slot === "cardio" || slot === "core") move = moves[rng.index(top + 1)];
      else {
        easier = top > 0 && rng.next() < 0.35;
        move = moves[easier ? top - 1 : top];
      }
    }
    const fast = slot === "cardio" || slot.startsWith("combat"), core = slot === "core" || slot === "core2" || slot === "back";
    const sets = Math.max(1, baseSets + (a.focus.includes(emphasis[slot] || "resistencia") ? 1 : 0) - (deload ? 1 : 0));
    const rest = fast ? fastRest : core ? Math.max(30, strengthRest - 15) : strengthRest;
    if (move.seconds != null) blocks.push(planBlock(move.exercise, sets, null, move.seconds + 5 * step + (easier ? 10 : 0), rest));
    else {
      const base = move.reps ?? 8, reps = base + step * (base <= 6 ? 1 : 2) + (easier ? 2 : 0);
      blocks.push(planBlock(move.exercise, sets, move.perSide ? `${reps}/lado` : `${reps}`, null, rest));
    }
  }
  const name = [PLAN_KIND[kind][1], FORMAT_NAME[format]].filter(Boolean).join(" · ");
  const notes = [FORMAT_NOTE[format], note].filter(Boolean).join(" ");
  const workout = { id, name, focus, place: "Casa", minPhase: 0, minutes: 0, notes, blocks, format: format === "series" ? null : format };
  workout.minutes = planEstimate(expandWorkout(workout).blocks);
  return workout;
}

/** Bloques en el orden en que se hacen (copia de PlanEngine.expanded). */
function expandWorkout(w) {
  if (!w.format || w.blocks.length < 2) return w;
  const [warm, ...main] = w.blocks;
  const out = [warm];
  const one = (b, rest) => ({ ...b, sets: 1, rest });
  if (w.format === "circuito") {
    const rounds = Math.max(...main.map((b) => b.sets));
    for (let r = 0; r < rounds; r++) {
      const inRound = main.filter((b) => b.sets > r);
      inRound.forEach((b, i) => out.push(one(b, i === inRound.length - 1 ? (r === rounds - 1 ? 0 : 75) : 15)));
    }
  } else {
    for (let start = 0; start < main.length; start += 2) {
      const pair = main.slice(start, start + 2), sets = Math.max(...pair.map((b) => b.sets));
      for (let s = 0; s < sets; s++) {
        const active = pair.filter((b) => b.sets > s);
        active.forEach((b, i) => out.push(one(b, i === active.length - 1 ? b.rest : 10)));
      }
    }
  }
  return { ...w, blocks: out, format: null };
}

/** Ejercicio actual y siguiente de cada patrón (copia de PlanEngine.progression). */
function planProgression(a, week) {
  const block = Math.floor((planCycleWeek(Math.max(1, week)) - 1) / 4);
  const describe = (m) => (m.reps != null ? `${m.exercise.name} · ${m.reps}${m.perSide ? "/lado" : ""} rep.` : `${m.exercise.name} · ${m.seconds} s`);
  return [["push", "Empuje"], ["pull", "Tirón"], ["leg", "Piernas"], ["hinge", "Cadera"], ["core", "Core"]].map(([slot, label]) => {
    const moves = PLAN[slot].filter((m) => !(a.lowImpact && m.impact));
    const top = Math.min(a.level + block, moves.length - 1);
    const next = top + 1 < moves.length ? describe(moves[top + 1]) : null;
    return { label, current: describe(moves[top]), next, unlockWeek: next && block < 2 ? (block + 1) * 4 + 1 : null };
  });
}
function progressionCard(a, week) {
  return `<div class="card stack" style="gap:10px"><p class="title" style="color:var(--accent)">📈 Tu progresión</p>
    ${planProgression(a, week).map((p) => `<div><p class="tiny muted" style="font-weight:700;text-transform:uppercase">${p.label}</p>
      <p class="small" style="font-weight:700">${esc(p.current)}</p>
      ${p.next ? `<p class="tiny muted">Siguiente: ${esc(p.next)} · ${p.unlockWeek ? `semana ${p.unlockWeek}` : "próximo ciclo"}</p>` : `<p class="tiny" style="color:var(--success)">Nivel máximo de este ejercicio</p>`}</div>`).join("")}
    <p class="tiny muted">Cada semana suben las repeticiones o los segundos; cada 4 semanas, el ejercicio.</p></div>`;
}

function planNutrition(a, weight) {
  const bmi = weight / Math.pow(a.heightCm / 100, 2);
  const bmr = 10 * weight + 6.25 * a.heightCm - 5 * a.age + (a.sex === "hombre" ? 5 : -161);
  const tdee = bmr * (a.days >= 4 ? 1.55 : 1.375);
  const factor = a.age < 18 ? 1 : a.goal === "grasa" ? 0.85 : a.goal === "musculo" ? 1.1 : 1;
  const kcal = Math.round(Math.max(tdee * factor, a.sex === "hombre" ? 1500 : 1200) / 50) * 50;
  const ref = bmi > 30 ? a.targetKg : weight;
  const protein = Math.round(1.8 * ref), fat = Math.round(0.8 * ref);
  const carbs = Math.max(0, Math.trunc((kcal - protein * 4 - fat * 9) / 4));
  const diff = a.targetKg - weight;
  const weeksToTarget = Math.abs(diff) < 0.5 ? 0 : Math.ceil(Math.abs(diff) / (diff < 0 ? 0.5 : 0.25));
  return { bmi, kcal, protein, fat, carbs, waterLiters: Math.round(weight * 0.035 * 10) / 10, weeksToTarget };
}
const bmiLabel = (b) => (b < 18.5 ? "Bajo peso" : b < 25 ? "Normal" : b < 30 ? "Sobrepeso" : "Obesidad");
const currentWeight = () => (state.weights && state.weights.length ? state.weights[state.weights.length - 1].kg : state.trainingPlan?.weightKg);
const planSessionsDone = () => new Set(state.workouts.map((w) => planDayOf(w.workoutID)).filter(Boolean)).size;
const fmt1 = (n) => Number(n).toFixed(1).replace(".", ",");

function planCTA() {
  return link("#/plan-test", `<div class="tile-ico" style="background:var(--accent);color:#000">✨</div>
    <div class="grow"><p class="title">Crea tu plan de entreno</p><p class="small muted">8 preguntas y tendrás 12 semanas a tu medida, solo con tu cuerpo y el suelo.</p></div>`, "card hi chev row");
}

function planCard() {
  const a = state.trainingPlan, week = planWeekOf(a), today = planSessionFor(), done = planDone(new Date());
  return link("#/plan", `<div class="grow stack" style="gap:8px">
    <div class="row"><strong class="grow" style="color:var(--accent)">✨ Tu plan</strong><span class="tiny muted">${week > PLAN_WEEKS ? "Completado" : `Semana ${week} de ${PLAN_WEEKS}`}</span></div>
    ${bar(Math.min(1, (week - 1) / PLAN_WEEKS))}
    ${today ? `<p class="h2" style="font-size:1.2rem">Hoy: ${esc(today.name)}</p>
      <p class="small" style="color:${done ? "var(--success)" : "var(--muted)"}">${today.minutes} min · ${today.blocks.length - 1} ejercicios${done ? " · hecho ✓" : ""}</p>`
      : `<p class="h2" style="font-size:1.2rem">Hoy descansas</p><p class="small muted">Camina, estira o haz una clase suave del Dojo. El músculo crece descansando.</p>`}
  </div>`, "card hi chev row");
}

let quiz = null;
const QUIZ_STEPS = 8;
function quizOption(act, value, emoji, title, detail, selected) {
  return `<button class="card row quiz-opt ${selected ? "on" : ""}" data-act="${act}" data-v="${value}">
    <span class="tile-ico" style="${selected ? "background:var(--accent);color:#000" : ""}">${emoji}</span>
    <span class="grow stack" style="gap:2px;text-align:left"><span class="title">${esc(title)}</span>${detail ? `<span class="tiny muted">${esc(detail)}</span>` : ""}</span>
    <span class="check ${selected ? "on" : ""}">${selected ? "✓" : ""}</span></button>`;
}
function viewPlanQuiz() {
  if (!quiz) quiz = { step: 0, a: { ...defaultPlanAnswers(), ...(state.trainingPlan || {}), focus: [...(state.trainingPlan?.focus || [])] } };
  const a = quiz.a, step = quiz.step;
  const head = (t, sub) => `<p class="h2">${esc(t)}</p>${sub ? `<p class="muted">${esc(sub)}</p>` : ""}`;
  const num = (k, label, min, max, st) => `<div class="stepper"><span>${label}</span><div class="ctrl"><input type="number" inputmode="decimal" data-quiz="${k}" value="${a[k]}" min="${min}" max="${max}" step="${st}"></div></div>`;
  let body;
  switch (step) {
    case 0: body = head("¿Cuál es tu objetivo?", PLAN.intro) + Object.entries(PLAN_GOALS).map(([k, [e, t, d]]) => quizOption("quiz-set", `goal:${k}`, e, t, d, a.goal === k)).join(""); break;
    case 1: body = head("¿Qué zonas quieres reforzar?", "Elige las que quieras: tendrán una serie extra.") + Object.entries(PLAN_FOCUS).map(([k, [e, t]]) => quizOption("quiz-focus", k, e, t, "", a.focus.includes(k))).join(""); break;
    case 2: body = head("¿Cuántas flexiones puedes hacer seguidas?", "Con buena técnica, sin apoyar las rodillas. Sé sincero: el plan sube de nivel solo. Todo se hace sin material, solo con tu cuerpo y el suelo.") + PLAN_LEVELS.map((l, i) => quizOption("quiz-set", `level:${i}`, "💪", l, PLAN_LEVEL_NAMES[i], a.level === i)).join(""); break;
    case 3: body = head("¿Cuántos días a la semana?", "Contando solo el entreno físico. Las clases del Dojo y los hábitos siguen en tu plan diario.")
      + [[3, "Lunes, miércoles y viernes"], [4, "Lunes, martes, jueves y sábado"], [5, "De lunes a sábado menos el jueves"]].map(([d, t]) => quizOption("quiz-set", `days:${d}`, "📅", `${d} días`, t, a.days === d)).join(""); break;
    case 4: body = head("¿Cuánto tiempo por sesión?") + [[15, "Rápida, para días con poco tiempo"], [25, ""], [35, ""], [45, "Completa, para progresar más rápido"]].map(([m, t]) => quizOption("quiz-set", `minutes:${m}`, "⏱", `${m} minutos`, t, a.minutes === m)).join(""); break;
    case 5: body = head("¿Puedes saltar?", "Si te molestan las rodillas, vives en un piso con vecinos abajo o tienes mucho peso que perder, mejor sin impacto.")
      + quizOption("quiz-set", "lowImpact:0", "🦘", "Sí, con saltos", "", !a.lowImpact) + quizOption("quiz-set", "lowImpact:1", "🚶", "Sin impacto", "Cambia saltos y carrera por alternativas suaves", a.lowImpact); break;
    case 6: body = head("Tus datos", "Para calcular tus calorías y tu progreso. Solo se guardan en tu móvil.")
      + `<div class="segmented">${[["hombre", "Hombre"], ["mujer", "Mujer"]].map(([k, l]) => `<button class="${a.sex === k ? "on" : ""}" data-act="quiz-set" data-v="sex:${k}">${l}</button>`).join("")}</div>
      <div class="card">${num("age", "Edad (años)", 14, 80, 1)}${num("heightCm", "Altura (cm)", 140, 215, 1)}${num("weightKg", "Peso (kg)", 40, 200, 0.5)}${num("targetKg", "Peso objetivo (kg)", 40, 200, 0.5)}</div>`; break;
    default: {
      const n = planNutrition(a, a.weightKg);
      body = head("Tu plan está listo", "12 semanas en 3 bloques: Base, Construcción y Rendimiento. Cada 4 semanas subes un escalón en cada ejercicio.")
        + `<div class="grid3">${stat(a.days, "días/semana", "📅")}${stat(n.kcal, "kcal al día", "🔥")}${stat(fmt1(n.bmi), `IMC · ${bmiLabel(n.bmi)}`, "⚖️")}</div>
        ${n.weeksToTarget ? callout("tip", `A un ritmo sano, podrías llegar a **${fmt1(a.targetKg)} kg** en unas **${n.weeksToTarget} semanas**. Es una estimación: lo importante es la constancia.`) : ""}
        ${section("Tu primera semana", "📋")}
        ${planSessions(a, 1).map(({ day, workout }) => `<div class="card row"><strong style="color:var(--accent);width:24px">${DAY_SHORT[day]}</strong><span class="grow">${esc(workout.name)}</span><span class="small muted">${workout.minutes} min</span></div>`).join("")}
        <p class="tiny muted">Si tienes alguna lesión, problema de corazón o tensión alta, consulta antes con tu médico.</p>`;
    }
  }
  return {
    title: `Tu plan · ${step + 1}/${QUIZ_STEPS}`, back: state.trainingPlan ? "#/plan" : "#/entreno", hideTabs: true,
    html: `<div class="stack">${bar((step + 1) / QUIZ_STEPS)}${body}
      <div class="grid2" style="${step ? "" : "grid-template-columns:1fr"}">${step ? `<button class="btn ghost" data-act="quiz-back">Atrás</button>` : ""}
      <button class="btn" data-act="quiz-next">${step === QUIZ_STEPS - 1 ? "Crear mi plan" : "Siguiente"}</button></div></div>`,
  };
}

let planWeekSel = 0;
function viewPlan() {
  const a = state.trainingPlan;
  if (!a) return viewPlanQuiz();
  const current = Math.max(1, planWeekOf(a)), week = planWeekSel || current, today = weekdayIndex(new Date());
  const session = planSessionFor(), n = planNutrition(a, currentWeight());
  const weights = state.weights || [];
  return {
    title: "Tu plan", back: "#/entreno",
    html: `<div class="stack">
      ${planCard()}
      ${session ? `<a class="btn" href="#/entreno/${session.id}">▶ ${planDone(new Date()) ? "Repetir la sesión de hoy" : "Empezar la sesión de hoy"}</a>` : ""}
      <div class="grid3">${stat(planSessionsDone(), "sesiones hechas", "✅")}${stat(PLAN_LEVEL_NAMES[a.level], "nivel", "📊")}${stat(`${a.minutes}'`, "por sesión", "⏱")}</div>
      <div class="row"><div class="section grow">📅 Semana ${week}</div>
        <button class="linkbtn" data-act="plan-week" data-d="-1" ${week <= 1 ? "disabled" : ""}>‹</button>
        <button class="linkbtn" data-act="plan-week" data-d="1" ${week >= PLAN_WEEKS ? "disabled" : ""}>›</button></div>
      ${planSessions(a, week).map(({ day, date, workout: original }) => {
        const isToday = week === current && day === today, done = planDone(date);
        const workout = isToday ? planSessionFor() || original : original;
        return link(`#/entreno/${workout.id}`, `<div class="tile-ico" style="${done ? "background:var(--success);color:#000" : ""}">${done ? "✓" : PLAN_KIND[original.id.slice(-1)][0]}</div>
          <div class="grow"><p class="tiny" style="font-weight:700;color:${isToday ? "var(--accent)" : "var(--muted)"}">${DAY_LONG[day]}${isToday ? " · hoy" : ""}</p>
          <p class="title">${esc(workout.name)}</p><p class="tiny muted">${workout.minutes} min · ${workout.blocks.length - 1} ejercicios</p></div>`);
      }).join("")}
      ${planWeekOf(a) > PLAN_WEEKS ? `${callout("tip", "**¡Has completado las 12 semanas!** Haz un test físico y empieza un ciclo nuevo un nivel más arriba.")}
        <button class="btn" style="--c:var(--success)" data-act="plan-cycle">⬆ Empezar el siguiente ciclo</button>` : ""}
      ${suggestionBanner()}
      ${progressionCard(a, week)}
      <div class="grid2"><button class="btn ghost" data-act="plan-level" data-d="-1" ${a.level === 0 ? "disabled" : ""}>⬇ Me cuesta mucho</button>
        <button class="btn ghost" data-act="plan-level" data-d="1" ${a.level === 3 ? "disabled" : ""}>⬆ Me resulta fácil</button></div>
      <p class="tiny muted">Nivel actual: ${PLAN_LEVEL_NAMES[a.level]}. Cambiarlo ajusta los ejercicios desde hoy sin perder tus semanas.</p>
      ${section("Nutrición y peso", "🍽️")}
      ${link("#/nutricion", `<span style="font-size:1.6rem">🍽️</span><div class="grow"><p class="title">Tu nutrición</p><p class="small muted">${n.kcal} kcal · ${n.protein} g de proteína · ${fmt1(n.waterLiters)} L de agua</p></div>`)}
      <div class="card stack" style="gap:10px">
        <div class="row"><div class="grow"><p class="title">Peso</p><p class="tiny muted">Objetivo: ${fmt1(a.targetKg)} kg</p></div><strong style="font-size:1.4rem">${fmt1(currentWeight())} kg</strong></div>
        ${weights.length >= 2 ? chartSVG(weights.map((w) => ({ date: w.date, value: w.kg })), false) : ""}
        <div class="row"><input type="number" inputmode="decimal" step="0.1" min="40" max="200" id="weight-input" value="${currentWeight()}" style="flex:1">
          <button class="btn" style="width:auto;padding:12px 16px" data-act="weight-add">＋ Registrar</button></div>
        <p class="tiny muted">Pésate como mucho una vez por semana, el mismo día y en ayunas.</p>
      </div>
      ${section("Ajustes", "⚙️")}
      <button class="btn ghost" data-act="plan-redo">🔄 Rehacer el cuestionario</button>
      <button class="linkbtn small" style="color:var(--danger)" data-act="plan-delete">Borrar el plan</button>
      <p class="tiny muted">Al rehacer el cuestionario el plan vuelve a empezar en la semana 1. Si al terminar las 12 semanas haces más flexiones, elige un nivel más alto.</p>
    </div>`,
  };
}

function viewNutrition() {
  const a = state.trainingPlan;
  if (!a) return null;
  const n = planNutrition(a, currentWeight());
  const list = (items) => `<ul style="--c:var(--orange)">${items.map((x) => `<li><span>${md(x)}</span></li>`).join("")}</ul>`;
  return {
    title: "Nutrición", back: "#/plan",
    html: `<div class="stack lesson">
      <p class="muted">${esc(PLAN.nutritionIntro)}</p>
      <div class="card hi center"><div class="big-timer" style="font-size:3rem">${n.kcal}</div><p class="small muted">kcal al día · ${PLAN_GOALS[a.goal][1].toLowerCase()}</p></div>
      <div class="grid3">${stat(`${n.protein} g`, "proteína", "🍗")}${stat(`${n.carbs} g`, "hidratos", "🍚")}${stat(`${n.fat} g`, "grasa", "🫒")}</div>
      <div class="grid2">${stat(`${fmt1(n.waterLiters)} L`, "agua", "💧")}${stat(fmt1(n.bmi), `IMC · ${bmiLabel(n.bmi)}`, "⚖️")}</div>
      ${a.age < 18 ? callout("info", "Como eres menor de edad, las calorías son las de mantenimiento: estás creciendo y no conviene hacer dieta sin supervisión.") : ""}
      ${callout("warning", PLAN.nutritionWarning)}
      ${section("El método del plato", "🍽️")}${list(PLAN.plate)}
      ${section("Un día de ejemplo", "☀️")}${list(PLAN.sampleDay)}
      ${section("Claves", "💡")}${list(PLAN.nutritionTips)}
      <p class="tiny muted">El IMC no distingue músculo de grasa: si entrenas fuerza, fíjate también en el espejo y en cómo te queda la ropa.</p>
    </div>`,
  };
}

function viewMallorca() {
  return {
    title: "En Mallorca", back: "#/autoridad",
    html: `<div class="stack lesson">${AUTHORITY.mallorca.map((b) => lessonBlock(b, "var(--info)")).join("")}</div>`,
  };
}

/* ---------- Animaciones de los ejercicios ---------- */

const MOTION_BY_EXERCISE = {};
MOTIONS.forEach((m) => m.exercises.forEach((e) => { MOTION_BY_EXERCISE[e] = m; }));
const videoURL = (ex) => `https://www.youtube.com/results?search_query=${encodeURIComponent(`${ex.name} ejercicio técnica correcta`)}`;
const MOTION_LINES = [[1, 5, "far"], [5, 6, "far"], [2, 9, "far"], [9, 10, "far"], [1, 2, "torso"], [2, 7, ""], [7, 8, ""], [1, 3, ""], [3, 4, ""]];

function motionSVG(exercise, size = 96) {
  const m = MOTION_BY_EXERCISE[exercise.id];
  if (!m) return `<div class="motion motion-empty" style="width:${size}px;height:${size}px">${EXERCISE_EMOJI[exercise.id] || "💪"}</div>`;
  const props = [];
  for (let i = 0; i + 3 < m.props.length; i += 4) props.push(`<line class="prop" x1="${m.props[i]}" y1="${m.props[i + 1]}" x2="${m.props[i + 2]}" y2="${m.props[i + 3]}"/>`);
  return `<svg class="motion" data-motion="${m.id}" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="Animación: ${esc(exercise.name)}">
    <line class="floor" x1="2" y1="93" x2="98" y2="93"/>${props.join("")}
    ${MOTION_LINES.map(([, , c]) => `<line class="${c}"/>`).join("")}<circle r="5"/></svg>`;
}

function motionPose(m, t) {
  const n = m.frames.length;
  if (n < 2) return m.frames[0];
  const pos = ((t / 1000) % m.seconds) / (m.seconds / n);
  const i = Math.floor(pos) % n, raw = pos - Math.floor(pos), k = raw * raw * (3 - 2 * raw);
  const a = m.frames[i], b = m.frames[(i + 1) % n];
  return a.map((v, j) => v + (b[j] - v) * k);
}

function animateMotions(t) {
  document.querySelectorAll("svg.motion[data-motion]").forEach((svg) => {
    const m = MOTIONS.find((x) => x.id === svg.dataset.motion);
    const p = motionPose(m, t);
    const lines = svg.querySelectorAll("line:not(.floor):not(.prop)");
    MOTION_LINES.forEach(([a, b], i) => {
      lines[i].setAttribute("x1", p[a * 2].toFixed(1)); lines[i].setAttribute("y1", p[a * 2 + 1].toFixed(1));
      lines[i].setAttribute("x2", p[b * 2].toFixed(1)); lines[i].setAttribute("y2", p[b * 2 + 1].toFixed(1));
    });
    const head = svg.querySelector("circle");
    head.setAttribute("cx", p[0].toFixed(1)); head.setAttribute("cy", p[1].toFixed(1));
  });
  requestAnimationFrame(animateMotions);
}
requestAnimationFrame(animateMotions);

/* ---------- Entrenador IA (copia de GroqCoach.swift) ---------- */

const GROQ_BASE = "https://api.groq.com/openai/v1";
const GROQ_DEFAULT_MODEL = "llama-3.3-70b-versatile";
const GROQ_KEY = "justiciero.groq.key", GROQ_MODEL = "justiciero.groq.model";
const IMPACT_IDS = ["jacks", "burpee", "skaters", "squat-jump", "sprawl", "precision"];
const COACH_REQUESTS = [
  ["Estoy cansado", "Hoy estoy cansado o he dormido mal: baja el volumen y la intensidad, pero que siga siendo útil."],
  ["Poco tiempo", "Hoy solo tengo unos 15 minutos: haz una versión corta e intensa."],
  ["Más caña", "Hoy me siento fuerte: sube un poco el reto sin cambiar el tipo de sesión."],
  ["Sorpréndeme", "Cámbiame los ejercicios por otros que trabajen lo mismo, para no aburrirme."],
];
// La clave se guarda aparte del progreso: no sale en la copia de seguridad.
const groqKey = () => { try { return localStorage.getItem(GROQ_KEY) || ""; } catch (e) { return ""; } };
const groqModel = () => { try { return localStorage.getItem(GROQ_MODEL) || GROQ_DEFAULT_MODEL; } catch (e) { return GROQ_DEFAULT_MODEL; } };
let coach = { loading: false, error: null };

function coachMessages(w, a, request) {
  const library = EXERCISES.filter((e) => !(a.lowImpact && IMPACT_IDS.includes(e.id)))
    .map((e) => `${e.id}: ${e.name}`).join("\n");
  const sessionText = w.blocks.map((b) => `- ${b.exercise.id} (${b.exercise.name}): ${b.sets} series de ${b.reps != null ? `${b.reps} repeticiones` : `${b.seconds || 0} s`}, descanso ${b.rest} s`).join("\n");
  const system = 'Eres un entrenador personal prudente que adapta sesiones de entrenamiento en casa solo con el peso corporal y el suelo, sin ningún material (ni sillas, ni mesas, ni toallas, ni barras). '
    + 'Respondes SOLO con JSON válido con esta forma: '
    + '{"title": "nombre corto de la sesión", "notes": "1 a 3 frases en español explicando el cambio", '
    + '"blocks": [{"id": "id del ejercicio", "sets": 3, "reps": "10" o null, "seconds": 30 o null, "rest": 60}]}. '
    + 'Reglas: usa únicamente ids de la lista de ejercicios disponibles; cada bloque lleva reps (texto, puede ser "8/lado") o seconds, nunca los dos; '
    + 'empieza con "mobility" de 60 a 120 segundos; entre 4 y 9 bloques; sets entre 1 y 6; rest entre 10 y 120. '
    + 'Si la persona menciona dolor o una molestia, evita cargar esa zona y en notes recomiéndale parar si duele y consultar a un profesional si persiste. '
    + 'No inventes ejercicios, no des consejos médicos y escribe en español de España.';
  const user = `Perfil: nivel ${PLAN_LEVEL_NAMES[a.level].toLowerCase()}, objetivo ${PLAN_GOALS[a.goal][1].toLowerCase()}, `
    + `${a.lowImpact ? "sin saltos ni impacto" : "puede saltar"}, entrena en casa sin ningún material.\n`
    + `Sesión de hoy (${w.name}, unos ${w.minutes} minutos):\n${sessionText}\nPetición: ${request}\nEjercicios disponibles (id: nombre):\n${library}`;
  return [{ role: "system", content: system }, { role: "user", content: user }];
}

async function groqFetch(path, key, body) {
  const res = await fetch(GROQ_BASE + path, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${key}`, ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) {
    const err = new Error(res.status === 401 ? "La clave de Groq no es válida. Revísala en Más › Entrenador IA."
      : res.status === 429 ? "Has llegado al límite de uso de Groq. Prueba en un rato." : `Groq ha respondido con un error (${res.status}). ${text.slice(0, 160)}`);
    err.status = res.status; err.body = text;
    throw err;
  }
  return JSON.parse(text);
}

async function groqPickModel(key) {
  const ids = ((await groqFetch("/models", key)).data || []).map((m) => m.id)
    .filter((id) => !["whisper", "tts", "guard", "prompt", "playai", "orpheus"].some((x) => id.toLowerCase().includes(x)));
  for (const p of ["llama-3.3-70b", "gpt-oss-120b", "llama-4", "qwen", "llama"]) { const id = ids.find((x) => x.toLowerCase().includes(p)); if (id) return id; }
  if (!ids.length) throw new Error("No hay modelos de texto disponibles en tu cuenta de Groq.");
  return ids[0];
}

function validateAI(json, a) {
  if (!Array.isArray(json.blocks)) throw new Error("La respuesta de la IA no era válida: faltan los bloques. Prueba otra vez.");
  const known = new Set(EXERCISES.map((e) => e.id));
  const clamp = (v, lo, hi, d) => Math.min(hi, Math.max(lo, Number.isFinite(Number(v)) ? Math.trunc(Number(v)) : d));
  const blocks = [];
  for (const item of json.blocks.slice(0, 12)) {
    const id = item && item.id;
    if (!known.has(id) || (a.lowImpact && IMPACT_IDS.includes(id))) continue;
    let reps = typeof item.reps === "number" ? String(item.reps) : typeof item.reps === "string" && item.reps.trim() ? item.reps.slice(0, 15) : null;
    const seconds = item.seconds != null && Number.isFinite(Number(item.seconds)) ? clamp(item.seconds, 5, 3600, 30) : null;
    if (reps == null && seconds == null) continue;
    if (seconds != null) reps = null;
    blocks.push({ id, sets: clamp(item.sets, 1, 6, 1), reps, seconds, rest: clamp(item.rest, 0, 180, 30) });
  }
  if (!blocks.length || blocks[0].id !== "mobility") blocks.unshift({ id: "mobility", sets: 1, reps: null, seconds: 90, rest: 10 });
  if (blocks.length < 3) throw new Error("La respuesta de la IA no era válida: muy pocos ejercicios válidos. Prueba otra vez.");
  return { title: String(json.title || "Sesión adaptada").slice(0, 60), notes: String(json.notes || "").slice(0, 500), blocks };
}

async function coachAdapt(request) {
  const key = groqKey(), a = state.trainingPlan, original = a && planSession(a);
  if (!key || !original || coach.loading) return;
  coach = { loading: true, error: null };
  render();
  const call = async (model) => {
    const data = await groqFetch("/chat/completions", key, { model, temperature: 0.6, response_format: { type: "json_object" }, messages: coachMessages(original, a, request) });
    return validateAI(JSON.parse(data.choices[0].message.content), a);
  };
  try {
    let ai;
    try { ai = await call(groqModel()); } catch (e) {
      if (!((e.status === 400 || e.status === 404) && /model/.test(e.body || ""))) throw e;
      const model = await groqPickModel(key);
      try { localStorage.setItem(GROQ_MODEL, model); } catch (_) { /* sin almacenamiento */ }
      ai = await call(model);
    }
    commit((s) => { s.aiSessions = s.aiSessions || {}; s.aiSessions[dayNumber(new Date())] = ai; }, false);
    coach = { loading: false, error: null };
    location.hash = `#/entreno/plan-ai-${dayNumber(new Date())}`;
    render();
  } catch (e) {
    coach = { loading: false, error: e instanceof SyntaxError ? "La respuesta de la IA no era válida. Prueba otra vez." : e.message };
    render();
  }
}

function aiWorkout(ai, day, focus) {
  const byId = Object.fromEntries(EXERCISES.map((e) => [e.id, e]));
  const blocks = ai.blocks.filter((b) => byId[b.id]).map((b) => planBlock(byId[b.id], b.sets, b.reps, b.seconds, b.rest));
  return { id: `plan-ai-${day}`, name: `${ai.title} · IA`, focus, place: "Casa", minPhase: 0, minutes: planEstimate(blocks), notes: ai.notes || null, blocks, format: null };
}

function coachSection(w) {
  if (!groqKey()) {
    return `<div class="card stack" style="gap:8px"><p class="title" style="color:var(--accent)">✨ Entrenador IA</p>
      <p class="small muted">Añade tu clave de Groq y podrás adaptar la sesión de hoy a cómo te encuentras.</p>
      <a class="btn ghost" href="#/ia">🔑 Configurar el entrenador IA</a></div>`;
  }
  return `<div class="card stack" style="gap:10px"><p class="title" style="color:var(--accent)">✨ Entrenador IA</p>
    <p class="small muted">¿Cómo estás hoy? La IA ajusta la sesión usando solo ejercicios de la app.</p>
    <div class="grid2">${COACH_REQUESTS.map(([label], i) => `<button class="btn ghost small" data-act="coach" data-i="${i}" ${coach.loading ? "disabled" : ""}>${label}</button>`).join("")}</div>
    <div class="row"><input id="coach-text" placeholder="O cuéntale qué te pasa…" style="flex:1">
      <button class="btn" style="width:auto;padding:12px 16px" data-act="coach-custom" ${coach.loading ? "disabled" : ""}>Adaptar</button></div>
    ${coach.loading ? `<p class="small center muted">Pensando tu sesión…</p>` : ""}
    ${coach.error ? `<p class="small" style="color:var(--danger)">${esc(coach.error)}</p>` : ""}
    ${w.id.startsWith("plan-ai-") ? `<button class="linkbtn small muted" data-act="coach-reset">Volver a la sesión original</button>` : ""}
  </div>`;
}

function viewCoachSettings() {
  const has = !!groqKey();
  return {
    title: "Entrenador IA", back: "#/mas",
    html: `<div class="stack">
      <p class="muted">El entrenador IA adapta la sesión de hoy a cómo estás (cansado, poco tiempo, una molestia…) usando la API de Groq.</p>
      <div class="card stack" style="gap:10px">
        <p class="title">Clave de Groq</p>
        ${has ? `<p class="small" style="color:var(--success)">✓ Clave guardada en este dispositivo</p>` : ""}
        <input id="groq-key" type="password" autocomplete="off" placeholder="gsk_…">
        <button class="btn" data-act="groq-save">Guardar clave</button>
        ${has ? `<div class="grid2"><button class="btn ghost" data-act="groq-test">Probar conexión</button><button class="btn ghost" style="color:var(--danger)" data-act="groq-delete">Borrar clave</button></div>` : ""}
        <p class="small muted" id="groq-status"></p>
      </div>
      <div class="card stack" style="gap:8px"><p class="title">Modelo</p>
        <input id="groq-model" value="${esc(groqModel())}" autocomplete="off">
        <button class="btn ghost" data-act="groq-model">Guardar modelo</button>
        <p class="tiny muted">Si el modelo deja de existir, la app elige otro disponible automáticamente.</p></div>
      ${callout("info", "Pega tu clave de API de Groq (la puedes reutilizar de otro proyecto o crear una gratis en console.groq.com/keys). Se guarda solo en este navegador, aparte de tu progreso: no se sube a GitHub ni sale en la copia de seguridad. Al adaptar una sesión se envía a Groq tu sesión de hoy, tu nivel y lo que escribas; nada más.")}
      <a class="btn ghost" href="https://console.groq.com/keys" target="_blank" rel="noopener">Abrir la consola de Groq</a>
    </div>`,
  };
}

/* ---------- Glow up (copia de Store/GlowEngine.swift: si cambias una, cambia la otra) ---------- */

const GLOW_POSE_EMOJI = { frente: "🧍", perfil: "🚶", espalda: "🔙", cara: "🙂" };
const GLOW_PILLAR_EMOJI = { fisico: "💪", habitos: "✅", cuidado: "💧", imagen: "👕", mente: "🧠" };
const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const glowClamp = (v) => Math.round(Math.min(100, Math.max(0, v)));
const glowRating = (v) => (v == null ? null : (v - 1) * 25);
function glowAverage(values) {
  const known = values.filter((v) => v != null);
  return known.length ? Math.round(known.reduce((a, b) => a + b, 0) / known.length) : null;
}
function glowTotal(pillars) {
  let sum = 0, weights = 0;
  for (const p of GLOW.pillars) if (pillars[p.id] != null) { sum += pillars[p.id] * p.weight; weights += p.weight; }
  return weights ? Math.round(sum / weights) : 0;
}
function glowPotential(score) {
  const pillars = {};
  for (const p of GLOW.pillars) { const v = score.pillars[p.id] ?? 50; pillars[p.id] = Math.round(v + (100 - v) * p.gain); }
  return glowTotal(pillars);
}
function glowLevers(score, count = 3) {
  const size = {}, weight = {};
  GLOW.levers.forEach((l) => { size[l.pillar] = (size[l.pillar] || 0) + 1; });
  GLOW.pillars.forEach((p) => { weight[p.id] = p.weight; });
  return GLOW.levers.map((l) => [l, score.components[l.id] == null ? 0 : (100 - score.components[l.id]) * weight[l.pillar] / size[l.pillar]])
    .filter(([, impact]) => impact > 0).sort((a, b) => b[1] - a[1]).slice(0, count).map(([l]) => l);
}
const glowLabel = (t) => (t < 40 ? "Arrancando" : t < 60 ? "En marcha" : t < 75 ? "Buen nivel" : t < 90 ? "Glow up avanzado" : "Versión élite");
const glowCheckins = () => state.glowCheckins || [];
const lastCheckin = (before = new Date()) => glowCheckins().filter((c) => c.date <= before.getTime()).sort((a, b) => a.date - b.date).pop() || null;
function nextGlowReview() {
  if (!state.glowStart) return null;
  const last = lastCheckin();
  if (!last) return startOfDay(new Date());
  const d = startOfDay(last.date); d.setDate(d.getDate() + GLOW.interval);
  return d;
}
function glowReviewDue(date = new Date()) {
  const next = nextGlowReview();
  return !!next && startOfDay(date) >= next && !glowCheckins().some((c) => dayKey(new Date(c.date)) === dayKey(date));
}
function glowWindow(date, start) {
  const first = start != null ? startOfDay(start) : null;
  return [...Array(28)].map((_, i) => { const d = new Date(date); d.setDate(d.getDate() - i); return d; })
    .filter((d) => !first || startOfDay(d) >= first);
}
const glowRatio = (days, minimum, fn) => (days.length >= minimum ? glowClamp(days.filter(fn).length / days.length * 100) : null);
const glowLogged = (id, date) => habitLogFor(date).includes(id);

function glowScore(date = new Date(), checkin = null) {
  const c = checkin || lastCheckin(date);
  const r = (c && c.ratings) || {};
  const comp = {};
  const height = (c && c.heightCm) || (state.trainingPlan ? state.trainingPlan.heightCm : null);
  if (c && c.waistCm && height) { const whtr = c.waistCm / height; comp.cintura = whtr < 0.4 ? 85 : glowClamp(100 - Math.max(0, whtr - 0.45) * 400); }
  if (c && c.shouldersCm && c.waistCm) comp.forma = glowClamp((c.shouldersCm / c.waistCm - 1.1) / 0.5 * 100);
  const test = state.tests.filter((t) => t.date <= date.getTime()).pop();
  if (test) {
    const parts = [test.pushups / 40, test.plankSeconds / 120, test.burpees / 20, test.squats / 50];
    comp.test = glowClamp(parts.map((p) => Math.min(1, p)).reduce((a, b) => a + b, 0) / parts.length * 100);
  }
  const plan = state.trainingPlan;
  if (plan) {
    const all = glowWindow(date, plan.start), days = all.filter((d) => planSession(plan, d));
    if (all.length >= 7 && days.length) comp.constancia = glowClamp(days.filter((d) => planDone(d)).length / days.length * 100);
  } else {
    const since = new Date(date); since.setDate(since.getDate() - 27);
    const count = state.workouts.filter((w) => w.date >= since.getTime() && w.date <= date.getTime()).length;
    if (count > 0) comp.constancia = glowClamp(count / 12 * 100);
  }
  const habitDays = glowWindow(date, state.profile.startDate);
  if (habitDays.length >= 3) {
    const progress = habitDays.map((d) => { const p = habitProgress(d); return p.total ? Math.min(1, p.done / p.total) : 0; });
    comp.dia = glowClamp(progress.reduce((a, b) => a + b, 0) / progress.length * 100);
    comp.sueno = glowRatio(habitDays, 3, (d) => glowLogged("dormir", d));
    comp.mente = glowRatio(habitDays, 3, (d) => glowLogged("kind:mental", d));
  }
  const rebootDays = habitDays.map((d) => rebootStatus(d)).filter((v) => v !== undefined);
  if (rebootDays.length) comp.reinicio = glowClamp(rebootDays.filter(Boolean).length / rebootDays.length * 100);
  const glowDays = glowWindow(date, state.glowStart);
  const skin = glowRatio(glowDays, 7, (d) => glowLogged("glow-piel-am", d) && glowLogged("glow-piel-pm", d));
  const night = glowRatio(glowDays, 7, (d) => glowLogged("glow-piel-pm", d));
  const posture = glowRatio(glowDays, 7, (d) => glowLogged("glow-postura", d));
  const sundays = glowDays.filter((d) => d.getDay() === 0);
  const weekly = !sundays.length || glowDays.length < 7 ? null : glowRatio(sundays, 1, (d) => glowLogged("glow-cuidado", d));
  comp.piel = glowAverage([glowRating(r.piel), skin]);
  comp.pelo = glowAverage([glowRating(r.pelo), weekly]);
  comp.sonrisa = glowAverage([glowRating(r.sonrisa), night]);
  comp.estilo = glowRating(r.estilo);
  comp.postura = glowAverage([glowRating(r.postura), posture]);
  comp.animo = glowAverage([glowRating(r.energia), glowRating(r.confianza)]);
  Object.keys(comp).forEach((k) => { if (comp[k] == null) delete comp[k]; });
  const pillars = {};
  for (const p of GLOW.pillars) {
    const v = glowAverage(GLOW.levers.filter((l) => l.pillar === p.id).map((l) => comp[l.id] ?? null));
    if (v != null) pillars[p.id] = v;
  }
  return { total: glowTotal(pillars), pillars, components: comp };
}

/* Fotos: se guardan en IndexedDB de este navegador, nunca en el progreso exportado. */
let glowDB = null;
function photoStore(mode) {
  glowDB = glowDB || new Promise((resolve, reject) => {
    const req = indexedDB.open("justiciero-glow", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("photos");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return glowDB.then((db) => db.transaction("photos", mode).objectStore("photos"));
}
const idbDone = (req) => new Promise((resolve, reject) => { req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error); });
const photoPut = async (name, blob) => idbDone((await photoStore("readwrite")).put(blob, name));
const photoGet = async (name) => idbDone((await photoStore("readonly")).get(name));
const photoDel = async (name) => { delete photoURLs[name]; return idbDone((await photoStore("readwrite")).delete(name)); };
const photoClear = async () => idbDone((await photoStore("readwrite")).clear());
const photoURLs = {};
async function photoURL(name) {
  if (!photoURLs[name]) { const blob = await photoGet(name); if (blob) photoURLs[name] = URL.createObjectURL(blob); }
  return photoURLs[name];
}
function hydratePhotos() {
  document.querySelectorAll("img[data-photo]").forEach(async (img) => {
    const url = await photoURL(img.dataset.photo).catch(() => null);
    if (url) img.src = url;
  });
}
async function compressImage(blob, maxSide = 1600, quality = 0.82) {
  const bmp = await createImageBitmap(blob, { imageOrientation: "from-image" }).catch(() => createImageBitmap(blob));
  const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d").drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
}
const blobToDataURL = (blob) => new Promise((resolve) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.readAsDataURL(blob); });
const photoImg = (name, cls = "") => (name ? `<img class="${cls}" data-photo="${esc(name)}" alt="">` : `<div class="${cls} photo-empty">Sin foto</div>`);

function glowRing(score) {
  return `<div class="ring" style="--p:${score.total}"><div><strong>${score.total}</strong><span>/100</span></div></div>`;
}
function glowScoreCard(score, previous, title) {
  const delta = previous ? score.total - previous.total : null;
  return `<div class="card hi row" style="gap:16px">${glowRing(score)}
    <div class="grow stack" style="gap:4px"><p class="tiny muted" style="font-weight:700">${esc(title)}</p>
      <p class="h2" style="font-size:1.25rem">${glowLabel(score.total)}</p>
      <p style="color:var(--accent);font-weight:700">${fmt1(score.total / 10)} / 10</p>
      ${delta != null ? `<p class="tiny" style="font-weight:700;color:${delta >= 0 ? "var(--success)" : "var(--danger)"}">${delta >= 0 ? "▲ +" : "▼ "}${delta} desde la última revisión</p>` : ""}</div></div>`;
}
function glowPillarsCard(score, previous) {
  return `<div class="card stack" style="gap:12px">${GLOW.pillars.map((p) => {
    const v = score.pillars[p.id], before = previous && previous.pillars[p.id];
    const d = v != null && before != null && v !== before ? v - before : null;
    return `<div class="stack" style="gap:4px"><div class="row"><span class="grow small" style="font-weight:700">${GLOW_PILLAR_EMOJI[p.id]} ${esc(p.title)}</span>
      ${d != null ? `<span class="tiny" style="font-weight:700;color:${d > 0 ? "var(--success)" : "var(--danger)"}">${d > 0 ? "+" : ""}${d}</span>` : ""}
      <strong class="small">${v != null ? v : `<span class="tiny muted">Sin datos</span>`}</strong></div>
      ${bar((v || 0) / 100, null, true)}<p class="tiny muted">${esc(p.detail)}</p></div>`;
  }).join("")}</div>`;
}
function glowMeasuresCard(first, last) {
  const ratio = (a, b) => (a && b ? a / b : null);
  const rows = [
    ["Peso", last.weightKg, first.weightKg, "kg", true], ["Cintura", last.waistCm, first.waistCm, "cm", true],
    ["Hombros", last.shouldersCm, first.shouldersCm, "cm", false], ["Pecho", last.chestCm, first.chestCm, "cm", false],
    ["Brazo", last.armCm, first.armCm, "cm", false],
    ["Cintura / altura", ratio(last.waistCm, last.heightCm), ratio(first.waistCm, first.heightCm), "", true],
    ["Hombros / cintura", ratio(last.shouldersCm, last.waistCm), ratio(first.shouldersCm, first.waistCm), "", false],
  ].filter((r) => r[1] != null);
  const fmtv = (v, unit) => (unit ? `${fmt1(v)} ${unit}` : v.toFixed(2).replace(".", ","));
  return `<div class="card stack" style="gap:8px"><p class="title">${first.id === last.id ? "Tus medidas" : "Desde tu primera revisión"}</p>
    ${rows.map(([label, v, start, unit, lower]) => {
      const d = start != null && first.id !== last.id && Math.abs(v - start) > 0.001 ? v - start : null;
      const better = d != null && (lower ? d < 0 : d > 0);
      return `<div class="row small"><span class="grow">${label}</span><strong>${fmtv(v, unit)}</strong>
        ${d != null ? `<span class="tiny" style="font-weight:700;color:${better ? "var(--success)" : "var(--danger)"}">${d > 0 ? "+" : ""}${unit ? fmt1(d) : d.toFixed(2).replace(".", ",")}</span>` : ""}</div>`;
    }).join("") || `<p class="tiny muted">Añade tus medidas en la próxima revisión para ver aquí cómo cambian.</p>`}
    <p class="tiny muted">Cintura/altura: por debajo de 0,50 es saludable. Hombros/cintura: cuanto más alto, más forma en V (1,6 es el ideal clásico).</p></div>`;
}

function glowCard() {
  if (!state.glowStart) {
    return link("#/glow", `<div class="tile-ico" style="background:var(--accent);color:#000">✨</div><div class="grow"><p class="title">Empieza tu glow up</p>
      <p class="small muted">Fotos cada mes, puntuación, potencial y plan para mejorar tu imagen.</p></div>`);
  }
  const s = glowScore(), due = glowReviewDue();
  return link("#/glow", `<div class="tile-ico" style="background:var(--accent);color:#000">✨</div><div class="grow"><p class="title">Glow up · ${s.total}/100</p>
    <p class="small" style="color:${due ? "var(--accent)" : "var(--muted)"}">${due ? "Hoy toca tu revisión mensual" : `${glowLabel(s.total)} · potencial ${glowPotential(s)}`}</p></div>`);
}

function viewGlow() {
  if (!state.glowStart) {
    const f = (e, t) => `<p class="small">${e} ${esc(t)}</p>`;
    return {
      title: "Glow up", back: "#/mas",
      html: `<div class="stack">
        <p class="muted">${esc(GLOW.intro)}</p>
        ${callout("info", GLOW.honesty)}
        ${section("Qué incluye", "✨")}
        <div class="card stack" style="gap:8px">${f("📸", "Fotos cada mes (frente, perfil, espalda y cara) y comparación lado a lado")}${f("📏", "Medidas: peso, cintura, hombros, pecho y brazo")}
          ${f("🎯", "Puntuación de 0 a 100 en 5 pilares y tu potencial a 90 días")}${f("📈", "Las 3 cosas que más te suben la nota, cada mes")}
          ${f("💧", "Rutinas de piel, postura y cuidado en tu plan diario")}${f("🤖", "Análisis opcional de tus fotos con IA")}
          ${f("🧴", "Escáner de tus productos: si te convienen, cómo usarlos y qué cambiar")}</div>
        ${productsCard()}
        ${callout("tip", GLOW.privacy)}
        <a class="btn" href="#/glow-revision">📸 Empezar mi glow up</a>
      </div>`,
    };
  }
  const today = glowScore(), checkins = glowCheckins(), last = checkins[checkins.length - 1];
  const potential = glowPotential(today), next = nextGlowReview(), mod = MODULES.find((m) => m.id === "glow");
  return {
    title: "Glow up", back: "#/mas",
    html: `<div class="stack">
      ${glowScoreCard(today, last && last.score, "Tu puntuación hoy")}
      ${glowReviewDue() ? `<a class="btn" href="#/glow-revision">📸 Hacer la revisión de este mes</a>`
        : next ? `<p class="small muted">📅 Próxima revisión: ${next.toLocaleDateString("es-ES", { day: "numeric", month: "long" })}</p>` : ""}
      <div class="card stack" style="gap:6px"><p class="title" style="color:var(--success)">🚀 Tu potencial a 90 días</p>
        <div class="row"><strong style="font-size:2.2rem">${potential}</strong><span class="grow muted">/100 · ${glowLabel(potential)}</span>
          <strong style="font-size:1.3rem;color:var(--success)">+${potential - today.total}</strong></div>
        <p class="tiny muted">Lo que puedes conseguir en 3 meses cumpliendo el plan. La parte física es la más lenta; los hábitos y el cuidado, los más rápidos.</p></div>
      ${section("Lo que más te sube la nota", "📈")}
      ${glowLevers(today).map((l) => `<div class="card stack" style="gap:4px"><p class="title">${esc(l.title)}</p><p class="small muted">${esc(l.detail)}</p></div>`).join("")}
      ${section("Pilares", "🧩")}
      ${glowPillarsCard(today, last && last.score)}
      ${last ? `${section("Tu evolución", "📊")}
        ${checkins.length >= 2 ? `<div class="card">${chartSVG(checkins.map((c) => ({ date: c.date, value: c.score ? c.score.total : 0 })))}</div>` : ""}
        ${glowMeasuresCard(checkins[0], last)}
        <a class="btn ghost" href="#/glow-comparar">🖼️ ${checkins.length >= 2 ? "Comparar fotos" : "Ver tus fotos"}</a>
        ${checkins.length < 2 ? `<p class="tiny muted">En tu próxima revisión podrás comparar las fotos lado a lado y pedir el análisis con IA.</p>` : ""}` : ""}
      ${productsCard()}
      ${section("Tu plan de glow up", "📋")}
      <div class="card stack" style="gap:8px">${[...GLOW.daily, GLOW.weeklyCare].map((i) => `<div><p class="small" style="font-weight:700">${esc(i.title)}</p><p class="tiny muted">${esc(i.detail)}</p></div>`).join("")}
        <p class="tiny" style="color:var(--accent)">Están en tu plan diario de Base y cuentan para la puntuación.</p></div>
      <a class="btn ghost" href="#/entreno/postura">🧍 Sesión de postura (5 min)</a>
      ${mod ? link(`#/modulo/${mod.id}`, `<div class="tile-ico">✨</div><div class="grow"><p class="title">${esc(mod.title)}</p><p class="tiny muted">${learnedCount(mod)}/${mod.lessons.length} lecciones</p></div>`) : ""}
      ${callout("info", GLOW.healthy)}
      <p class="tiny muted">${esc(GLOW.privacy)}</p>
      <button class="linkbtn small" style="color:var(--danger)" data-act="glow-delete">Borrar mi glow up</button>
    </div>`,
  };
}

let glowDraft = null;
function viewGlowCheckin() {
  const prev = glowCheckins()[glowCheckins().length - 1];
  if (!glowDraft) {
    glowDraft = {
      id: String(Date.now()), date: Date.now(), photos: {}, ratings: {}, note: "", newPhotos: [],
      heightCm: (prev && prev.heightCm) || (state.trainingPlan ? state.trainingPlan.heightCm : null),
      weightKg: currentWeight() ?? null, waistCm: prev ? prev.waistCm : null, shouldersCm: prev ? prev.shouldersCm : null,
      chestCm: prev ? prev.chestCm : null, armCm: prev ? prev.armCm : null,
    };
  }
  const g = glowDraft;
  const field = (key, label, step) => `<div class="stepper"><span>${label}</span><div class="ctrl">
    <input type="number" inputmode="decimal" step="${step}" data-glow="${key}" value="${g[key] ?? ""}" placeholder="—"></div></div>`;
  return {
    title: "Revisión de glow up", back: "#/glow", hideTabs: true,
    html: `<div class="stack">
      <p class="muted">Hazlo en 10 minutos: fotos, medidas y unas preguntas. Siempre en las mismas condiciones para que la comparación sea justa.</p>
      ${section("Fotos", "📸")}
      <ul style="--c:var(--accent)">${GLOW.photoTips.map((t) => `<li><span>${md(t)}</span></li>`).join("")}</ul>
      ${GLOW.poses.map((p) => `<div class="card stack" style="gap:8px">
        <p class="title">${GLOW_POSE_EMOJI[p.id]} ${esc(p.title)}</p><p class="tiny muted">${esc(p.howTo)}</p>
        <div class="row top">${photoImg(g.photos[p.id], "thumb")}
          ${prev && prev.photos[p.id] ? `<div class="stack center" style="gap:2px">${photoImg(prev.photos[p.id], "thumb")}<span class="tiny muted">El mes pasado</span></div>` : ""}
          <label class="btn ghost small grow" style="text-align:center;cursor:pointer">📷 ${g.photos[p.id] ? "Cambiar" : "Hacer o elegir foto"}
            <input type="file" accept="image/*" data-glow-pose="${p.id}" hidden></label></div></div>`).join("")}
      ${section("Medidas", "📏")}
      <div class="card">${field("heightCm", "Altura (cm)", 1)}${field("weightKg", "Peso (kg)", 0.1)}${field("waistCm", "Cintura, a la altura del ombligo (cm)", 0.5)}
        ${field("shouldersCm", "Hombros, por la parte más ancha (cm)", 0.5)}${field("chestCm", "Pecho (cm)", 0.5)}${field("armCm", "Brazo flexionado (cm)", 0.5)}</div>
      <p class="tiny muted">Con una cinta de costura, sin apretar, después de soltar el aire. Siempre en el mismo sitio. Las medidas que no tengas, déjalas vacías.</p>
      ${section("Cómo te ves", "🪞")}
      ${GLOW.questions.map((q) => `<div class="card stack" style="gap:6px"><p class="small" style="font-weight:700">${esc(q.text)}</p>
        <div class="segmented">${[1, 2, 3, 4, 5].map((n) => `<button class="${(g.ratings[q.id] ?? 3) === n ? "on" : ""}" data-act="glow-rate" data-q="${q.id}" data-v="${n}">${n}</button>`).join("")}</div>
        <div class="row tiny muted"><span class="grow">${esc(q.low)}</span><span>${esc(q.high)}</span></div></div>`).join("")}
      <textarea data-glow="note" rows="2" placeholder="Una nota para ti (opcional)">${esc(g.note)}</textarea>
      <button class="btn" data-act="glow-save">✓ Guardar revisión</button>
      <p class="tiny muted">${esc(GLOW.privacy)}</p>
    </div>`,
  };
}

let glowCmp = { before: null, after: null, slider: false, loading: false, error: null };
function viewGlowCompare() {
  const list = glowCheckins();
  if (!list.length) return { title: "Comparar", back: "#/glow", html: `<p class="muted">Todavía no tienes revisiones.</p>` };
  const before = list.find((c) => c.id === glowCmp.before) || list[0];
  const after = list.find((c) => c.id === glowCmp.after) || list[list.length - 1];
  const opts = (sel) => list.map((c) => `<option value="${c.id}" ${c.id === sel.id ? "selected" : ""}>${new Date(c.date).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" })}</option>`).join("");
  const photos = (p) => {
    const a = before.photos[p.id], b = after.photos[p.id];
    if (!a && !b) return "";
    const body = glowCmp.slider && a && b
      ? `<div class="compare-slider" style="--split:50%">${photoImg(b, "after")}${photoImg(a, "before")}<div class="divider"></div></div>
         <input type="range" min="0" max="100" value="50" data-glow-split><div class="row tiny muted"><span class="grow">Antes</span><span>Después</span></div>`
      : `<div class="grid2"><div class="stack center" style="gap:4px">${photoImg(a, "cmp")}<span class="tiny muted">Antes</span></div>
         <div class="stack center" style="gap:4px">${photoImg(b, "cmp")}<span class="tiny muted">Después</span></div></div>`;
    return section(p.title, GLOW_POSE_EMOJI[p.id]) + body;
  };
  const report = after.aiReport;
  const canAI = before.id !== after.id && before.photos.frente && after.photos.frente;
  const list2 = (items, color) => `<ul style="--c:${color}">${items.map((x) => `<li><span>${esc(x)}</span></li>`).join("")}</ul>`;
  return {
    title: "Comparar", back: "#/glow",
    html: `<div class="stack">
      <div class="grid2"><label class="stack" style="gap:2px"><span class="tiny muted">Antes</span><select data-glow-pick="before">${opts(before)}</select></label>
        <label class="stack" style="gap:2px"><span class="tiny muted">Después</span><select data-glow-pick="after">${opts(after)}</select></label></div>
      ${before.score && after.score && before.id !== after.id ? glowScoreCard(after.score, before.score, `En la revisión del ${new Date(after.date).toLocaleDateString("es-ES", { day: "numeric", month: "short" })}`)
        + glowPillarsCard(after.score, before.score) + glowMeasuresCard(before, after) : ""}
      <div class="segmented"><button class="${glowCmp.slider ? "" : "on"}" data-act="glow-view" data-v="0">Lado a lado</button><button class="${glowCmp.slider ? "on" : ""}" data-act="glow-view" data-v="1">Deslizar</button></div>
      ${GLOW.poses.map(photos).join("")}
      ${section("Análisis con IA", "🤖")}
      <div class="card stack" style="gap:8px">
        ${report ? `<p class="small">${esc(report.summary)}</p>
          ${report.changes.length ? `<p class="tiny" style="font-weight:700;color:var(--success)">Cambios que se ven</p>${list2(report.changes, "var(--success)")}` : ""}
          ${report.next.length ? `<p class="tiny" style="font-weight:700;color:var(--accent)">Para el próximo mes</p>${list2(report.next, "var(--accent)")}` : ""}
          <p class="tiny muted">La IA puede equivocarse: tus medidas mandan.</p>`
          : `<p class="small muted">La IA compara tus fotos de frente y te dice qué cambios se ven y qué hacer el próximo mes. No puntúa tu belleza.</p>`}
        ${!groqKey() ? `<a class="btn ghost" href="#/ia">🔑 Configura tu clave de Groq</a>`
          : canAI ? `<button class="btn ghost" data-act="glow-ai" ${glowCmp.loading ? "disabled" : ""}>🤖 ${report ? "Volver a analizar" : "Analizar el cambio"}</button>`
          : `<p class="tiny muted">Necesitas la foto de frente en las dos revisiones que comparas.</p>`}
        ${glowCmp.loading ? `<p class="small center muted">Analizando tus fotos…</p>` : ""}
        ${glowCmp.error ? `<p class="small" style="color:var(--danger)">${esc(glowCmp.error)}</p>` : ""}
      </div>
      ${callout("info", GLOW.healthy)}
    </div>`,
  };
}

const GLOW_PROMPT = "Eres un entrenador personal y asesor de imagen respetuoso. Te paso dos fotos de la misma persona: la A es la de antes y la B la de después. "
  + "Describe solo los cambios visibles en postura, composición corporal (cintura, hombros, definición), piel, pelo y barba, y ropa. "
  + "No puntúes el atractivo ni la belleza, no comentes rasgos que no se pueden cambiar (huesos, altura, rasgos de la cara, color de piel) y no des diagnósticos médicos. "
  + "Si apenas se aprecian cambios o la luz y la pose son distintas, dilo con tacto y anima a seguir. "
  + 'Responde SOLO con JSON: {"resumen": "2 o 3 frases", "cambios": ["cambio visible"], "siguientes": ["3 consejos concretos para el próximo mes"]}. En español de España.';
const GROQ_VISION = "justiciero.groq.visionModel", GROQ_DEFAULT_VISION = "meta-llama/llama-4-scout-17b-16e-instruct";

async function groqPickVisionModel(key) {
  const ids = ((await groqFetch("/models", key)).data || []).map((m) => m.id);
  for (const p of ["llama-4-scout", "llama-4-maverick", "vision", "llama-4"]) { const id = ids.find((x) => x.toLowerCase().includes(p)); if (id) return id; }
  throw new Error("Tu cuenta de Groq no tiene modelos que vean imágenes.");
}

async function glowAnalyze() {
  const list = glowCheckins();
  const before = list.find((c) => c.id === glowCmp.before) || list[0];
  const after = list.find((c) => c.id === glowCmp.after) || list[list.length - 1];
  const key = groqKey();
  if (!key || !confirm("Se enviarán a Groq las fotos de frente de las dos revisiones (reducidas) para analizarlas. Salen de tu dispositivo. ¿Continuar?")) return;
  glowCmp.loading = true; glowCmp.error = null; render();
  try {
    const urls = [];
    for (const c of [before, after]) urls.push(await blobToDataURL(await compressImage(await photoGet(c.photos.frente), 768, 0.7)));
    const fmtD = (c) => new Date(c.date).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
    const call = async (model) => {
      const data = await groqFetch("/chat/completions", key, { model, temperature: 0.4, messages: [{ role: "user", content: [
        { type: "text", text: `${GLOW_PROMPT}\nFoto A: ${fmtD(before)}. Foto B: ${fmtD(after)}. Pose: de frente.` },
        { type: "image_url", image_url: { url: urls[0] } }, { type: "image_url", image_url: { url: urls[1] } }] }] });
      const text = data.choices[0].message.content;
      return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
    };
    let json;
    let model = (() => { try { return localStorage.getItem(GROQ_VISION) || GROQ_DEFAULT_VISION; } catch (e) { return GROQ_DEFAULT_VISION; } })();
    try { json = await call(model); } catch (e) {
      if (!((e.status === 400 || e.status === 404) && /model/.test(e.body || ""))) throw e;
      model = await groqPickVisionModel(key);
      try { localStorage.setItem(GROQ_VISION, model); } catch (_) { /* sin almacenamiento */ }
      json = await call(model);
    }
    const strList = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, 6).map((x) => x.slice(0, 240)) : []);
    const report = { date: Date.now(), summary: String(json.resumen || "").slice(0, 600), changes: strList(json.cambios), next: strList(json.siguientes) };
    commit((s) => { const c = s.glowCheckins.find((x) => x.id === after.id); if (c) c.aiReport = report; }, false);
    glowCmp.loading = false;
  } catch (e) {
    glowCmp.loading = false;
    glowCmp.error = e instanceof SyntaxError ? "La respuesta de la IA no era válida. Prueba otra vez." : e.message;
  }
  render();
}

/* ---------- Mejoras del entreno: cómo te ha ido, sugerencias y estadísticas ---------- */

function levelSuggestion() {
  const a = state.trainingPlan;
  if (!a) return null;
  const rated = state.workouts.filter((w) => w.workoutID.startsWith("plan-") && w.feel != null);
  if (!rated.length || rated[0].id === state.levelSuggestionSeen) return null;
  if (a.level < 3 && rated.length >= 3 && rated.slice(0, 3).every((w) => w.feel === 1)) return "up";
  if (a.level > 0 && rated.length >= 2 && rated.slice(0, 2).every((w) => w.feel === 3)) return "down";
  return null;
}
function suggestionBanner() {
  const s = levelSuggestion();
  if (!s) return "";
  const up = s === "up";
  return `<div class="card hi stack" style="gap:8px"><p class="title" style="color:${up ? "var(--success)" : "var(--info)"}">${up ? "⬆ Tus últimas 3 sesiones te han resultado fáciles" : "⬇ Tus últimas 2 sesiones han sido muy duras"}</p>
    <p class="small muted">${up ? "¿Subimos de nivel? Los ejercicios pasarán al siguiente escalón desde hoy." : "¿Bajamos un nivel? Mejor progresar con buena técnica que quemarte."}</p>
    <div class="grid2"><button class="btn" style="--c:${up ? "var(--success)" : "var(--info)"}" data-act="suggest" data-v="1">${up ? "Subir de nivel" : "Bajar un nivel"}</button>
      <button class="btn ghost" data-act="suggest" data-v="0">Ahora no</button></div></div>`;
}
const feelPicker = (act, current) => `<div class="grid3">${[[1, "😌", "Fácil"], [2, "👍", "Bien"], [3, "🔥", "Muy duro"]].map(([v, e, l]) =>
  `<button class="btn ${current === v ? "" : "ghost"}" style="padding:10px 4px" data-act="${act}" data-v="${v}">${e}<br><span class="tiny">${l}</span></button>`).join("")}</div>`;

function statsCard() {
  const monday = mondayOf(new Date());
  const weeks = [...Array(8)].map((_, i) => {
    const start = new Date(monday); start.setDate(start.getDate() - 7 * (7 - i)); start.setHours(0, 0, 0, 0);
    const end = new Date(start); end.setDate(end.getDate() + 7);
    return state.workouts.filter((w) => w.date >= start.getTime() && w.date < end.getTime()).length;
  });
  const max = Math.max(1, ...weeks);
  const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);
  const minutes = state.workouts.filter((w) => w.date >= monthStart.getTime()).reduce((a, w) => a + w.minutes, 0);
  const t = state.tests, runs = t.map((x) => x.run5kMinutes).filter(Boolean);
  const rec = (v, l) => `<div class="center"><strong>${v}</strong><p class="tiny muted">${l}</p></div>`;
  return `<div class="card stack" style="gap:10px"><p class="title" style="color:var(--accent)">📊 Tus estadísticas</p>
    <div class="bars">${weeks.map((n, i) => `<div class="barcol"><div style="height:${Math.round(n / max * 100)}%"></div><span>${i === 7 ? `${n} · esta` : n}</span></div>`).join("")}</div>
    <p class="tiny muted">Sesiones por semana (últimas 8) · ${minutes} min entrenados este mes</p>
    ${t.length ? `<p class="small" style="font-weight:700">Récords</p><div class="grid3" style="grid-template-columns:repeat(4,1fr)">${rec(Math.max(...t.map((x) => x.pushups)), "flexiones")}${rec(`${Math.max(...t.map((x) => x.plankSeconds))} s`, "plancha")}${rec(Math.max(...t.map((x) => x.burpees)), "burpees")}${rec(runs.length ? `${Math.min(...runs)}'` : "—", "5 km")}</div>` : ""}
  </div>`;
}

let workoutVoice = (() => { try { return localStorage.getItem("justiciero.workout.voice") !== "0"; } catch (e) { return true; } })();
function sayWorkout(text) {
  if (!workoutVoice || !("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "es-ES";
  const voice = speechSynthesis.getVoices().find((v) => v.lang && v.lang.startsWith("es"));
  if (voice) u.voice = voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
function announceWork(s) {
  const b = s.w.blocks[s.block];
  const amount = b.seconds ? (b.seconds >= 60 ? `${Math.round(b.seconds / 60)} minutos` : `${b.seconds} segundos`) : `${String(b.reps).replace("/lado", " por lado")} repeticiones`;
  sayWorkout(`${b.exercise.name}. Serie ${s.set + 1} de ${b.sets}. ${amount}.`);
}

/* ---------- Tus productos (copia de GlowProductsView / GroqCoach.swift) ---------- */

const PRODUCT_EMOJI = { limpiador: "🫧", exfoliante: "✨", serum: "💧", contorno: "👁️", hidratante: "🧴", protector: "☀️", champu: "🚿",
  acondicionador: "💆", gel: "🛁", peinado: "💨", barba: "🧔", desodorante: "🌬️", dientes: "🦷", otro: "📦" };
const SLOT_EMOJI = { manana: "☀️", noche: "🌙", ducha: "🚿", semanal: "📅" };
const productKind = (id) => GLOW.productKinds.find((k) => k.id === id) || GLOW.productKinds[GLOW.productKinds.length - 1];
const careSummary = (p) => `Piel ${p.skin.toLowerCase()}${p.skinConcerns.length ? ` (${p.skinConcerns.join(", ").toLowerCase()})` : ""}. `
  + `Pelo ${p.hair.toLowerCase()}${p.hairConcerns.length ? ` (${p.hairConcerns.join(", ").toLowerCase()})` : ""}.`;
const careProfile = () => state.careProfile || { skin: "Normal", skinConcerns: [], hair: "Liso", hairConcerns: [] };
const products = () => state.products || [];
const routine = (slot) => products().filter((p) => productKind(p.kind).slots.includes(slot)).sort((a, b) => productKind(a.kind).order - productKind(b.kind).order);
const missingEssentials = () => GLOW.essentials.filter((id) => !products().some((p) => p.kind === id)).map(productKind);
const VERDICT = { bien: ["✓ Te va bien", "var(--success)"], ajustar: ["⚙ Ajusta el uso", "var(--accent)"], cambiar: ["↺ Cámbialo", "var(--danger)"] };
const verdictPill = (v) => (v ? pill(VERDICT[v][0], VERDICT[v][1]) : "");
let productUI = { loading: false, error: null };
let productDraft = null;

function productsCard() {
  const n = products().length, change = products().filter((p) => p.verdict === "cambiar").length, miss = missingEssentials().length;
  return link("#/productos", `<span style="font-size:1.6rem">🧴</span><div class="grow"><p class="title">Tus productos</p>
    <p class="small muted">${n ? `${n} productos${change ? ` · ${change} para cambiar` : ""}${miss ? ` · te faltan ${miss}` : ""}` : "Escanea lo que usas en piel, pelo y barba y te digo qué te conviene."}</p></div>`);
}

function viewProducts() {
  const review = state.routineReview, rl = (title, items, color) => (items && items.length
    ? `<p class="tiny" style="font-weight:700;color:${color}">${title}</p><ul style="--c:${color}">${items.map((x) => `<li><span>${esc(x)}</span></li>`).join("")}</ul>` : "");
  return {
    title: "Tus productos", back: "#/glow",
    html: `<div class="stack">
      <p class="muted">${esc(GLOW.productsIntro)}</p>
      ${link("#/piel-pelo", `<span style="font-size:1.6rem">🪞</span><div class="grow"><p class="title">Tu piel y tu pelo</p>
        <p class="small muted">${state.careProfile ? esc(careSummary(state.careProfile)) : "Dinos cómo son para que las recomendaciones sean para ti."}</p></div>`)}
      <a class="btn" href="#/producto/nuevo">📷 Escanear un producto</a>
      ${missingEssentials().length ? callout("warning", `**Te falta para una rutina completa:** ${missingEssentials().map((k) => k.title).join(", ").toLowerCase()}.`) : ""}
      ${GLOW.slots.map((slot, i) => {
        const items = routine(slot);
        return items.length ? section(GLOW.slotTitles[i], SLOT_EMOJI[slot]) + items.map((p, n) => link(`#/producto/${p.id}`, `<strong style="color:var(--accent);width:18px">${n + 1}</strong>
          ${p.photo ? `<img class="pthumb" data-photo="${esc(p.photo)}" alt="">` : `<span class="pthumb photo-empty" style="font-size:1.3rem">${PRODUCT_EMOJI[p.kind] || "📦"}</span>`}
          <div class="grow"><p class="title">${esc(p.name || productKind(p.kind).title)}</p><p class="tiny muted">${esc(productKind(p.kind).title)}${p.brand ? ` · ${esc(p.brand)}` : ""}</p></div>
          ${verdictPill(p.verdict)}`)).join("") : "";
      }).join("")}
      ${products().length ? `${section("Revisión de tu rutina", "🤖")}<div class="card stack" style="gap:8px">
        ${review ? `<p class="small">${esc(review.summary)}</p>${rl("Cuidado con", review.conflicts, "var(--danger)")}${rl("Te falta", review.missing, "var(--accent)")}${rl("Lo que más te ayudaría", review.changes, "var(--success)")}`
          : `<p class="small muted">La IA revisa todos tus productos juntos: si alguno choca con otro, qué te falta para tu piel y qué cambiar primero.</p>`}
        ${groqKey() ? `<button class="btn ghost" data-act="routine-review" ${productUI.loading ? "disabled" : ""}>🤖 ${review ? "Volver a revisar" : "Revisar mi rutina"}</button>` : `<a class="btn ghost" href="#/ia">🔑 Configura tu clave de Groq</a>`}
        ${productUI.loading ? `<p class="small center muted">Revisando tu rutina…</p>` : ""}${productUI.error ? `<p class="small" style="color:var(--danger)">${esc(productUI.error)}</p>` : ""}</div>` : ""}
      ${callout("info", GLOW.productsWarning)}
    </div>`,
  };
}

function viewCareProfile() {
  const p = careProfile();
  const chips = (key, options) => `<div class="chips wrap">${options.map((o) => `<button class="chip ${p[key].includes(o) ? "on" : ""}" data-act="care-toggle" data-k="${key}" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  const single = (key, options) => `<div class="chips wrap">${options.map((o) => `<button class="chip ${p[key] === o ? "on" : ""}" data-act="care-set" data-k="${key}" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  return {
    title: "Tu piel y tu pelo", back: "#/productos",
    html: `<div class="stack">
      ${section("Tipo de piel", "🧴")}${single("skin", GLOW.skinTypes)}
      ${section("Qué te preocupa de la piel", "🔍")}${chips("skinConcerns", GLOW.skinConcerns)}
      ${section("Tipo de pelo", "💇")}${single("hair", GLOW.hairTypes)}
      ${section("Qué te preocupa del pelo y la barba", "🧔")}${chips("hairConcerns", GLOW.hairConcerns)}
      <a class="btn" href="#/productos">✓ Listo</a>
    </div>`,
  };
}

function viewProduct(id) {
  if (id === "nuevo") {
    if (!productDraft || !productDraft.isNew) productDraft = { isNew: true, newPhoto: null, p: { id: String(Date.now()), date: Date.now(), kind: "otro", name: "", brand: "", photo: null, ingredients: [], verdict: null, reasons: [], howTo: "", change: "", warning: "" } };
  } else if (!productDraft || productDraft.p.id !== id) {
    const found = products().find((x) => x.id === id);
    if (!found) return null;
    productDraft = { isNew: false, newPhoto: null, p: JSON.parse(JSON.stringify(found)) };
  }
  const d = productDraft, p = d.p, kind = productKind(p.kind);
  const list = (items, color) => `<ul style="--c:${color}">${items.map((x) => `<li><span>${esc(x)}</span></li>`).join("")}</ul>`;
  const moments = kind.slots.map((s) => GLOW.slotTitles[GLOW.slots.indexOf(s)]).join(" y ").toLowerCase();
  return {
    title: d.isNew ? "Nuevo producto" : p.name || kind.title, back: "#/productos", hideTabs: d.isNew,
    html: `<div class="stack">
      <div class="row top">${p.photo ? `<img class="pphoto" data-photo="${esc(p.photo)}" alt="">` : `<div class="pphoto photo-empty" style="font-size:2rem">📷</div>`}
        <div class="grow stack" style="gap:8px"><p class="tiny muted">Foto de la etiqueta, mejor la de atrás con los ingredientes.</p>
          <label class="btn ghost small" style="text-align:center;cursor:pointer">📷 ${p.photo ? "Cambiar foto" : "Hacer o elegir foto"}<input type="file" accept="image/*" data-product-photo hidden></label></div></div>
      ${p.photo ? (groqKey() ? `<button class="btn" data-act="product-ai" ${productUI.loading ? "disabled" : ""}>🤖 ${p.verdict ? "Volver a analizar" : "Analizar con IA"}</button>`
        : `<a class="btn ghost" href="#/ia">🔑 Configura tu clave de Groq para analizarlo</a>`) : ""}
      ${productUI.loading ? `<p class="small center muted">Leyendo la etiqueta…</p>` : ""}${productUI.error ? `<p class="small" style="color:var(--danger)">${esc(productUI.error)}</p>` : ""}
      ${p.verdict ? `<div class="card stack" style="gap:8px"><div>${verdictPill(p.verdict)}</div>
        ${p.reasons.length ? list(p.reasons, "var(--accent)") : ""}${p.warning ? callout("warning", p.warning) : ""}
        ${p.change ? `<p class="tiny" style="font-weight:700;color:var(--success)">${p.verdict === "bien" ? "Para sacarle más partido" : "Qué buscar en su lugar"}</p><p class="small">${esc(p.change)}</p>` : ""}
        ${p.ingredients.length ? `<p class="tiny muted" style="font-weight:700">Ingredientes clave</p>${list(p.ingredients, "var(--muted)")}` : ""}</div>` : ""}
      ${section("Producto", "📦")}
      <div class="card stack" style="gap:8px"><input data-product="name" placeholder="Nombre" value="${esc(p.name)}"><input data-product="brand" placeholder="Marca" value="${esc(p.brand)}">
        <select data-product-kind>${GLOW.productKinds.map((k) => `<option value="${k.id}" ${k.id === p.kind ? "selected" : ""}>${PRODUCT_EMOJI[k.id] || ""} ${esc(k.title)}</option>`).join("")}</select></div>
      ${section("Cómo usarlo", "🔢")}
      <div class="card"><p class="small">${esc(p.howTo || kind.howTo)}</p></div>
      <p class="tiny muted">Momento: ${esc(moments)}</p>
      <button class="btn" data-act="product-save">✓ Guardar</button>
      ${d.isNew ? "" : `<button class="linkbtn small" style="color:var(--danger)" data-act="product-delete">Quitar de mis productos</button>`}
      ${callout("info", GLOW.productsWarning)}
    </div>`,
  };
}

function productPrompt(profile) {
  const kinds = GLOW.productKinds.map((k) => `${k.id} (${k.title})`).join(", ");
  return "Eres un asesor de cuidado personal prudente. Lee la etiqueta de este producto (nombre, marca, tipo e ingredientes) y valora si le conviene a esta persona. "
    + `Perfil: ${careSummary(profile)} `
    + `Responde SOLO con JSON: {"nombre": "", "marca": "", "tipo": uno de [${kinds}], "ingredientes_clave": ["máximo 6, con lo que hacen"], `
    + '"valoracion": "bien" o "ajustar" o "cambiar", "motivos": ["2 o 3 motivos concretos para su perfil"], '
    + '"como_usar": "cuándo, cuánto y en qué orden de la rutina", '
    + '"recomendacion": "si conviene cambiarlo, qué tipo de producto e ingredientes buscar en su lugar (sin inventar marcas); si está bien, cómo sacarle más partido", '
    + '"aviso": "solo si hay algo a tener en cuenta (perfume o alcohol en piel sensible, aceites que obstruyen poros con acné, no usar con otro activo...), si no, vacío"}. '
    + 'Si no se lee bien la etiqueta, dilo en "motivos" y valora con lo que veas. No diagnostiques enfermedades ni recomiendes medicamentos con receta: si hace falta, di que consulte al médico. En español de España.';
}

async function groqChatJSON(body, key) {
  const data = await groqFetch("/chat/completions", key, body);
  const text = data.choices[0].message.content;
  return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
}
const strItems = (v, n = 6, max = 200) => (Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, n).map((x) => x.slice(0, max)) : []);

async function productAnalyze() {
  const d = productDraft, key = groqKey();
  if (!d || !d.p.photo || !key) return;
  if (!confirm("Se enviará a Groq la foto de la etiqueta (reducida) y tu tipo de piel y pelo para analizarla. ¿Continuar?")) return;
  productUI = { loading: true, error: null }; render();
  try {
    const url = await blobToDataURL(await compressImage(await photoGet(d.p.photo), 1024, 0.75));
    const body = (model) => ({ model, temperature: 0.3, messages: [{ role: "user", content: [{ type: "text", text: productPrompt(careProfile()) }, { type: "image_url", image_url: { url } }] }] });
    let model = (() => { try { return localStorage.getItem(GROQ_VISION) || GROQ_DEFAULT_VISION; } catch (e) { return GROQ_DEFAULT_VISION; } })();
    let json;
    try { json = await groqChatJSON(body(model), key); } catch (e) {
      if (!((e.status === 400 || e.status === 404) && /model/.test(e.body || ""))) throw e;
      model = await groqPickVisionModel(key);
      try { localStorage.setItem(GROQ_VISION, model); } catch (_) { /* sin almacenamiento */ }
      json = await groqChatJSON(body(model), key);
    }
    const p = d.p, s = (k, max) => (typeof json[k] === "string" ? json[k].slice(0, max) : "");
    if (s("nombre", 80)) p.name = s("nombre", 80);
    if (s("marca", 60)) p.brand = s("marca", 60);
    if (GLOW.productKinds.some((k) => k.id === json.tipo)) p.kind = json.tipo;
    p.ingredients = strItems(json.ingredientes_clave);
    const v = String(json.valoracion || "").toLowerCase();
    p.verdict = ["bien", "ajustar", "cambiar"].includes(v) ? v : "ajustar";
    p.reasons = strItems(json.motivos);
    p.howTo = s("como_usar", 400); p.change = s("recomendacion", 500); p.warning = s("aviso", 300);
    productUI = { loading: false, error: null };
  } catch (e) {
    productUI = { loading: false, error: e instanceof SyntaxError ? "La respuesta de la IA no era válida. Prueba otra vez." : e.message };
  }
  render();
}

async function routineReviewAI() {
  const key = groqKey();
  if (!key) return;
  productUI = { loading: true, error: null }; render();
  try {
    const list = products().map((p) => `- ${productKind(p.kind).title}: ${p.name || "sin nombre"}${p.brand ? ` (${p.brand})` : ""}${p.ingredients.length ? `. Ingredientes: ${p.ingredients.join(", ")}` : ""}`).join("\n");
    const prompt = `Eres un asesor de cuidado personal prudente. Perfil: ${careSummary(careProfile())} Estos son los productos que usa:\n${list}\n`
      + 'Revisa la rutina completa. Responde SOLO con JSON: {"resumen": "2 frases", "conflictos": ["productos o activos que no conviene usar juntos o a la vez"], '
      + '"faltan": ["tipos de producto que le faltan para su perfil"], "cambios": ["3 cambios concretos que más mejorarían su piel, pelo o barba"]}. '
      + "No recomiendes medicamentos con receta ni marcas inventadas. En español de España.";
    const json = await groqChatJSON({ model: groqModel(), temperature: 0.4, response_format: { type: "json_object" }, messages: [{ role: "user", content: prompt }] }, key);
    const review = { date: Date.now(), summary: String(json.resumen || "").slice(0, 500), conflicts: strItems(json.conflictos, 6, 240), missing: strItems(json.faltan, 6, 240), changes: strItems(json.cambios, 6, 240) };
    commit((s) => { s.routineReview = review; }, false);
    productUI = { loading: false, error: null };
  } catch (e) {
    productUI = { loading: false, error: e instanceof SyntaxError ? "La respuesta de la IA no era válida. Prueba otra vez." : e.message };
  }
  render();
}

/* ---------- Oráculo: apoyo emocional con IA (copia de OracleCoach.swift / OracleView.swift) ---------- */

// La conversación es sensible: se guarda aparte del progreso y no sale en la copia de seguridad.
const ORACLE_KEY = "justiciero.oraculo";
const ORACLE_EMPTY = () => ({ messages: [], notes: [], about: "", accepted: false, program: null, step: 0, caseNotes: "", moods: [], tests: [], sessionMood: null });
let oracle = (() => { try { return { ...ORACLE_EMPTY(), ...JSON.parse(localStorage.getItem(ORACLE_KEY) || "{}") }; } catch (e) { return ORACLE_EMPTY(); } })();
const saveOracle = () => { try { localStorage.setItem(ORACLE_KEY, JSON.stringify(oracle)); } catch (e) { /* sin espacio o bloqueado */ } };
let oracleUI = { thinking: false, error: null, crisis: false, recording: false, draft: "" };
let oracleVoice = (() => { try { return localStorage.getItem("justiciero.oraculo.voice") !== "0"; } catch (e) { return true; } })();
let oracleRecorder = null;

const plainText = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const isCrisis = (t) => ORACLE.crisisPatterns.some((p) => plainText(t).includes(p));

const oracleProgram = () => ORACLE.programs.find((p) => p.id === oracle.program) || null;
const testBand = (t) => (t.kind === "phq9" ? ORACLE.phqBands[ORACLE.phqCuts.filter((c) => t.score >= c).length - 1] : ORACLE.gadBands[ORACLE.gadCuts.filter((c) => t.score >= c).length - 1]);
const testHigh = (t) => (t.kind === "phq9" ? t.score >= 15 || t.answers[t.answers.length - 1] > 0 : t.score >= 15);
const oracleTestsDue = () => { const last = Math.max(0, ...oracle.tests.map((t) => t.date)); return !last || Date.now() - last > 28 * 86400000; };

/** Copia de OracleCoach.systemPrompt. */
function oracleSystem() {
  let system = [...ORACLE.system.split("\n"), ...ORACLE.sessionLines].join("\n");
  if (oracle.about.trim()) system += `\nLo que la persona quiere que sepas de ella: ${oracle.about.trim().slice(0, 1500)}`;
  if (oracle.caseNotes) system += `\nTus notas del caso: ${oracle.caseNotes.slice(0, 1500)}`;
  const recent = oracle.notes.slice(-3);
  if (recent.length) system += "\nResumen de sus sesiones anteriores (de la más antigua a la más reciente):\n"
    + recent.map((n) => `- ${new Date(n.date).toLocaleDateString("es-ES", { day: "numeric", month: "short" })}: ${n.summary} Tarea: ${n.task}`).join("\n");
  const p = oracleProgram();
  if (p) system += oracle.step < p.steps.length
    ? `\nPrograma que estáis siguiendo: «${p.title}» (${p.approach}). Objetivo: ${p.goal} Hoy toca la sesión ${oracle.step + 1} de ${p.steps.length}: ${p.steps[oracle.step]} Si la persona trae algo urgente, atiéndelo primero.`
    : `\nYa ha completado el programa «${p.title}»: ayúdale a mantener lo aprendido.`;
  if (oracle.sessionMood != null) system += `\nÁnimo al empezar esta sesión: ${oracle.sessionMood} de 10.`;
  const phq = oracle.tests.filter((t) => t.kind === "phq9").pop(), gad = oracle.tests.filter((t) => t.kind === "gad7").pop();
  if (phq) system += `\nÚltimo PHQ-9 (ánimo): ${phq.score}/27, ${testBand(phq).toLowerCase()}.`;
  if (gad) system += `\nÚltimo GAD-7 (ansiedad): ${gad.score}/21, ${testBand(gad).toLowerCase()}.`;
  return system;
}
function oracleMessages() {
  return [{ role: "system", content: oracleSystem() }, ...oracle.messages.slice(-30).map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: m.text.slice(0, 4000) }))];
}

function oracleSpeak(text) {
  if (!oracleVoice || !("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "es-ES";
  const voice = speechSynthesis.getVoices().find((v) => v.lang && v.lang.startsWith("es"));
  if (voice) u.voice = voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

async function oracleSend(raw) {
  const text = String(raw || "").trim(), key = groqKey();
  if (!text || !key || oracleUI.thinking) return;
  if (isCrisis(text)) oracleUI.crisis = true;
  oracle.messages.push({ id: String(Date.now()), date: Date.now(), role: "user", text: text.slice(0, 4000) });
  saveOracle();
  oracleUI.draft = ""; oracleUI.thinking = true; oracleUI.error = null;
  render();
  const call = async (model) => (await groqFetch("/chat/completions", key, { model, temperature: 0.7, max_tokens: 700, messages: oracleMessages() })).choices[0].message.content.trim();
  try {
    let answer;
    try { answer = await call(groqModel()); } catch (e) {
      if (!((e.status === 400 || e.status === 404) && /model/.test(e.body || ""))) throw e;
      const model = await groqPickModel(key);
      try { localStorage.setItem(GROQ_MODEL, model); } catch (_) { /* sin almacenamiento */ }
      answer = await call(model);
    }
    oracle.messages.push({ id: String(Date.now()), date: Date.now(), role: "assistant", text: answer });
    saveOracle();
    oracleSpeak(answer);
  } catch (e) {
    oracleUI.error = e.message;
  }
  oracleUI.thinking = false;
  render();
}

async function oracleSummarize(moodAfter) {
  const key = groqKey();
  if (!key || oracleUI.thinking) return;
  oracleUI.thinking = true; oracleUI.error = null; render();
  try {
    const p = oracleProgram();
    let input = `Notas del caso anteriores: ${oracle.caseNotes ? oracle.caseNotes.slice(0, 1500) : "ninguna"}\n`;
    if (p && oracle.step < p.steps.length) input += `Objetivo de la sesión del programa «${p.title}»: ${p.steps[oracle.step]}\n`;
    input += "Conversación:\n" + oracle.messages.slice(-40).map((m) => `${m.role === "user" ? "Persona" : "Oráculo"}: ${m.text.slice(0, 1500)}`).join("\n");
    const json = await groqChatJSON({ model: groqModel(), temperature: 0.3, response_format: { type: "json_object" },
      messages: [{ role: "system", content: ORACLE.summaryPrompt }, { role: "user", content: input }] }, key);
    const note = { id: String(Date.now()), date: Date.now(), summary: String(json.resumen || "").slice(0, 800), topics: strItems(json.temas), helped: strItems(json.ayuda), task: String(json.tarea || "").slice(0, 300) };
    oracle.notes.push(note);
    if (typeof json.notas_caso === "string") oracle.caseNotes = json.notas_caso.slice(0, 1500);
    if (oracle.sessionMood != null) oracle.moods.push({ date: Date.now(), before: oracle.sessionMood, after: moodAfter });
    if (json.objetivo_cumplido === true && p && oracle.step < p.steps.length) oracle.step++;
    oracle.messages = [];
    oracle.sessionMood = null;
    saveOracle();
    oracleUI = { thinking: false, error: null, crisis: false, recording: false, draft: "", askMood: false };
    location.hash = `#/oraculo-nota/${note.id}`;
  } catch (e) {
    oracleUI.thinking = false;
    oracleUI.error = e instanceof SyntaxError ? "La respuesta de la IA no era válida. Prueba otra vez." : e.message;
  }
  render();
}

async function oracleToggleMic() {
  const key = groqKey();
  if (!key) return;
  if (oracleRecorder) { oracleRecorder.stop(); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const type = ["audio/webm", "audio/mp4", "audio/ogg"].find((t) => window.MediaRecorder && MediaRecorder.isTypeSupported(t)) || "";
    const rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
    const chunks = [], started = Date.now();
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      oracleRecorder = null; oracleUI.recording = false;
      if (Date.now() - started < 700 || !chunks.length) { render(); return; }
      oracleUI.thinking = true; render();
      try {
        const blob = new Blob(chunks, { type: rec.mimeType || type || "audio/webm" });
        const ext = blob.type.includes("mp4") ? "m4a" : blob.type.includes("ogg") ? "ogg" : "webm";
        const form = new FormData();
        form.append("model", "whisper-large-v3-turbo"); form.append("language", "es"); form.append("response_format", "json");
        form.append("file", blob, `voz.${ext}`);
        const res = await fetch(`${GROQ_BASE}/audio/transcriptions`, { method: "POST", headers: { Authorization: `Bearer ${key}` }, body: form });
        if (!res.ok) throw new Error(res.status === 401 ? "La clave de Groq no es válida." : `No se pudo pasar tu voz a texto (${res.status}).`);
        const heard = String((await res.json()).text || "").trim();
        oracleUI.thinking = false;
        if (heard) oracleSend(heard); else { oracleUI.error = "No te he entendido. Prueba otra vez o escríbelo."; render(); }
      } catch (e) {
        oracleUI.thinking = false; oracleUI.error = e.message; render();
      }
    };
    rec.start();
    oracleRecorder = rec; oracleUI.recording = true; oracleUI.error = null;
    render();
  } catch (e) {
    oracleUI.error = "No se pudo usar el micrófono. Revisa los permisos del navegador.";
    render();
  }
}

function viewOracle() {
  if (!oracle.accepted) {
    return {
      title: "Oráculo", back: "#/mas",
      html: `<div class="stack"><div style="font-size:3rem">💬</div><p class="muted">${esc(ORACLE.intro)}</p>
        ${callout("warning", ORACLE.disclaimer)}${callout("info", ORACLE.privacy)}
        <button class="btn" style="--c:var(--purple);color:#fff" data-act="oracle-accept">✓ Entendido, empezar</button></div>`,
    };
  }
  const p = state.profile, last = oracle.notes[oracle.notes.length - 1], key = groqKey();
  const call = (n, l) => `<a class="btn" style="--c:var(--danger);padding:10px 6px" href="${telLink(n)}">📞 ${esc(l)}</a>`;
  return {
    title: "Oráculo", back: "#/mas",
    action: `<button class="linkbtn" data-act="oracle-voice" aria-label="Voz">${oracleVoice ? "🔊" : "🔇"}</button><a class="linkbtn" href="#/oraculo-notas">Notas</a>`,
    html: `<div class="stack oracle">
      ${!key ? `${callout("info", "Oráculo funciona con tu clave de Groq.")}<a class="btn ghost" href="#/ia">🔑 Configurar la clave</a>` : ""}
      ${oracleUI.crisis ? `<div class="card stack" style="gap:8px;background:color-mix(in srgb, var(--danger) 18%, var(--card))">
        <p class="title" style="color:var(--danger)">${esc(ORACLE.crisisTitle)}</p><p class="small">${esc(ORACLE.crisisText)}</p>
        <div class="grid3">${call("024", "024")}${call("112", "112")}${p.contactPhone ? call(p.contactPhone, p.contactName || "Mi contacto") : ""}</div></div>` : ""}
      ${oracleProgramChip()}
      ${!oracle.messages.length && oracleTestsDue() ? `<a class="btn ghost" href="#/oraculo-progreso">📋 Toca tu cuestionario mensual (2 minutos)</a>` : ""}
      ${!oracle.messages.length && oracle.sessionMood == null && key ? `<div class="card stack" style="gap:8px"><p class="small" style="font-weight:700">Antes de empezar: ¿cómo estás ahora, de 0 a 10?</p>${moodPicker("oracle-mood")}</div>`
        : !oracle.messages.length ? `${(() => { const pr = oracleProgram(); return pr && oracle.step < pr.steps.length ? `<button class="btn" style="--c:var(--purple);color:#fff" data-act="oracle-program-start" ${oracleUI.thinking ? "disabled" : ""}>▶ Empezar la sesión ${oracle.step + 1} de «${esc(pr.title)}»</button>` : ""; })()}
        <p class="small muted">¿De qué quieres hablar? Puedes escribir, pulsar el micro o elegir un tema.</p>
        ${last && last.task ? callout("tip", `**Tu tarea de la última sesión:** ${last.task}`) : ""}
        <div class="grid2">${ORACLE.topics.map((t, i) => `<button class="card small" style="text-align:left;border:0;color:var(--text)" data-act="oracle-topic" data-i="${i}" ${!key || oracleUI.thinking ? "disabled" : ""}>${esc(t)}</button>`).join("")}</div>` : ""}
      ${oracleUI.askMood ? `<div class="card stack" style="gap:8px"><p class="small" style="font-weight:700">Para cerrar: ¿cómo estás ahora, de 0 a 10?</p>${moodPicker("oracle-mood-after")}
        <button class="linkbtn small muted" data-act="oracle-mood-after" data-v="">Prefiero no decirlo</button></div>` : ""}
      ${oracle.messages.map((m) => `<div class="bubble ${m.role === "user" ? "me" : ""}">${esc(m.text).replace(/\n/g, "<br>")}</div>`).join("")}
      ${oracleUI.thinking ? `<p class="small muted">Oráculo está pensando…</p>` : ""}
      ${oracleUI.error ? `<p class="small" style="color:var(--danger)">${esc(oracleUI.error)}</p>` : ""}
      ${key ? `<div class="row oracle-input"><button class="mic ${oracleUI.recording ? "on" : ""}" data-act="oracle-mic" aria-label="Hablar" ${oracleUI.thinking ? "disabled" : ""}>${oracleUI.recording ? "⏹" : "🎙️"}</button>
        ${oracleUI.recording ? `<p class="small muted grow">Te escucho… pulsa para terminar</p>`
          : `<textarea id="oracle-text" rows="1" placeholder="Escribe lo que quieras…">${esc(oracleUI.draft)}</textarea><button class="btn" style="width:auto;padding:10px 14px;--c:var(--purple);color:#fff" data-act="oracle-send" ${oracleUI.thinking ? "disabled" : ""}>↑</button>`}</div>` : ""}
      ${oracle.messages.filter((m) => m.role === "user").length >= 2 && !oracleUI.askMood ? `<button class="btn ghost" data-act="oracle-close" ${oracleUI.thinking ? "disabled" : ""}>✓ Cerrar la sesión y resumirla</button>` : ""}
      <div class="row"><a class="linkbtn small" href="#/oraculo-programas">Programas</a><a class="linkbtn small" href="#/oraculo-progreso">Progreso</a><a class="linkbtn small grow" href="#/oraculo-sobre-ti">Sobre ti</a>${oracle.messages.length ? `<button class="linkbtn small" style="color:var(--danger)" data-act="oracle-clear">Borrar conversación</button>` : ""}</div>
      <p class="tiny muted center">Oráculo es una IA y no sustituye a un psicólogo. En una emergencia, 024 o 112.</p>
    </div>`,
  };
}

const moodPicker = (act) => `<div class="mood">${[...Array(11)].map((_, v) => `<button data-act="${act}" data-v="${v}" style="--a:${0.15 + v * 0.06}">${v}</button>`).join("")}</div>`;

function oracleProgramChip() {
  const p = oracleProgram();
  if (p) return link("#/oraculo-programas", `<span style="font-size:1.4rem">🧭</span><div class="grow"><p class="title">${esc(p.title)}</p>
    <p class="tiny muted">${oracle.step < p.steps.length ? `Sesión ${oracle.step + 1} de ${p.steps.length}` : "Programa completado"}</p>${bar(oracle.step / p.steps.length, "var(--purple)", true)}</div>`);
  return oracle.messages.length ? "" : `<a class="btn ghost" href="#/oraculo-programas">🧭 Elegir un programa (ansiedad, trauma, porno, autoestima…)</a>`;
}

function viewOraclePrograms() {
  return {
    title: "Programas", back: "#/oraculo",
    html: `<div class="stack"><p class="muted">Cada programa es un tema trabajado en varias sesiones, cada una con su objetivo, como en una terapia. Oráculo lo sigue y pasa a la siguiente sesión cuando habéis trabajado la actual.</p>
      ${ORACLE.programs.map((p) => `<button class="card stack ${oracle.program === p.id ? "hi" : ""}" style="gap:6px;text-align:left;border:0;color:var(--text);width:100%" data-act="oracle-program" data-id="${p.id}">
        <div class="row"><p class="title grow">${esc(p.title)}</p>${oracle.program === p.id ? pill("EN CURSO", "var(--purple)") : ""}</div>
        <p class="small muted">${esc(p.goal)}</p><p class="tiny muted">${p.steps.length} sesiones · ${esc(p.approach)}</p></button>`).join("")}
      ${oracle.program ? `<button class="linkbtn small muted" data-act="oracle-program" data-id="">Hablar sin programa</button>` : ""}
      <p class="tiny muted">Cambiar de programa empieza el nuevo desde la sesión 1. Tus notas y resúmenes se mantienen.</p></div>`,
  };
}

let questionnaire = null;
function viewOracleProgress() {
  const moods = oracle.moods;
  const testRow = (t) => `<div class="card row"><div class="grow"><p class="small" style="font-weight:700">${t.kind === "phq9" ? "Ánimo (PHQ-9)" : "Ansiedad (GAD-7)"}</p>
    <p class="tiny muted">${new Date(t.date).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" })}</p></div>
    <strong class="small" style="color:${testHigh(t) ? "var(--danger)" : "var(--purple)"}">${t.score} · ${testBand(t)}</strong></div>`;
  return {
    title: "Tu progreso", back: "#/oraculo",
    html: `<div class="stack">
      ${section("Ánimo en tus sesiones", "🙂")}
      ${moods.length ? `<div class="card">${chartSVG(moods.map((m) => ({ date: m.date, value: m.after ?? m.before })), true)}</div>
        <p class="tiny muted">Ánimo al terminar cada sesión (o al empezar, si no lo dijiste al final). Media al empezar: ${fmt1(moods.reduce((a, m) => a + m.before, 0) / moods.length)}${moods.some((m) => m.after != null) ? ` · al terminar: ${fmt1(moods.filter((m) => m.after != null).reduce((a, m) => a + m.after, 0) / moods.filter((m) => m.after != null).length)}` : ""}</p>`
        : `<p class="small muted">Aquí verás tu ánimo antes y después de cada sesión.</p>`}
      ${section("Cuestionarios", "📋")}
      <p class="small muted">${esc(ORACLE.questionnaireIntro)}</p>
      <div class="grid2"><a class="btn" style="--c:var(--purple);color:#fff" href="#/oraculo-test/phq9">Ánimo (PHQ-9)</a><a class="btn" style="--c:var(--purple);color:#fff" href="#/oraculo-test/gad7">Ansiedad (GAD-7)</a></div>
      ${[...oracle.tests].reverse().map(testRow).join("")}
    </div>`,
  };
}

function viewOracleTest(kind) {
  if (kind !== "phq9" && kind !== "gad7") return null;
  const items = kind === "phq9" ? ORACLE.phq9 : ORACLE.gad7;
  if (!questionnaire || questionnaire.kind !== kind) questionnaire = { kind, answers: items.map(() => null), result: null };
  const q = questionnaire, title = kind === "phq9" ? "Ánimo (PHQ-9)" : "Ansiedad (GAD-7)";
  if (q.result) {
    const t = q.result;
    return {
      title, back: "#/oraculo-progreso",
      html: `<div class="stack"><div class="card stack" style="gap:6px"><strong style="font-size:2.4rem">${t.score} puntos</strong>
        <p class="title" style="color:${testHigh(t) ? "var(--danger)" : "var(--purple)"}">Nivel: ${testBand(t).toLowerCase()}</p>
        <p class="small muted">Repítelo dentro de un mes para ver cómo cambia. Oráculo lo tendrá en cuenta en vuestras sesiones.</p></div>
        ${testHigh(t) ? `${callout("danger", ORACLE.questionnaireHigh)}<a class="btn" style="--c:var(--danger)" href="${telLink("024")}">📞 Llamar al 024</a>` : ""}
        <a class="btn ghost" href="#/oraculo-progreso">Volver</a></div>`,
    };
  }
  return {
    title, back: "#/oraculo-progreso",
    html: `<div class="stack"><p class="title">${esc(ORACLE.scaleQuestion)}</p>
      ${items.map((it, i) => `<div class="card stack" style="gap:6px"><p class="small">${i + 1}. ${esc(it)}</p>
        ${ORACLE.scale.map((s, v) => `<button class="list-item small" style="color:${q.answers[i] === v ? "var(--purple)" : "var(--muted)"};font-weight:${q.answers[i] === v ? 700 : 400}" data-act="test-answer" data-i="${i}" data-v="${v}">${q.answers[i] === v ? "◉" : "○"} ${esc(s)}</button>`).join("")}</div>`).join("")}
      <button class="btn" style="--c:var(--purple);color:#fff" data-act="test-finish" ${q.answers.includes(null) ? "disabled" : ""}>✓ Ver resultado</button>
      <p class="tiny muted">Cuestionario orientativo, no es un diagnóstico.</p></div>`,
  };
}

function viewOracleAbout() {
  return {
    title: "Lo que sabe de ti", back: "#/oraculo",
    html: `<div class="stack"><textarea id="oracle-about" rows="10" placeholder="${esc(ORACLE.aboutPlaceholder)}">${esc(oracle.about)}</textarea>
      <p class="tiny muted">Solo lo que tú quieras contar. Se guarda en este dispositivo y se envía a Groq junto a tus mensajes para que Oráculo te entienda mejor.</p>
      <button class="btn" style="--c:var(--purple);color:#fff" data-act="oracle-about">Guardar</button></div>`,
  };
}

function viewOracleNotes() {
  return {
    title: "Notas de tus sesiones", back: "#/oraculo",
    html: `<div class="stack">${oracle.notes.length ? [...oracle.notes].reverse().map((n) => link(`#/oraculo-nota/${n.id}`, `<div class="grow"><p class="title">${new Date(n.date).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}</p>
      <p class="tiny muted">${esc(n.summary.slice(0, 120))}…</p></div>`)).join("") : `<p class="muted">Cuando cierres una sesión, aquí aparecerá su resumen.</p>`}</div>`,
  };
}

const noteShareText = (n) => [`Sesión con Oráculo · ${new Date(n.date).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}`, n.summary,
  n.topics.length ? `Temas: ${n.topics.join(", ")}` : "", n.helped.length ? `Me ha ayudado: ${n.helped.join("; ")}` : "", n.task ? `Tarea: ${n.task}` : ""].filter(Boolean).join("\n");

function viewOracleNote(id) {
  const n = oracle.notes.find((x) => x.id === id);
  if (!n) return null;
  const list = (items, color) => `<ul style="--c:${color}">${items.map((x) => `<li><span>${esc(x)}</span></li>`).join("")}</ul>`;
  return {
    title: "Resumen de la sesión", back: "#/oraculo-notas",
    html: `<div class="stack lesson"><p class="tiny muted" style="font-weight:700">${new Date(n.date).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}</p>
      <p>${esc(n.summary)}</p>
      ${n.topics.length ? section("Temas", "🏷️") + list(n.topics, "var(--purple)") : ""}
      ${n.helped.length ? section("Lo que te ha ayudado", "💜") + list(n.helped, "var(--success)") : ""}
      ${n.task ? callout("tip", `**Tu tarea:** ${n.task}`) : ""}
      <button class="btn" style="--c:var(--purple);color:#fff" data-act="oracle-share" data-id="${n.id}">📤 Compartir con mi psicólogo</button>
      <button class="linkbtn small" style="color:var(--danger)" data-act="oracle-note-delete" data-id="${n.id}">Borrar esta nota</button></div>`,
  };
}

/* ---------- Ruta a la autoridad ---------- */

const currentRoute = () => AUTHORITY.routes.find((r) => r.id === state.profile.route) || AUTHORITY.routes[0];
const nextStep = (route) => route.steps.find((t) => !isDone(t));
const routeCompletion = (route) => route.steps.filter(isDone).length / route.steps.length;

function authorityCard() {
  const r = currentRoute();
  return link("#/autoridad", `<div class="tile-ico" style="background:var(--accent)">🛡️</div>
    <div class="grow stack" style="gap:6px"><p class="title">Ruta a la autoridad</p><p class="small muted">Tu ruta: ${esc(r.title)}</p>${bar(routeCompletion(r), null, true)}</div>`, "card row chev hi");
}

const ROUTE_EMOJI = { proteccion: "⛑️", vigilante: "🛡️", ciber: "💻" };

function viewAuthority() {
  const mine = currentRoute().id;
  return {
    title: "Ruta a la autoridad", back: "#/mas",
    html: `<div class="stack">
      <p class="muted">${esc(AUTHORITY.intro)}</p>
      ${callout("danger", AUTHORITY.warning)}
      ${link("#/mallorca", `<span style="font-size:1.6rem">📍</span><div class="grow"><p class="title">Si vives en Mallorca</p><p class="small muted">Contactos, Protección Civil y cómo conocer a la policía de tu zona</p></div>`)}
      ${section("Elige tu ruta", "🧭")}
      ${AUTHORITY.routes.map((r) => link(`#/ruta/${r.id}`, `
        <span style="font-size:1.8rem;width:40px;text-align:center">${ROUTE_EMOJI[r.id] || "🛡️"}</span>
        <div class="grow stack" style="gap:6px">
          <div class="row"><p class="title grow">${esc(r.title)}</p>${r.id === mine ? pill("★ TU RUTA") : ""}</div>
          <p class="tiny muted">${esc(r.time)} · ${r.steps.length} pasos</p>
          <p class="small muted">${esc(r.study)}</p>
          ${bar(routeCompletion(r), "var(--success)", true)}
        </div>`, `card row top chev ${r.id === mine ? "hi" : ""}`)).join("")}
      ${callout("tip", "Puedes avanzar en varias a la vez. La ruta principal es la que el plan diario te propone cada miércoles.")}
    </div>`,
  };
}

function viewRoute(id) {
  const r = AUTHORITY.routes.find((x) => x.id === id);
  if (!r) return null;
  const mine = currentRoute().id === r.id;
  const info = (emoji, title, text) => `<div class="row top"><span style="width:24px;text-align:center">${emoji}</span><div><p class="tiny muted" style="font-weight:700">${title}</p><p class="small">${esc(text)}</p></div></div>`;
  return {
    title: r.title, back: "#/autoridad",
    html: `<div class="stack">
      <div class="row"><span style="font-size:2.4rem">${ROUTE_EMOJI[r.id] || "🛡️"}</span><div><p class="h2">${esc(r.title)}</p><p class="tiny muted">${Math.round(routeCompletion(r) * 100)} % completado</p></div></div>
      <p>${esc(r.summary)}</p>
      ${mine ? `<p class="small" style="color:var(--accent);font-weight:700">★ Es tu ruta principal</p>` : `<button class="btn" data-act="route-choose" data-id="${r.id}">☆ Elegir como ruta principal</button>`}
      <div class="card stack" style="gap:10px">${info("⏱", "Tiempo", r.time)}${info("📚", "Estudio", r.study)}${info("🛡️", "Qué puedes hacer", r.powers)}</div>
      ${section("Requisitos", "✅")}
      <div class="card stack" style="gap:8px">${r.requirements.map((x) => `<div class="row top"><span style="color:var(--accent)">◆</span><span class="small">${esc(x)}</span></div>`).join("")}</div>
      ${section("Pasos", "🔢")}
      ${r.steps.map((t) => taskRow(t)).join("")}
      ${r.links.length ? section("Enlaces", "🔗") + `<div class="card stack" style="gap:10px">${r.links.map((l) => `<a class="linkbtn small" style="padding:0;display:block;text-align:left" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title)} ↗</a>`).join("")}</div>` : ""}
      ${callout("info", "Los requisitos y plazos son orientativos y pueden cambiar: confírmalos siempre en la agrupación, el centro de formación o la convocatoria oficial.")}
    </div>`,
  };
}

function dailyPlanSection() {
  const items = plan();
  const p = habitProgress();
  const complete = p.done === p.total;
  const raw = new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
  const today = raw.charAt(0).toUpperCase() + raw.slice(1);
  const streakDays = habitStreak();
  return `
    <div class="card hi stack" style="gap:8px">
      <div class="row"><div class="grow"><p class="h2" style="font-size:1.25rem">Tu plan de hoy</p><p class="tiny muted">${today}</p></div>
        <strong style="font-size:1.5rem;color:${complete ? "var(--success)" : "var(--accent)"}">${p.done}/${p.total}</strong></div>
      ${bar(p.done / p.total, complete ? "var(--success)" : null)}
      <div class="row tiny muted"><span class="grow">⏱ ${items.reduce((a, i) => a + i.minutes, 0)} min en total</span><span>🔥 Racha: ${streakDays} ${streakDays === 1 ? "día" : "días"}</span></div>
      ${complete ? `<p class="small" style="color:var(--success);font-weight:700">Día completado. Así se construye un protector.</p>` : ""}
    </div>
    ${BLOCKS.map(([key, emoji, label]) => {
      const blockItems = items.filter((i) => i.block === key);
      return blockItems.length ? section(label, emoji) + blockItems.map(habitRow).join("") : "";
    }).join("")}
    <a class="btn ghost" href="#/semana">📅 Ver la semana</a>`;
}

function viewWeek() {
  const dailyIds = [...HABITS.daily, ...REBOOT.daily, ...GLOW.daily].map((d) => d.id);
  const KIND_ICON = { entreno: "💪", dojo: "🥋", mision: "🎯", kim: "👁️", escenario: "🎭", test: "⏱️", salida: "📍", voluntariado: "❤️", descanso: "🛌", ruta: "🛡️", mental: "🧠", reinicio: "🔄", glow: "✨" };
  const now = new Date();
  return {
    title: "Tu semana", back: "#/base",
    html: `<div class="stack">
      <p class="muted">${isRebootActive()
        ? "Semana de reinicio: a los hábitos fijos se suman el check-in y el móvil fuera del dormitorio, con menos carga física y más tiempo para la mente, la gente y lo que te gusta."
        : "Cada día tiene los mismos hábitos fijos (levantarte a tu hora, respiración, lección, bitácora y dormir a tu hora) más el entrenamiento que toca. El plan cambia cuando avanzas de fase."}</p>
      ${currentWeekDays().map((d) => {
        const isToday = dayKey(d) === dayKey(now);
        const future = d > now && !isToday;
        const p = habitProgress(d);
        const specific = plan(d).filter((i) => !dailyIds.includes(i.id));
        return `<div class="card stack ${isToday ? "hi" : ""}" style="gap:6px">
          <div class="row"><p class="title grow" style="text-transform:capitalize">${d.toLocaleDateString("es-ES", { weekday: "long", day: "numeric" })}</p>
            ${isToday ? pill("HOY") : ""}${future ? "" : `<strong class="small" style="color:${p.done === p.total ? "var(--success)" : "var(--muted)"}">${p.done}/${p.total}</strong>`}</div>
          ${specific.map((i) => `<p class="small muted">${KIND_ICON[i.kind] || "✓"} ${esc(i.title)}</p>`).join("")}
        </div>`;
      }).join("")}
      ${callout("info", "En la versión web no hay avisos programados. Truco: crea dos alarmas en la app **Reloj** (8:00 «Plan de hoy» y 21:30 «Bitácora y a dormir»).")}
    </div>`,
  };
}

const learnedCount = (m) => m.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
const optimalScenarios = () => Object.values(state.scenarioBest).filter((v) => v === 2).length;
function dailyTip() {
  const day = Math.floor(Date.now() / 86400000);
  return TIPS[day % TIPS.length];
}

/* ---------- Componentes HTML ---------- */

const bar = (v, color, thin) =>
  `<div class="bar${thin ? " thin" : ""}" style="${color ? `--c:${color}` : ""}"><span style="width:${Math.round(Math.max(0, Math.min(1, v)) * 100)}%"></span></div>`;
const pill = (text, color) => `<span class="pill" style="${color ? `--c:${color}` : ""}">${esc(text)}</span>`;
const section = (title, emoji = "") => `<div class="section">${emoji} ${esc(title)}</div>`;
const CALLOUT_ICON = { tip: "💡", warning: "⚠️", danger: "⛔", info: "ℹ️" };
const callout = (kind, text) => `<div class="callout ${kind}"><span class="ico">${CALLOUT_ICON[kind]}</span><div>${md(text)}</div></div>`;
const stat = (v, l, emoji) => `<div class="stat"><div class="ico">${emoji}</div><div class="v">${esc(v)}</div><div class="l">${esc(l)}</div></div>`;
const link = (href, inner, cls = "card chev row") => `<a class="${cls}" href="${href}">${inner}</a>`;

function taskRow(task, { compact = false, locked = false } = {}) {
  const done = isDone(task);
  const cat = CATEGORIES[task.category];
  return `
    <div class="card row top ${done ? "done" : ""} ${locked ? "locked" : ""}">
      <button class="check ${done ? "on" : ""}" data-act="toggle-task" data-id="${task.id}" ${locked ? "disabled" : ""} aria-label="Completar">${done ? "✓" : ""}</button>
      <div class="grow stack" style="gap:6px" ${compact ? 'data-act="expand"' : ""}>
        <div class="pills">${pill(`${cat.emoji} ${cat.label}`, cat.color)}${pill(`Sem. ${task.week}`, "var(--muted)")}</div>
        <p class="title task-title">${esc(task.title)}</p>
        <p class="small muted ${compact ? "clamp" : ""}">${esc(task.detail)}</p>
      </div>
    </div>`;
}

function workoutRow(w, locked) {
  const inner = `
    <div class="tile-ico">${locked ? "🔒" : EXERCISE_EMOJI[w.blocks[0].exercise.id] || "💪"}</div>
    <div class="grow stack" style="gap:4px">
      <p class="title">${esc(w.name)}</p>
      <p class="small muted">${esc(w.focus)}</p>
      <div class="pills">${pill(`⏱ ${w.minutes} min`, "var(--info)")}${pill(`📍 ${w.place}`, "var(--success)")}${locked ? pill(`🔒 Fase ${w.minPhase}`, "var(--muted)") : ""}${!locked && doneToday(w.id) ? pill("✓ Hecho hoy", "var(--success)") : ""}</div>
    </div>`;
  return locked ? `<div class="card row locked">${inner}</div>` : link(`#/entreno/${w.id}`, inner);
}

/* ---------- Vistas: pestañas ---------- */

function viewBase() {
  const r = rank(), next = nextRank(r), phase = currentPhase();
  const hour = new Date().getHours();
  const greeting = hour >= 6 && hour < 13 ? "Buenos días" : hour >= 13 && hour < 21 ? "Buenas tardes" : "Buenas noches";

  return {
    title: "Base", large: true,
    html: `
    <div class="stack">
      <div class="card stack" style="gap:12px">
        <p class="small muted">${greeting}, ${esc(state.profile.alias)}</p>
        <div class="row"><div class="avatar">${r.emoji}</div>
          <div><p class="h2">${esc(r.name)}</p><p class="tiny muted">${esc(r.motto)}</p></div></div>
        ${bar(rankProgress())}
        <div class="row tiny muted"><span class="grow">${state.xp} XP</span>
          <span>${next ? `Siguiente: ${esc(next.name)} (${next.minXP} XP)` : "Rango máximo"}</span></div>
      </div>
      <div class="grid3">
        ${stat(streak(), "Racha (días)", "🔥")}${stat(workoutsThisWeek(), "Entrenos semana", "🏃")}${stat(programWeek(), "Semana", "📅")}
      </div>
      ${state.trainingPlan ? glowCard() : planCTA()}
      ${isRebootActive() ? rebootCard() : ""}
      ${dailyPlanSection()}
      ${link(`#/fase/${phase.id}`, `
        <div class="grow stack" style="gap:8px">
          <div class="row"><span class="grow">${pill(`${PHASE_EMOJI[phase.id]} FASE ${phase.id}`)}</span><span class="tiny muted">${weeksLabel(phase)}</span></div>
          <p class="codename">${esc(phase.codename)}</p>
          <p class="small muted">${esc(phase.title)}</p>
          ${bar(completion(phase))}
          <p class="tiny muted">${Math.round(completion(phase) * 100)} % completado · necesitas 80 % para avanzar</p>
        </div>`, "card row")}
      ${link("#/sucesos", `<span style="font-size:1.5rem">📰</span><div class="grow"><p class="title">Sucesos ${state.profile.city ? `en ${esc(zoneNames()[0] || state.profile.city)}` : "en tu zona"}</p>
        <p class="small muted">${state.profile.city ? "Lo que ha pasado en los últimos días" : "Elige tu ciudad para ver las noticias de sucesos"}</p></div>`)}
      ${section("Consejo del día", "💡")}
      <div class="card"><em>${esc(dailyTip())}</em></div>
      <div class="grid2">
        <a class="card center" href="#/salida" style="background:color-mix(in srgb, var(--info) 15%, transparent)"><div style="font-size:1.8rem">📍</div><strong style="color:var(--info)">Salida segura</strong></a>
        <a class="card center" href="#/emergencias" style="background:color-mix(in srgb, var(--danger) 15%, transparent)"><div style="font-size:1.8rem">🆘</div><strong style="color:var(--danger)">Emergencia</strong></a>
      </div>
      <a class="card center" href="#/sos-mental" style="background:color-mix(in srgb, var(--purple) 15%, transparent)"><strong style="color:var(--purple)">💜 Momento difícil</strong></a>
    </div>`,
  };
}

function viewProgram() {
  const cur = currentPhase();
  return {
    title: "Programa", large: true,
    html: `<div class="stack">
      ${authorityCard()}
      ${callout("info", "Un programa de **12 meses** en 6 fases. Cada fase se desbloquea al completar el **80 %** de la anterior. No hay atajos: el orden existe para que llegues a la calle preparado.")}
      ${PHASES.map((p) => {
        const un = isUnlocked(p), c = completion(p);
        return link(`#/fase/${p.id}`, `
          <div class="tile-ico" style="${un ? "background:var(--accent)" : "--c:var(--muted)"}">${un ? PHASE_EMOJI[p.id] : "🔒"}</div>
          <div class="grow stack" style="gap:4px">
            <div class="row"><span class="tiny muted grow">FASE ${p.id} · ${weeksLabel(p)}</span>${p.id === cur.id ? pill("ACTUAL") : ""}</div>
            <p class="title" style="font-weight:900">${esc(p.codename)}</p>
            <p class="small muted">${esc(p.title)}</p>
            <p class="tiny muted">📍 ${esc(p.location)}</p>
            ${un ? bar(c, c >= 0.8 ? "var(--success)" : null, true) : `<p class="tiny" style="color:var(--accent)">Completa el 80 % de la fase anterior</p>`}
          </div>`, `card row top chev ${p.id === cur.id ? "hi" : ""}`);
      }).join("")}
    </div>`,
  };
}

function viewTraining() {
  const a = state.trainingPlan, session = a && planSessionFor();
  return {
    title: "Entreno", large: true,
    html: `<div class="stack">
      ${a ? planCard() : planCTA()}
      ${session ? `<a class="btn" href="#/entreno/${session.id}">▶ ${planDone(new Date()) ? "Repetir la sesión de hoy" : "Empezar la sesión de hoy"}</a>` : ""}
      ${a ? suggestionBanner() + progressionCard(a, Math.max(1, planWeekOf(a))) : `<p class="small muted">Tu plan te dice qué entrenar cada día y sube de nivel solo. Sustituye a las sesiones sueltas de antes.</p>`}
      ${dojoCard()}
      <p class="tiny muted">Además del plan, a partir de la Fase 1: 2–3 clases del Dojo a la semana. Deja al menos un día de descanso total.</p>
      <div class="grid3">${stat(`${workoutsThisWeek()}/${a ? a.days : 3}`, "Esta semana", "📅")}${stat(state.workouts.length, "Totales", "🔥")}${stat(state.tests.length, "Tests físicos", "📈")}</div>
      <a class="btn ghost" href="#/test">⏱ Registrar test físico</a>
      ${statsCard()}
      ${section("Extras para los días de descanso", "🍃")}
      ${WORKOUTS.filter((w) => ["postura", "movilidad", "caidas"].includes(w.id)).map((w) => workoutRow(w, false)).join("")}
      ${state.workouts.length ? `${section("Historial reciente", "🕘")}
        <div class="card list">${state.workouts.slice(0, 10).map((w) =>
          `<div class="list-item small"><span class="grow">${esc(w.name)}</span><span class="muted">${fmtDate(w.date)}</span></div>`).join("")}</div>` : ""}
    </div>`,
  };
}

function viewAcademy() {
  return {
    title: "Academia", large: true,
    html: `<div class="stack">
      ${section("Entrenamiento mental", "🧠")}
      <div class="grid2">
        <a class="card stack" style="gap:8px" href="#/escenarios"><div style="font-size:2rem">🎭</div><p class="title">Simulador</p><p class="tiny muted">${optimalScenarios()}/${SCENARIOS.length} óptimos</p></a>
        <a class="card stack" style="gap:8px" href="#/kim"><div style="font-size:2rem">👁️</div><p class="title">Juego de Kim</p><p class="tiny muted">Récord: ${state.kimBest} %</p></a>
      </div>
      ${link("#/mente", `<div style="font-size:1.6rem">🧠</div><div class="grow"><p class="title">Entrenamiento mental</p><p class="small muted">${MIND.practices.length} prácticas guiadas · hoy: ${esc(practiceOfTheDay().title)}</p></div>`)}
      ${link("#/codigo", `<div style="font-size:1.6rem">📜</div><div class="grow"><p class="title">El Código del Vigilante</p><p class="small muted">Las ${CODE_RULES.length} reglas que nunca rompes</p></div>`)}
      ${section("Módulos", "📚")}
      ${MODULES.map((m) => {
        const [emoji, color] = MODULE_STYLE[m.id] || ["📘", "var(--accent)"];
        const n = learnedCount(m);
        return link(`#/modulo/${m.id}`, `
          <div class="tile-ico" style="--c:${color}">${emoji}</div>
          <div class="grow stack" style="gap:6px"><p class="title">${esc(m.title)}</p>${bar(n / m.lessons.length, color, true)}
          <p class="tiny muted">${n}/${m.lessons.length} lecciones</p></div>`);
      }).join("")}
    </div>`,
  };
}

function viewMore() {
  const item = (href, emoji, label) => `<a class="list-item chev" href="${href}"><span style="width:28px;text-align:center">${emoji}</span><span class="grow">${label}</span></a>`;
  return {
    title: "Más", large: true,
    html: `<div class="stack">
      ${section("Tu mente")}
      <div class="card list" style="padding:4px 16px">${item("#/oraculo", "💬", "Oráculo: hablar con alguien")}${item("#/mente", "🧠", "Entrenamiento mental")}${item("#/sos-mental", "💜", "Momento difícil")}${item("#/reinicio", "🔄", "Reinicio")}</div>
      ${section("Tu entreno")}
      <div class="card list" style="padding:4px 16px">${item("#/plan", "✨", "Tu plan de entreno")}${item("#/glow", "🪞", "Glow up")}${item("#/ia", "🤖", "Entrenador IA")}</div>
      ${section("Tu camino")}
      <div class="card list" style="padding:4px 16px">${item("#/autoridad", "🛡️", "Ruta a la autoridad")}</div>
      ${section("En la calle")}
      <div class="card list" style="padding:4px 16px">${item("#/sucesos", "📰", "Sucesos en tu zona")}${item("#/salida", "📍", "Salida segura")}${item("#/emergencias", "🆘", "Emergencias")}${item("#/equipo", "🎒", "Equipamiento")}</div>
      ${section("Tu progreso")}
      <div class="card list" style="padding:4px 16px">${item("#/perfil", "👤", "Perfil y tests físicos")}${item("#/bitacora", "📓", "Bitácora")}${item("#/rangos", "🏅", "Rangos")}</div>
      ${section("Información")}
      <div class="card list" style="padding:4px 16px">${item("#/codigo", "📜", "El Código del Vigilante")}${item("#/aviso", "ℹ️", "Aviso importante")}${item("#/instalar", "📲", "Instalar en el iPhone")}</div>
      ${section("Datos")}
      <div class="card list" style="padding:4px 16px">
        <button class="list-item" data-act="export"><span style="width:28px;text-align:center">💾</span><span class="grow">Exportar copia de seguridad</span></button>
        <label class="list-item" style="cursor:pointer"><span style="width:28px;text-align:center">📂</span><span class="grow">Importar copia de seguridad</span>
          <input type="file" accept="application/json,.json" data-act="import" hidden></label>
        <button class="list-item" data-act="reset" style="color:var(--danger)"><span style="width:28px;text-align:center">🗑️</span><span class="grow">Reiniciar todo el progreso</span></button>
      </div>
      <p class="tiny muted center">Tus datos se guardan solo en este dispositivo. Exporta una copia de vez en cuando.<br>Versión ${APP_VERSION}</p>
    </div>`,
  };
}

/* ---------- Vistas: programa ---------- */

function viewPhase(id) {
  const p = PHASES[Number(id)];
  if (!p) return null;
  const un = isUnlocked(p);
  const weeks = [...new Set(p.tasks.map((t) => t.week))].sort((a, b) => a - b);
  return {
    title: p.codename, back: "#/programa",
    html: `<div class="stack">
      <div class="pills">${pill(`${PHASE_EMOJI[p.id]} FASE ${p.id}`)}${pill(`📍 ${p.location}`, "var(--info)")}</div>
      <p class="h2">${esc(p.title)}</p>
      <p class="muted">${esc(p.summary)}</p>
      ${bar(completion(p))}
      ${un ? "" : callout("warning", "Fase bloqueada. Puedes leerla para saber lo que viene, pero no marcar tareas hasta completar el 80 % de la fase anterior.")}
      ${section("Por qué en este orden", "❓")}
      <div class="card">${esc(p.whyThisOrder)}</div>
      ${section("Objetivos", "🎯")}
      <div class="card stack" style="gap:8px">${p.objectives.map((o) => `<div class="row top"><span style="color:var(--accent)">◆</span><span>${esc(o)}</span></div>`).join("")}</div>
      ${section("Reglas de seguridad de la fase", "🛑")}
      ${p.safetyRules.map((r) => callout("danger", r)).join("")}
      ${!state.profile.isAdult && p.minorNote ? callout("info", p.minorNote) : ""}
      ${weeks.map((w) => section(`Semana ${w}`, "📅") + p.tasks.filter((t) => t.week === w).map((t) => taskRow(t, { locked: !un })).join("")).join("")}
    </div>`,
  };
}

/* ---------- Vistas: entreno ---------- */

function prescription(b) {
  if (b.seconds) return `${b.sets} × ${b.seconds >= 60 ? `${b.seconds / 60} min` : `${b.seconds} s`}`;
  return `${b.sets} × ${b.reps}`;
}

function viewWorkout(id) {
  const w = findWorkout(id);
  if (!w) return null;
  return {
    title: w.name, back: id.startsWith("plan-") ? "#/plan" : "#/entreno",
    html: `<div class="stack">
      <p class="muted">${esc(w.focus)}</p>
      <div class="pills">${pill(`⏱ ${w.minutes} min`, "var(--info)")}${pill(`📍 ${w.place}`, "var(--success)")}</div>
      ${w.notes ? callout("warning", w.notes) : ""}
      ${new RegExp(`^plan-(d${dayNumber(new Date())}-|ai-${dayNumber(new Date())}$)`).test(w.id) ? coachSection(w) : ""}
      ${section("Ejercicios", "📋")}
      ${w.blocks.map((b, i) => `
        <div class="card stack" style="gap:8px">
          <div class="row"><strong style="color:var(--accent)">${i + 1}</strong>
            <p class="title grow">${esc(b.exercise.name)}</p><strong class="small" style="color:var(--accent)">${prescription(b)}</strong></div>
          <div class="row top">${motionSVG(b.exercise)}
            <div class="grow stack" style="gap:6px"><p class="small muted">${esc(b.exercise.howTo)}</p>
            <p class="tiny muted"><strong>Más fácil:</strong> ${esc(b.exercise.easier)}</p></div></div>
          <div class="row"><span class="tiny muted grow">${b.rest ? `⏸ Descanso ${b.rest} s` : ""}</span>
            <a class="tiny" style="color:var(--danger);font-weight:700" href="${videoURL(b.exercise)}" target="_blank" rel="noopener">▶ Ver vídeos</a></div>
        </div>`).join("")}
      <a class="btn" href="#/sesion/${w.id}">▶ Empezar sesión guiada</a>
      <button class="btn ghost" data-act="workout-quick" data-id="${w.id}">✓ Ya lo he hecho: marcar como completado (+${XP.workout} XP)</button>
      ${doneToday(w.id) ? `<p class="tiny center" style="color:var(--success)">✓ Ya has registrado este entreno hoy</p>` : ""}
      ${quickFeelFor === w.id ? `<p class="small center" style="font-weight:700">¿Qué tal te ha resultado?</p>${feelPicker("feel-log", (state.workouts.find((x) => x.workoutID === w.id) || {}).feel)}` : ""}
    </div>`,
  };
}

let session = null;
let quickFeelFor = null;

function startSession(w) {
  session = { w, block: 0, set: 0, stage: "work", remaining: w.blocks[0].seconds || 0, running: false, start: Date.now(), saved: false, feel: 2 };
  requestWakeLock();
  announceWork(session);
}

function sessionAdvance() {
  const s = session, b = s.w.blocks[s.block];
  if (s.set + 1 < b.sets) s.set++;
  else if (s.block + 1 < s.w.blocks.length) { s.block++; s.set = 0; }
  else { s.stage = "finished"; return; }
  s.stage = "work";
  s.running = false;
  s.remaining = s.w.blocks[s.block].seconds || 0;
  announceWork(s);
}

function sessionFinishSet() {
  const s = session, b = s.w.blocks[s.block];
  s.running = false;
  if (s.set + 1 >= b.sets && s.block + 1 >= s.w.blocks.length) { s.set = b.sets; s.stage = "finished"; beep(3); sayWorkout("Sesión completada. Buen trabajo."); return; }
  if (b.rest > 0) {
    s.stage = "rest"; s.remaining = b.rest; beep(1);
    const next = s.set + 1 < b.sets ? `${b.exercise.name}, serie ${s.set + 2}` : s.w.blocks[s.block + 1].exercise.name;
    sayWorkout(`Descanso. Siguiente: ${next}.`);
  }
  else sessionAdvance();
}

function sessionTick() {
  const s = session;
  if (!s || s.stage === "finished") return;
  const b = s.w.blocks[s.block];
  if (s.stage === "rest" || (s.stage === "work" && s.running && b.seconds)) {
    s.remaining = Math.max(0, s.remaining - 1);
    if (s.remaining === 3) sayWorkout("Tres, dos, uno");
    if (s.remaining === 0) {
      if (s.stage === "work") sessionFinishSet();
      else { beep(2); sessionAdvance(); }
    }
    render();
  }
}

function viewSession(id) {
  const found = findWorkout(id);
  if (!found) return null;
  const w = session && session.w.id === id ? session.w : expandWorkout(found);
  if (!session || session.w.id !== id) startSession(w);
  const s = session, b = w.blocks[s.block];
  const total = w.blocks.reduce((a, x) => a + x.sets, 0);
  const doneSets = w.blocks.slice(0, s.block).reduce((a, x) => a + x.sets, 0) + s.set;
  let body;
  if (s.stage === "work") {
    body = `
      <p class="eyebrow center" style="color:var(--accent)">Serie ${s.set + 1} de ${b.sets}</p>
      <div class="center">${motionSVG(b.exercise, 180)}</div>
      <p class="h2 center">${esc(b.exercise.name)}</p>
      ${b.seconds
        ? `<div class="big-timer">${mmss(s.remaining)}</div>
           <button class="btn" data-act="session-toggle" style="${s.running ? "--c:var(--card-hi);color:var(--text)" : ""}">${s.running ? "Pausar" : "Iniciar"}</button>`
        : `<div class="big-timer" style="font-size:3.2rem">${esc(b.reps)}</div><p class="center muted">repeticiones</p>
           <button class="btn" data-act="session-done">Hecho</button>`}
      <p class="small muted center">${esc(b.exercise.howTo)}</p>`;
  } else if (s.stage === "rest") {
    const next = s.set + 1 < b.sets ? `${b.exercise.name} · serie ${s.set + 2}` : s.block + 1 < w.blocks.length ? w.blocks[s.block + 1].exercise.name : "¡Final!";
    body = `
      <p class="eyebrow center" style="color:var(--info)">Descanso</p>
      <div class="big-timer">${mmss(s.remaining)}</div>
      <p class="center muted">Respira: 4 s dentro, 4 s fuera</p>
      <p class="center title">Siguiente: ${esc(next)}</p>
      <button class="btn" style="--c:var(--info)" data-act="session-skip">Saltar descanso</button>`;
  } else {
    body = `
      <div class="huge-ico">✅</div>
      <p class="h2 center">Sesión completada</p>
      <p class="center muted">Cada sesión te acerca un paso más. Hidrátate y estira.</p>
      <p class="title center">¿Qué tal te ha resultado?</p>
      ${feelPicker("feel-set", s.feel)}
      <button class="btn" style="--c:var(--success)" data-act="session-save">Registrar sesión (+${XP.workout} XP)</button>`;
  }
  return {
    title: w.name, back: `#/entreno/${w.id}`, hideTabs: true,
    action: `<button class="linkbtn" data-act="workout-voice" aria-label="Voz">${workoutVoice ? "🔊" : "🔇"}</button>${s.stage === "finished" ? "" : `<button class="linkbtn" data-act="session-end">Terminar</button>`}`,
    html: `<div class="session">${bar(doneSets / total)}${body}</div>`,
  };
}

function stepper(name, label, value, step = 1, max = 600) {
  return `<div class="stepper"><span>${label}</span><div class="ctrl">
    <button type="button" data-act="step" data-target="${name}" data-step="${-step}">−</button>
    <input type="number" inputmode="numeric" name="${name}" value="${value}" min="0" max="${max}">
    <button type="button" data-act="step" data-target="${name}" data-step="${step}">+</button></div></div>`;
}

function viewTest() {
  const last = state.tests[state.tests.length - 1] || { pushups: 10, squats: 20, plankSeconds: 30, burpees: 10, run5kMinutes: null };
  return {
    title: "Test físico", back: "#/entreno",
    html: `<form class="stack" data-form="test">
      <p class="small muted">Hazlo descansado, con calentamiento previo de 5 minutos y descansando 3 minutos entre pruebas. Técnica limpia: las repeticiones malas no cuentan.</p>
      ${section("Fuerza")}
      <div class="card">${stepper("pushups", "Flexiones seguidas", last.pushups)}${stepper("squats", "Sentadillas en 1 min", last.squats)}</div>
      ${section("Core y resistencia")}
      <div class="card">${stepper("plank", "Plancha (s)", last.plankSeconds, 5)}${stepper("burpees", "Burpees en 1 min", last.burpees)}</div>
      ${section("Carrera")}
      <div class="card">
        <label class="switch"><span>He corrido 5 km</span><input type="checkbox" name="hasRun" ${last.run5kMinutes ? "checked" : ""}></label>
        ${stepper("run", "Tiempo 5 km (min)", last.run5kMinutes || 35, 1, 120)}
      </div>
      <button class="btn" type="submit">Guardar (+${XP.test} XP)</button>
    </form>`,
  };
}

/* ---------- Vistas: academia ---------- */

function lessonBlock(b, color) {
  switch (b.type) {
    case "heading": return `<h3>${esc(b.value)}</h3>`;
    case "paragraph": return `<p>${md(b.value)}</p>`;
    case "bullets": return `<ul style="--c:${color}">${b.value.map((x) => `<li><span>${md(x)}</span></li>`).join("")}</ul>`;
    case "steps": return `<ol style="--c:${color}">${b.value.map((x) => `<li><span>${md(x)}</span></li>`).join("")}</ol>`;
    case "tip": return callout("tip", b.value);
    case "warning": return callout("warning", b.value);
    case "danger": return callout("danger", b.value);
    default: return "";
  }
}

function viewModule(id) {
  const m = MODULES.find((x) => x.id === id);
  if (!m) return null;
  return {
    title: m.title, back: "#/academia",
    html: `<div class="stack">
      <p class="muted">${esc(m.intro)}</p>
      ${m.lessons.map((l) => {
        const done = state.completedLessons.includes(l.id);
        return link(`#/leccion/${m.id}/${l.id}`, `<span class="check ${done ? "on" : ""}">${done ? "✓" : ""}</span>
          <div class="grow"><p class="title">${esc(l.title)}</p><p class="tiny muted">${l.minutes} min de lectura</p></div>`);
      }).join("")}
    </div>`,
  };
}

function viewLesson(mid, lid) {
  const m = MODULES.find((x) => x.id === mid);
  const l = m && m.lessons.find((x) => x.id === lid);
  if (!l) return null;
  const color = (MODULE_STYLE[m.id] || [])[1] || "var(--accent)";
  const done = state.completedLessons.includes(l.id);
  return {
    title: l.title, back: `#/modulo/${m.id}`,
    html: `<div class="stack lesson">
      ${l.blocks.map((b) => lessonBlock(b, color)).join("")}
      <button class="btn" style="${done ? "--c:var(--success)" : ""}" data-act="lesson-done" data-mid="${m.id}" data-lid="${l.id}">
        ${done ? "✓ Aprendida" : `Marcar como aprendida (+${XP.lesson} XP)`}</button>
    </div>`,
  };
}

function viewCode() {
  return {
    title: "El Código", back: "#/academia",
    html: `<div class="stack">
      <p class="muted">Batman tenía una sola regla. Tú tienes trece, porque la realidad es más complicada que un cómic. Léelas antes de cada salida.</p>
      ${CODE_RULES.map((r) => `<div class="card row top"><strong style="font-size:1.5rem;color:var(--accent);font-variant-numeric:tabular-nums">${pad(r.number)}</strong>
        <div><p class="title">${esc(r.title)}</p><p class="small muted">${esc(r.text)}</p></div></div>`).join("")}
    </div>`,
  };
}

function viewScenarios() {
  const badge = (s) => s === 2 ? pill("★ Óptimo", "var(--success)") : s === 1 ? pill("Mejorable") : s === 0 ? pill("Repetir", "var(--danger)") : pill("Nuevo", "var(--muted)");
  return {
    title: "Simulador", back: "#/academia",
    html: `<div class="stack">
      <p class="muted">Situaciones reales. Elige qué harías. No hay trampa: lo que funciona en el cine casi nunca funciona en la calle.</p>
      ${SCENARIOS.map((s) => link(`#/escenario/${s.id}`, `<span style="font-size:1.6rem;width:36px;text-align:center">${SCENARIO_EMOJI[s.id] || "❓"}</span>
        <p class="title grow">${esc(s.title)}</p>${badge(state.scenarioBest[s.id])}`)).join("")}
    </div>`,
  };
}

let scenarioPlay = null;

function viewScenario(id) {
  const s = SCENARIOS.find((x) => x.id === id);
  if (!s) return null;
  if (!scenarioPlay || scenarioPlay.id !== id) {
    scenarioPlay = { id, order: shuffle(s.options.map((_, i) => i)), selected: null, gained: 0 };
  }
  const sp = scenarioPlay;
  const sel = sp.selected === null ? null : s.options[sp.selected];
  const best = s.options.find((o) => o.score === 2);
  return {
    title: s.title, back: "#/escenarios",
    html: `<div class="stack">
      <div style="font-size:2.6rem">${SCENARIO_EMOJI[s.id] || "❓"}</div>
      <p style="font-size:1.2rem">${esc(s.situation)}</p>
      ${section("¿Qué haces?", "👆")}
      ${sp.order.map((i) => {
        const o = s.options[i];
        let cls = "";
        if (sel) cls = o.score === 2 ? "best" : i === sp.selected ? `sel-${o.score}` : "";
        return `<button class="card option ${cls}" data-act="scenario-pick" data-i="${i}" ${sel ? "disabled" : ""}>${esc(o.text)}</button>`;
      }).join("")}
      ${sel ? `
        ${callout(sel.score === 2 ? "tip" : sel.score === 1 ? "warning" : "danger", sel.feedback)}
        ${sel.score < 2 ? callout("info", `**Mejor opción:** ${best.text}`) : ""}
        <div class="card">${md(`**Lección:** ${s.lesson}`)}</div>
        ${sp.gained ? `<p class="title" style="color:var(--accent)">+${sp.gained} XP</p>` : ""}
        <button class="btn ghost" data-act="scenario-retry">Intentar de nuevo</button>` : ""}
    </div>`,
  };
}

let kim = { stage: "menu", hard: false };

function kimStart() {
  const targetCount = kim.hard ? 12 : 8, boardCount = kim.hard ? 24 : 16;
  const chosen = shuffle([...KIM_POOL]).slice(0, boardCount);
  kim = { ...kim, stage: "memorize", targets: chosen.slice(0, targetCount), board: shuffle([...chosen]), picks: [], countdown: kim.hard ? 20 : 25, percent: 0, gained: 0 };
}

function kimFinish() {
  const targetCount = kim.targets.length;
  const correct = kim.picks.filter((p) => kim.targets.includes(p)).length;
  const wrong = kim.picks.length - correct;
  kim.percent = Math.round((Math.max(0, correct - wrong) / targetCount) * 100);
  kim.stage = "result";
  commit((s) => {
    s.kimGames++;
    s.kimBest = Math.max(s.kimBest, kim.percent);
    kim.gained = Math.floor(kim.percent / 5);
    gainXP(kim.gained);
    markActive();
    markHabit("kim");
  });
}

function viewKim() {
  let html;
  if (kim.stage === "menu") {
    html = `
      <p class="muted">Un ejercicio clásico de entrenamiento de scouts, militares y policías para desarrollar la memoria visual.</p>
      ${callout("info", "Verás varios objetos durante unos segundos. Después aparecerán mezclados con otros y tendrás que marcar solo los que viste.")}
      <div class="segmented"><button class="${kim.hard ? "" : "on"}" data-act="kim-level" data-hard="0">Normal (8)</button><button class="${kim.hard ? "on" : ""}" data-act="kim-level" data-hard="1">Difícil (12)</button></div>
      <div class="grid2">${stat(state.kimGames, "Partidas", "🎮")}${stat(`${state.kimBest}%`, "Récord", "🏆")}</div>
      <button class="btn" data-act="kim-start">Empezar</button>`;
  } else if (kim.stage === "memorize") {
    html = `
      <p class="h2 center">Memoriza</p>
      <div class="big-timer" style="color:var(--accent);font-size:3.2rem">${kim.countdown}</div>
      <div class="kim">${kim.targets.map((e) => `<div>${e}</div>`).join("")}</div>
      <button class="btn ghost" data-act="kim-recall">Ya lo tengo</button>`;
  } else if (kim.stage === "recall") {
    html = `
      <p class="h2 center">¿Cuáles viste?</p>
      <p class="center muted">Marcados: ${kim.picks.length} de ${kim.targets.length}</p>
      <div class="kim">${kim.board.map((e) => `<button class="${kim.picks.includes(e) ? "on" : ""}" data-act="kim-pick" data-e="${e}">${e}</button>`).join("")}</div>
      <button class="btn" data-act="kim-check">Comprobar</button>`;
  } else {
    html = `
      <div class="big-timer" style="color:${kim.percent >= 80 ? "var(--success)" : "var(--accent)"}">${kim.percent} %</div>
      <p class="center muted">${kim.percent >= 80 ? "Memoria de detective." : "Sigue practicando: mejora rápido con la repetición."}</p>
      ${kim.gained ? `<p class="center title" style="color:var(--accent)">+${kim.gained} XP</p>` : ""}
      <div class="kim">${kim.board.map((e) => {
        const t = kim.targets.includes(e), p = kim.picks.includes(e);
        return `<div class="${t ? (p ? "ok" : "miss") : p ? "bad" : ""}">${e}</div>`;
      }).join("")}</div>
      <p class="tiny center"><span style="color:var(--success)">■ Acierto</span> · <span style="color:var(--accent)">■ Olvidado</span> · <span style="color:var(--danger)">■ Error</span></p>
      <button class="btn" data-act="kim-start">Otra partida</button>
      <button class="linkbtn" data-act="kim-menu">Menú</button>`;
  }
  return { title: "Juego de Kim", back: "#/academia", html: `<div class="stack">${html}</div>` };
}

/* ---------- Vistas: más ---------- */

const EMERGENCY_NUMBERS = [
  ["091", "Policía Nacional", "Delitos en ciudades", "👮"],
  ["062", "Guardia Civil", "Delitos en zonas rurales y carreteras", "🚓"],
  ["092", "Policía Local", "Convivencia, tráfico, ruido", "🏛️"],
  ["016", "Violencia de género", "Gratuito, 24 h, no deja rastro en la factura", "💜"],
  ["024", "Conducta suicida", "Gratuito, 24 h, confidencial", "💬"],
  ["900202010", "ANAR (menores)", "Ayuda a niños y adolescentes", "🧒"],
];

function viewEmergency() {
  const p = state.profile;
  return {
    title: "Emergencias", back: "#/mas",
    html: `<div class="stack">
      <a class="sos" href="tel:112"><div class="n">112</div><div class="eyebrow">Emergencias</div><div class="tiny">Gratuito · Funciona sin saldo y sin cobertura de tu operador</div></a>
      <a class="card" href="#/sos-mental" style="color:var(--purple);font-weight:700">💜 ¿Es un momento difícil para ti? Calma guiada y teléfonos de apoyo</a>
      ${callout("info", "**Qué decir:** dónde estás (calle, número, referencia), qué pasa, cuántos heridos, si hay armas y hacia dónde huyeron. No cuelgues hasta que te lo digan.")}
      ${p.contactPhone ? `${section("Tu contacto de confianza", "🤝")}
        <div class="grid2">
          <a class="card center" href="${telLink(p.contactPhone)}" style="color:var(--success)"><div style="font-size:1.6rem">📞</div><strong>Llamar a ${esc(p.contactName || "contacto")}</strong></a>
          <a class="card center" href="${smsLink(p.contactPhone, "Necesito ayuda. Llámame en cuanto puedas.")}" style="color:var(--info)"><div style="font-size:1.6rem">💬</div><strong>SMS de ayuda</strong></a>
        </div>` : ""}
      ${section("Otros números (España)", "📞")}
      ${EMERGENCY_NUMBERS.map(([n, name, detail, emoji]) => `<a class="card row" href="${telLink(n)}">
        <span style="font-size:1.5rem;width:32px;text-align:center">${emoji}</span>
        <div class="grow"><p class="title">${name}</p><p class="tiny muted">${detail}</p></div><strong style="font-size:1.2rem">${n}</strong></a>`).join("")}
      ${section("Avisar de forma anónima", "🕶️")}
      <div class="card stack" style="gap:10px">
        <p class="small">Para dar un aviso o información sobre un delito <strong>no estás obligado a decir tu nombre</strong>. Llama al <strong>091</strong> (Policía Nacional) o al <strong>062</strong> (Guardia Civil) y di que prefieres no identificarte.</p>
        <p class="small">Para información que no es urgente (por ejemplo, un punto de venta de droga en tu barrio), usa los apartados de <strong>colaboración ciudadana</strong> de sus webs:</p>
        <a class="linkbtn small" style="padding:0" href="https://www.policia.es/" target="_blank" rel="noopener">Policía Nacional · policia.es ↗</a>
        <a class="linkbtn small" style="padding:0" href="https://www.guardiacivil.es/es/colaboracion/" target="_blank" rel="noopener">Guardia Civil · Colaboración ↗</a>
        <p class="tiny muted">Si tienes que declarar como testigo y temes represalias, pide que te apliquen la <strong>Ley de Protección de Testigos</strong> (LO 19/1994).</p>
      </div>
      ${callout("tip", "Instala **AlertCops** (Ministerio del Interior) para alertar a la policía por chat si no puedes hablar, y configura **Emergencia SOS** en Ajustes del iPhone. AlertCops pide registrarte: tus datos solo los ve la policía.")}
    </div>`,
  };
}

function viewGear() {
  return {
    title: "Equipamiento", back: "#/mas",
    html: `<div class="stack">
      <p class="muted">El cinturón de Batman, versión legal. Tu equipo sirve para ayudar, avisar y protegerte, no para atacar.</p>
      ${Object.entries(GEAR_STATUS).map(([key, st]) => section(st.label, st.emoji) + GEAR.filter((g) => g.status === key).map((g) =>
        `<div class="card"><p class="title" style="color:${st.color}">${esc(g.name)}</p><p class="small muted">${esc(g.why)}</p></div>`).join("")).join("")}
      ${callout("info", "Información orientativa basada en la normativa española. La legislación cambia y depende del país: ante la duda, consulta a la policía local.")}
    </div>`,
  };
}

function viewRanks() {
  const cur = rank();
  return {
    title: "Rangos", back: "#/mas",
    html: `<div class="stack">
      ${callout("info", `Ganas XP con cada misión (${XP.task}), sesión de entreno (${XP.workout}), test físico (${XP.test}), lección (${XP.lesson}), clase del Dojo (${XP.dojoClass}), cinturón (${XP.belt}), escenario mejorado y partida del Juego de Kim.`)}
      ${RANKS.map((r) => {
        const reached = state.xp >= r.minXP;
        return `<div class="card row ${r === cur ? "hi" : ""}" style="${reached ? "" : "opacity:.6"}">
          <div class="avatar" style="${reached ? "" : "background:var(--card-hi)"}">${r.emoji}</div>
          <div class="grow"><p class="title">${r.name}</p><p class="tiny muted">${r.motto}</p><p class="tiny" style="color:var(--accent)">${r.minXP} XP</p></div>
          ${r === cur ? pill("TÚ") : ""}</div>`;
      }).join("")}
    </div>`,
  };
}

function viewAbout() {
  return {
    title: "Aviso", back: "#/mas",
    html: `<div class="stack">
      <p class="h2">Batman no existe. Tú sí.</p>
      <p>Esta app toma la idea del justiciero nocturno y la convierte en algo real: una persona en forma, formada en primeros auxilios, que conoce la ley, observa con atención y protege a su comunidad desde dentro de la legalidad.</p>
      ${callout("danger", "Esta app **no** te anima a enfrentarte a delincuentes, patrullar por tu cuenta, perseguir, retener ni castigar a nadie. Hacerlo es peligroso y, en la mayoría de los casos, ilegal.")}
      ${callout("warning", "El contenido es divulgativo y no sustituye a la formación presencial (primeros auxilios, artes marciales), al consejo médico ni al asesoramiento jurídico. La información legal se refiere a España y puede cambiar.")}
      ${callout("info", "Antes de empezar un programa de ejercicio, consulta con tu médico si tienes cualquier condición de salud.")}
      <p class="tiny muted">Tus datos se guardan solo en tu dispositivo.</p>
    </div>`,
  };
}

function viewInstall() {
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  return {
    title: "Instalar", back: "#/mas",
    html: `<div class="stack">
      ${standalone ? callout("tip", "Ya estás usando la app instalada. ¡Perfecto!") : ""}
      <p class="h2">Instálala en tu iPhone</p>
      <div class="card lesson"><ol style="--c:var(--accent)">
        <li><span>Abre esta página en <strong>Safari</strong>.</span></li>
        <li><span>Pulsa el botón <strong>Compartir</strong> (el cuadrado con la flecha hacia arriba).</span></li>
        <li><span>Elige <strong>Añadir a pantalla de inicio</strong>.</span></li>
        <li><span>Pulsa <strong>Añadir</strong>. Ya tienes el icono de Justiciero, a pantalla completa y funcionando sin conexión.</span></li>
      </ol></div>
      ${callout("info", "Tu progreso se guarda en el iPhone. Si borras la app de la pantalla de inicio, se borra también: usa **Más › Exportar copia de seguridad** de vez en cuando.")}
    </div>`,
  };
}

function viewJournal(filter) {
  const entries = filter ? state.journal.filter((e) => e.kind === filter) : state.journal;
  return {
    title: "Bitácora", back: "#/mas",
    action: `<a class="linkbtn" href="#/bitacora-nueva/${filter || "reflexion"}" aria-label="Nueva entrada">✎ Nueva</a>`,
    html: `<div class="stack">
      <div class="chips">
        <a class="chip ${filter ? "" : "on"}" href="#/bitacora">Todo</a>
        ${Object.entries(JOURNAL_KINDS).map(([k, v]) => `<a class="chip ${filter === k ? "on" : ""}" href="#/bitacora/${k}">${v.emoji} ${v.label}</a>`).join("")}
      </div>
      ${entries.length ? entries.map((e) => `
        <div class="card stack" style="gap:6px">
          <div class="row"><span class="tiny grow" style="color:var(--accent);font-weight:600">${JOURNAL_KINDS[e.kind].emoji} ${JOURNAL_KINDS[e.kind].label}</span>
            <span class="tiny muted">${fmtDate(e.date, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</span></div>
          <p class="title">${esc(e.title)}</p>
          ${e.notes ? `<p class="small muted" style="white-space:pre-wrap">${esc(e.notes)}</p>` : ""}
          <div class="row"><span class="tiny grow" style="color:var(--accent)">${"★".repeat(e.mood)}${"☆".repeat(5 - e.mood)}</span>
            <button class="linkbtn tiny" style="color:var(--danger)" data-act="journal-delete" data-id="${e.id}">Borrar</button></div>
        </div>`).join("") : `<div class="card muted">Aún no hay entradas. La bitácora es tu memoria: observaciones, salidas, reflexiones y puntos seguros de tu barrio.</div>`}
    </div>`,
  };
}

function viewJournalNew(kind = "reflexion", title = "") {
  if (!JOURNAL_KINDS[kind]) kind = "reflexion";
  return {
    title: "Nueva entrada", back: "#/bitacora",
    html: `<form class="stack" data-form="journal">
      <div class="field"><label>Tipo</label><select name="kind" data-act="journal-kind">
        ${Object.entries(JOURNAL_KINDS).map(([k, v]) => `<option value="${k}" ${k === kind ? "selected" : ""}>${v.emoji} ${v.label}</option>`).join("")}</select></div>
      <div class="field"><label>Título</label><input type="text" name="title" value="${esc(title)}" placeholder="${JOURNAL_KINDS[kind].label}"></div>
      <div class="field"><label>Notas</label><textarea name="notes" placeholder="${esc(JOURNAL_KINDS[kind].prompt)}"></textarea></div>
      <div class="field"><label>¿Cómo te has sentido?</label>
        <div class="segmented" data-mood>${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="${n === 3 ? "on" : ""}" data-act="mood" data-v="${n}">${"★".repeat(n)}</button>`).join("")}</div>
        <input type="hidden" name="mood" value="3"></div>
      <button class="btn" type="submit">Guardar (+${XP.journal} XP)</button>
    </form>`,
  };
}

function chartSVG(points, fromZero = true) {
  const W = 320, H = 180, P = 24;
  const xs = points.map((p) => p.date), ys = points.map((p) => p.value);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = fromZero ? Math.min(0, ...ys) : Math.floor(Math.min(...ys) - 1), maxY = (fromZero ? Math.max(...ys) : Math.ceil(Math.max(...ys) + 1)) || 1;
  const x = (v) => P + (maxX === minX ? (W - 2 * P) / 2 : ((v - minX) / (maxX - minX)) * (W - 2 * P));
  const y = (v) => H - P - ((v - minY) / (maxY - minY)) * (H - 2 * P);
  const path = points.map((p, i) => `${i ? "L" : "M"}${x(p.date).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <line x1="${P}" y1="${H - P}" x2="${W - P}" y2="${H - P}" stroke="rgba(255,255,255,.15)"/>
    <text x="${P}" y="${H - 6}">${fmtDate(minX, { day: "numeric", month: "short" })}</text>
    <text x="${W - P}" y="${H - 6}" text-anchor="end">${fmtDate(maxX, { day: "numeric", month: "short" })}</text>
    <text x="4" y="${y(maxY) + 4}">${maxY}</text>
    <path d="${path}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>
    ${points.map((p) => `<circle cx="${x(p.date)}" cy="${y(p.value)}" r="4" fill="var(--accent)"/>`).join("")}
  </svg>`;
}

const METRICS = {
  pushups: ["Flexiones", (t) => t.pushups],
  squats: ["Sentadillas", (t) => t.squats],
  plank: ["Plancha (s)", (t) => t.plankSeconds],
  burpees: ["Burpees", (t) => t.burpees],
  run: ["5 km (min)", (t) => t.run5kMinutes],
};
let metric = "pushups";

function viewProfile() {
  const p = state.profile;
  const points = state.tests.map((t) => ({ date: t.date, value: METRICS[metric][1](t) })).filter((x) => x.value != null);
  let evolution = `<p class="muted">Aún no has registrado ningún test.</p>`;
  if (state.tests.length) {
    const diff = points.length > 1 ? points[points.length - 1].value - points[0].value : 0;
    const better = metric === "run" ? diff < 0 : diff > 0;
    evolution = `
      <div class="chips">${Object.entries(METRICS).map(([k, [label]]) => `<button class="chip ${metric === k ? "on" : ""}" data-act="metric" data-m="${k}">${label}</button>`).join("")}</div>
      ${points.length ? chartSVG(points) : `<p class="muted">Sin datos para esta métrica.</p>`}
      ${points.length > 1 ? `<p style="color:${better ? "var(--success)" : "var(--muted)"}">Desde tu primer test: ${diff > 0 ? "+" : ""}${diff}</p>` : ""}`;
  }
  return {
    title: "Perfil", back: "#/mas",
    html: `<div class="stack">
      <form class="card stack" data-form="profile">
        <div class="field"><label>Alias</label><input type="text" name="alias" value="${esc(p.alias)}"></div>
        <label class="switch"><span>Soy mayor de edad</span><input type="checkbox" name="isAdult" ${p.isAdult ? "checked" : ""}></label>
        <p class="small muted">Tu «Alfred» (contacto de confianza): se usa para llamarle o enviarle un SMS desde Salida segura y Emergencias.</p>
        <div class="field"><label>Nombre</label><input type="text" name="contactName" value="${esc(p.contactName)}"></div>
        <div class="field"><label>Teléfono</label><input type="tel" name="contactPhone" value="${esc(p.contactPhone)}"></div>
        <button class="btn" type="submit">Guardar perfil</button>
      </form>
      <div class="card list" style="padding:4px 16px">
        <div class="list-item"><span class="grow muted">Empezaste</span><span>${fmtDate(p.startDate, { day: "numeric", month: "long", year: "numeric" })}</span></div>
        <div class="list-item"><span class="grow muted">Rango</span><span>${rank().name}</span></div>
        <div class="list-item"><span class="grow muted">Experiencia</span><span>${state.xp} XP</span></div>
      </div>
      ${section("Evolución física", "📈")}
      <div class="card stack">${evolution}</div>
      <a class="btn ghost" href="#/test">＋ Registrar nuevo test</a>
      ${state.tests.length ? section("Historial de tests", "🗂️") + `<div class="card list" style="padding:4px 16px">${[...state.tests].reverse().map((t) => `
        <div class="list-item" style="display:block"><p class="title">${fmtDate(t.date, { day: "numeric", month: "short", year: "numeric" })}</p>
        <p class="tiny muted">Flexiones ${t.pushups} · Sentadillas ${t.squats} · Plancha ${t.plankSeconds} s · Burpees ${t.burpees}${t.run5kMinutes ? ` · 5 km en ${t.run5kMinutes} min` : ""}</p></div>`).join("")}</div>` : ""}
    </div>`,
  };
}

/* ---------- Salida segura ---------- */

const OUTING_CHECKLIST = [
  "Alguien de confianza sabe dónde voy y a qué hora vuelvo",
  "Móvil por encima del 50 % (o llevo batería externa)",
  "Ubicación compartida con mi contacto",
  "Ropa visible o reflectante y calzado cómodo",
  "Botiquín de bolsillo, linterna y DNI",
  "No llevo armas ni nada que pueda parecerlo",
  "Estoy sobrio y descansado",
  "He repasado el Código del Vigilante",
];
let outingChecks = new Set();
let outingInterval = 45;

function viewOuting() {
  const phase = currentPhase(), p = state.profile, o = state.outing;
  const warnings = (phase.id < 2 ? callout("warning", `Estás en la fase ${phase.id}. Las salidas nocturnas de entrenamiento empiezan en la **Fase 2**. Mientras tanto, usa esto para cualquier vuelta a casa de noche.`) : "")
    + (!p.isAdult ? callout("warning", "Eres menor de edad: tus salidas nocturnas, siempre acompañado por un adulto y con permiso de tu familia.") : "");
  if (o) {
    const remaining = Math.max(0, Math.round((o.end - Date.now()) / 1000));
    const overdue = remaining === 0;
    return {
      title: "Salida segura", back: "#/mas",
      html: `<div class="stack">${warnings}
        <div class="card center" style="${overdue ? "background:color-mix(in srgb, var(--danger) 22%, var(--card))" : ""}">
          <p class="eyebrow" style="color:${overdue ? "var(--danger)" : "var(--accent)"}">${overdue ? "Check-in pendiente" : "Próximo check-in"}</p>
          <div class="big-timer" id="outing-timer" style="color:${overdue ? "var(--danger)" : "inherit"}">${mmss(remaining)}</div>
          <p class="tiny muted">Fuera desde las ${fmtDate(o.started, { hour: "2-digit", minute: "2-digit" })}</p>
        </div>
        <button class="btn" style="--c:var(--success)" data-act="outing-checkin">👍 Estoy bien</button>
        <div class="grid2">
          <a class="card center" href="tel:112" style="color:var(--danger)"><div style="font-size:1.6rem">🆘</div><strong>112</strong></a>
          ${p.contactPhone
            ? `<a class="card center" href="${smsLink(p.contactPhone, "Estoy en una salida y necesito que me llames. Mira mi ubicación compartida.")}" style="color:var(--info)"><div style="font-size:1.6rem">💬</div><strong>Avisar a ${esc(p.contactName || "contacto")}</strong></a>`
            : `<div class="card center muted"><div style="font-size:1.6rem">💬</div><strong>Sin contacto</strong></div>`}
        </div>
        <button class="btn ghost" data-act="outing-finish">🏠 He vuelto a casa</button>
        ${callout("tip", "Si ves algo: **distancia, 112 y descripción**. Tu trabajo esta noche es volver a casa sano.")}
        ${callout("info", "En la versión web, el aviso de check-in solo suena con certeza si la app está abierta. Déjala abierta en primer plano o pon también un temporizador en la app Reloj.")}
      </div>`,
    };
  }
  const all = outingChecks.size === OUTING_CHECKLIST.length;
  return {
    title: "Salida segura", back: "#/mas",
    html: `<div class="stack">${warnings}
      <p class="muted">Antes de salir, comprueba todo. Mientras estés fuera, la app te pedirá que confirmes que estás bien cada cierto tiempo.</p>
      ${section("Checklist", "✅")}
      <div class="card list" style="padding:4px 16px">${OUTING_CHECKLIST.map((c, i) => `
        <button class="list-item" data-act="outing-check" data-i="${i}"><span class="check sq ${outingChecks.has(i) ? "on" : ""}">${outingChecks.has(i) ? "✓" : ""}</span><span class="grow">${c}</span></button>`).join("")}</div>
      ${section("Check-in cada", "⏲️")}
      <div class="segmented">${[[20, "20 min"], [45, "45 min"], [60, "1 h"], [90, "1 h 30"]].map(([v, l]) =>
        `<button class="${outingInterval === v ? "on" : ""}" data-act="outing-interval" data-v="${v}">${l}</button>`).join("")}</div>
      ${p.contactPhone ? "" : callout("info", "Añade un contacto de confianza en Más › Perfil para poder avisarle con un toque.")}
      <button class="btn" data-act="outing-start" ${all ? "" : "disabled"}>🌙 Iniciar salida</button>
      ${all ? "" : `<p class="tiny muted center">Marca todos los puntos para poder salir.</p>`}
    </div>`,
  };
}

let outingAlerted = false;

function outingTick() {
  const o = state.outing;
  if (!o) return;
  const remaining = Math.max(0, Math.round((o.end - Date.now()) / 1000));
  if (remaining === 0 && !outingAlerted) {
    outingAlerted = true;
    beep(4);
    if (navigator.vibrate) navigator.vibrate([400, 200, 400, 200, 400]);
    notify("¿Todo bien?", "Abre Justiciero y confirma que estás bien.");
    if (location.hash === "#/salida") render();
  }
  const el = document.getElementById("outing-timer");
  if (el) el.textContent = mmss(remaining);
}

function notify(title, body) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  navigator.serviceWorker?.ready
    .then((reg) => reg.showNotification(title, { body, icon: "icons/icon-192.png", tag: "outing" }))
    .catch(() => { try { new Notification(title, { body }); } catch (e) { /* no soportado */ } });
}

/* ---------- Dojo ---------- */

const KIND_EMOJI = { postura: "🧍", golpe: "🥊", patada: "🦵", defensa: "🛡️", suelo: "🤼", caida: "🥋", autodefensa: "✋" };
const KIND_LABEL = { postura: "Postura y movimiento", golpe: "Golpes", patada: "Piernas", defensa: "Defensa", suelo: "Suelo", caida: "Caídas", autodefensa: "Autodefensa" };
const ROUND_LABEL = { calentamiento: ["🔥", "Calentamiento"], tecnica: ["🎯", "Técnica"], sombra: ["🥊", "Sombra"], suelo: ["🤼", "Suelo"], acondicionamiento: ["⚡", "Acondicionamiento"], calma: ["🌬️", "Vuelta a la calma"] };

const classesDone = (b) => state.dojoClasses[b.id] || 0;
const hasBelt = (b) => state.dojoBelts.includes(b.id);
const beltUnlocked = (b) => b.id === 0 || state.dojoBelts.includes(b.id - 1);
const currentBelt = () => BELTS.find((b) => !hasBelt(b)) || BELTS[BELTS.length - 1];
const examChecked = (b, i) => state.dojoExam.includes(`${b.id}-${i}`);
const canEarn = (b) => !hasBelt(b) && beltUnlocked(b) && classesDone(b) >= b.minClasses && b.exam.every((_, i) => examChecked(b, i));
const beltMinutes = (b) => Math.round(b.rounds.reduce((a, r) => a + r.seconds * r.repeats + r.rest * Math.max(0, r.repeats - 1), 0) / 60);
const beltName = (b) => `Cinturón ${b.name.toLowerCase()}`;
const beltBadge = (b, locked) => `<div class="tile-ico" style="--c:var(--muted);background:var(--card-hi)">
  <span style="display:block;width:38px;height:13px;border-radius:4px;background:#${b.colorHex};border:1px solid rgba(255,255,255,.3);position:relative">${locked ? `<span style="position:absolute;inset:-6px 0 0;font-size:.6rem;text-align:center">🔒</span>` : ""}</span></div>`;
const roundTime = (s) => (s % 60 === 0 ? `${s / 60} min` : mmss(s));

function dojoCard() {
  const b = currentBelt();
  return link("#/dojo", `${beltBadge(b)}
    <div class="grow stack" style="gap:6px"><p class="title">Dojo en casa</p>
      <p class="small muted">Artes marciales · ${beltName(b).toLowerCase()}</p>
      ${bar(classesDone(b) / b.minClasses, null, true)}
      <p class="tiny muted">${state.dojoBelts.length} de ${BELTS.length} cinturones</p></div>`, "card row chev hi");
}

function techniqueRow(t) {
  return link(`#/tecnica/${t.id}`, `<span style="font-size:1.5rem;width:36px;text-align:center">${KIND_EMOJI[t.kind]}</span>
    <div class="grow"><p class="title">${esc(t.name)}</p><p class="tiny muted">${KIND_LABEL[t.kind]}</p></div>${t.partner ? `<span title="Variante con compañero">👥</span>` : ""}`);
}

function viewDojo() {
  const cur = currentBelt();
  return {
    title: "Dojo en casa", back: "#/entreno",
    html: `<div class="stack">
      <p class="muted">${esc(DOJO.intro)}</p>
      ${link(`#/cinturon/${cur.id}`, `${beltBadge(cur)}
        <div class="grow stack" style="gap:6px"><p class="title">Entrenando: ${beltName(cur).toLowerCase()}</p><p class="small muted">${esc(cur.theme)}</p>
        ${bar(classesDone(cur) / cur.minClasses)}<p class="tiny muted">${Math.min(classesDone(cur), cur.minClasses)} de ${cur.minClasses} clases para poder examinarte</p></div>`, "card row chev hi")}
      ${callout("info", DOJO.honesty)}
      ${section("Cinturones", "🥋")}
      ${BELTS.map((b) => {
        const un = beltUnlocked(b);
        return link(`#/cinturon/${b.id}`, `${beltBadge(b, !un)}
          <div class="grow stack" style="gap:4px"><p class="title">${beltName(b)}</p><p class="small muted">${esc(b.theme)}</p>
          <div class="pills">${pill(`⏱ ${beltMinutes(b)} min/clase`, "var(--info)")}${hasBelt(b) ? pill("✓ Obtenido", "var(--success)") : !un ? pill("🔒 Bloqueado", "var(--muted)") : ""}</div></div>`,
          `card row chev ${un ? "" : "locked"}`);
      }).join("")}
      ${section("Monta tu dojo", "🏠")}
      <div class="card stack" style="gap:10px">${DOJO.setup.map((x) => `<div class="row top"><span style="color:var(--accent)">✓</span><span class="small">${esc(x)}</span></div>`).join("")}</div>
      ${section("Reglas del dojo", "🛑")}
      ${DOJO.safety.map((x) => callout("warning", x)).join("")}
      ${link("#/tecnicas", `<span style="font-size:1.5rem">📚</span><div class="grow"><p class="title">Biblioteca de técnicas</p><p class="small muted">${TECHNIQUES.length} técnicas paso a paso</p></div>`)}
    </div>`,
  };
}

function viewBelt(id) {
  const b = BELTS[Number(id)];
  if (!b) return null;
  const un = beltUnlocked(b), done = classesDone(b), owned = hasBelt(b);
  const techs = b.techniques.map((tid) => TECHNIQUES.find((t) => t.id === tid)).filter(Boolean);
  return {
    title: beltName(b), back: "#/dojo",
    html: `<div class="stack">
      <div class="row">${beltBadge(b, !un)}<div><p class="h2">${esc(b.theme)}</p><p class="small muted">${esc(b.goal)}</p></div></div>
      ${un ? "" : callout("warning", "Obtén el cinturón anterior para entrenar este. Puedes leer sus técnicas para saber lo que viene.")}
      ${owned ? callout("tip", "Cinturón obtenido. Puedes seguir haciendo esta clase para repasar.") : ""}
      <div class="card stack" style="gap:8px">
        <div class="row"><p class="title grow">Clases</p><strong>${done} / ${b.minClasses}</strong></div>
        ${bar(done / b.minClasses, done >= b.minClasses ? "var(--success)" : null)}
        <p class="tiny muted">Recomendado: 3 clases por semana, con un día de descanso entre ellas.</p>
      </div>
      ${un ? `<a class="btn" href="#/clase/${b.id}">▶ Empezar clase guiada (${beltMinutes(b)} min)</a>
        <button class="btn ghost" data-act="dojo-quick" data-id="${b.id}">✓ Ya la he hecho: marcar clase como completada (+${XP.dojoClass} XP)</button>`
        : `<button class="btn" disabled>▶ Empezar clase</button>`}
      ${section("Estructura de la clase", "📋")}
      <div class="card list" style="padding:4px 16px">${b.rounds.map((r) => `
        <div class="list-item"><span style="width:24px;text-align:center">${ROUND_LABEL[r.kind][0]}</span>
          <div class="grow"><p class="small"><strong>${esc(r.title)}</strong></p><p class="tiny muted">${r.repeats > 1 ? `${r.repeats} × ${roundTime(r.seconds)}` : roundTime(r.seconds)}</p></div>
          ${r.calls.length ? pill("🔊 Entrenador", "var(--info)") : ""}</div>`).join("")}</div>
      ${techs.length ? section("Técnicas de este cinturón", "🥋") + techs.map(techniqueRow).join("") : ""}
      ${section("Examen", "🏅")}
      <p class="small muted">Grábate con el móvil y compara con los pasos de cada técnica. Marca cada punto solo cuando lo cumplas de verdad: aquí el único que puede hacerse trampas eres tú.</p>
      <div class="card list" style="padding:4px 16px">${b.exam.map((x, i) => `
        <button class="list-item" data-act="exam-toggle" data-key="${b.id}-${i}" ${!un || owned ? "disabled" : ""}>
          <span class="check sq ${examChecked(b, i) ? "on" : ""}">${examChecked(b, i) ? "✓" : ""}</span><span class="grow small">${esc(x)}</span></button>`).join("")}</div>
      ${owned ? "" : `<button class="btn" style="--c:var(--success)" data-act="belt-earn" data-id="${b.id}" ${canEarn(b) ? "" : "disabled"}>🏅 Obtener ${beltName(b).toLowerCase()} (+${XP.belt} XP)</button>
        ${!canEarn(b) && un ? `<p class="tiny muted center">Necesitas ${b.minClasses} clases y todos los puntos del examen.</p>` : ""}`}
    </div>`,
  };
}

function viewTechniques() {
  return {
    title: "Técnicas", back: "#/dojo",
    html: `<div class="stack">${callout("info", DOJO.numbering)}
      ${Object.keys(KIND_LABEL).map((k) => {
        const items = TECHNIQUES.filter((t) => t.kind === k);
        return items.length ? section(KIND_LABEL[k], KIND_EMOJI[k]) + items.map(techniqueRow).join("") : "";
      }).join("")}</div>`,
  };
}

function viewTechnique(id) {
  const t = TECHNIQUES.find((x) => x.id === id);
  if (!t) return null;
  return {
    title: t.name, back: "#/tecnicas",
    html: `<div class="stack lesson">
      <div class="pills">${pill(`${KIND_EMOJI[t.kind]} ${KIND_LABEL[t.kind]}`)}</div>
      <p style="font-size:1.15rem">${esc(t.summary)}</p>
      ${section("Paso a paso", "🔢")}
      <ol style="--c:var(--accent)">${t.steps.map((x) => `<li><span>${md(x)}</span></li>`).join("")}</ol>
      ${section("Errores típicos", "❌")}
      <ul style="--c:var(--danger)">${t.errors.map((x) => `<li><span>${md(x)}</span></li>`).join("")}</ul>
      ${section("Ejercicio en solitario", "🥋")}
      <div class="card">${esc(t.drill)}</div>
      ${t.partner ? section("Con compañero (opcional)", "👥") + callout("info", t.partner) + callout("warning", "Velocidad al 30 %, sin golpes a la cabeza y con una palabra acordada para parar al instante.") : ""}
      ${callout("tip", "Grábate con el móvil desde un lateral y compara con cada paso. Es la forma más fiable de corregirte sin instructor.")}
    </div>`,
  };
}

let dojoClass = null;
let dojoVoice = (() => { try { return localStorage.getItem("justiciero.voice") !== "0"; } catch (e) { return true; } })();

function buildSegments(b) {
  const segs = [];
  b.rounds.forEach((r, ri) => {
    for (let rep = 0; rep < r.repeats; rep++) {
      segs.push({ round: r, rep, rest: false, seconds: r.seconds });
      if (rep < r.repeats - 1 && r.rest > 0) segs.push({ round: r, rep, rest: true, seconds: r.rest, label: `Siguiente: ${r.title} ${rep + 2}/${r.repeats}` });
      else if (rep === r.repeats - 1 && ri < b.rounds.length - 1) {
        const next = b.rounds[ri + 1];
        segs.push({ round: next, rep: 0, rest: true, seconds: 15, label: `Siguiente: ${next.title}` });
      }
    }
  });
  return segs;
}

function spoken(text) {
  const words = { 1: "uno", 2: "dos", 3: "tres", 4: "cuatro", 5: "cinco", 6: "seis" };
  return text.replace(/[1-6]/g, (d) => words[d]).replace(/-/g, ", ");
}

function say(text) {
  if (!dojoVoice || !("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(spoken(text));
  u.lang = "es-ES";
  const voice = speechSynthesis.getVoices().find((v) => v.lang && v.lang.startsWith("es"));
  if (voice) u.voice = voice;
  u.rate = 1.05;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
function stopSpeech() { try { speechSynthesis.cancel(); } catch (e) { /* no soportado */ } }

function dojoAnnounce(seg) {
  if (seg.rest) { say("Descanso"); beep(1); return; }
  say(seg.round.title);
  beep(2);
  dojoClass.sinceCall = seg.round.calls.length ? seg.round.pace - 2 : 0;
}

function dojoNextCall(round) {
  const c = dojoClass;
  const options = round.calls.length > 1 ? round.calls.filter((x) => x !== c.call) : round.calls;
  c.call = options[Math.floor(Math.random() * options.length)];
  c.sinceCall = 0;
  say(c.call);
}

function dojoAdvance() {
  const c = dojoClass;
  if (c.index + 1 >= c.segments.length) {
    c.finished = true;
    c.running = false;
    say("Clase terminada. Buen trabajo.");
    beep(3);
    return;
  }
  c.index++;
  c.remaining = c.segments[c.index].seconds;
  c.call = "";
  c.sinceCall = 0;
  if (c.running) dojoAnnounce(c.segments[c.index]);
}

function dojoTick() {
  const c = dojoClass;
  if (!c.running || c.finished) return;
  const seg = c.segments[c.index];
  c.remaining--;
  if (!seg.rest) {
    if (c.remaining === 10 && seg.seconds > 30) say("Diez segundos");
    if (seg.round.calls.length && c.remaining > 1) {
      c.sinceCall++;
      if (c.sinceCall >= seg.round.pace) dojoNextCall(seg.round);
    }
  }
  if (c.remaining <= 0) dojoAdvance();
  render();
}

function viewDojoClass(id) {
  const b = BELTS[Number(id)];
  if (!b) return null;
  if (!beltUnlocked(b)) { location.replace(`#/cinturon/${b.id}`); return { title: "", html: "" }; }
  if (!dojoClass || dojoClass.belt.id !== b.id) {
    const segments = buildSegments(b);
    dojoClass = { belt: b, segments, index: 0, remaining: segments[0].seconds, running: false, started: false, finished: false, call: "", sinceCall: 0, saved: false };
    requestWakeLock();
  }
  const c = dojoClass, seg = c.segments[c.index];
  let body;
  if (c.finished) {
    body = `<div class="huge-ico">🥋</div><p class="h2 center">Clase completada</p>
      <p class="center muted">Saluda al dojo, bebe agua y estira. La constancia es la técnica más difícil.</p>
      <button class="btn" style="--c:var(--success)" data-act="dojo-save">Registrar clase (+${XP.dojoClass} XP)</button>`;
  } else if (seg.rest) {
    body = `<p class="eyebrow center" style="color:var(--info)">Descanso</p>
      <div class="big-timer">${mmss(Math.max(0, c.remaining))}</div>
      <p class="center title">${esc(seg.label)}</p>
      <p class="center small muted">${esc(seg.round.cue)}</p>`;
  } else {
    const [emoji, label] = ROUND_LABEL[seg.round.kind];
    body = `<p class="eyebrow center" style="color:var(--accent)">${emoji} ${label}</p>
      <p class="h2 center">${esc(seg.round.title)}${seg.round.repeats > 1 ? ` ${seg.rep + 1}/${seg.round.repeats}` : ""}</p>
      <div class="big-timer">${mmss(Math.max(0, c.remaining))}</div>
      ${seg.round.calls.length ? `<div class="center" style="min-height:96px;display:grid;place-items:center;font-size:2.6rem;font-weight:900;color:var(--accent);line-height:1.1">${esc(c.call || "¡Prepárate!")}</div>` : ""}
      <p class="center small muted">${esc(seg.round.cue)}</p>`;
  }
  const fresh = !c.started;
  return {
    title: beltName(b), back: `#/cinturon/${b.id}`, hideTabs: true,
    action: `<button class="linkbtn" data-act="dojo-voice" aria-label="Voz">${dojoVoice ? "🔊" : "🔇"}</button>${c.finished ? "" : `<button class="linkbtn" data-act="dojo-end">Terminar</button>`}`,
    html: `<div class="session">${bar(c.index / c.segments.length)}${body}
      ${c.finished ? "" : `<div class="row"><button class="btn" data-act="dojo-toggle" style="${c.running ? "--c:var(--card-hi);color:var(--text)" : ""}">${c.running ? "Pausar" : fresh ? "Empezar" : "Seguir"}</button>
        <button class="btn ghost" style="width:110px" data-act="dojo-skip">Saltar</button></div>`}
      ${fresh ? `<p class="tiny muted center">Sube el volumen: el entrenador te cantará las combinaciones. Puedes silenciarlo con 🔊.</p>` : ""}
    </div>`,
  };
}

/* ---------- Sucesos ---------- */

let sucesos = { slug: null, data: null, index: null, loading: false, error: null };
let sucesosAll = false;
const citySlug = (c) => c.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function timeAgo(iso) {
  const min = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (min < 60) return `hace ${Math.max(1, min)} min`;
  if (min < 1440) return `hace ${Math.round(min / 60)} h`;
  return `hace ${Math.round(min / 1440)} d`;
}

async function loadSucesos(force = false) {
  const city = state.profile.city || "";
  const slug = city ? citySlug(city) : null;
  if (!force && (sucesos.loading || (sucesos.slug === slug && (sucesos.data || sucesos.error)))) return;
  sucesos = { ...sucesos, slug, loading: true, error: null, data: null };
  if (location.hash === "#/sucesos") render();
  try {
    if (!sucesos.index) {
      const r = await fetch("feeds/index.json", { cache: "no-store" });
      if (r.ok) sucesos.index = await r.json();
    }
    if (slug) {
      const r = await fetch(`feeds/${slug}.json`, { cache: "no-store" });
      if (r.ok) sucesos.data = await r.json();
      else sucesos.error = "sin-feed";
    } else {
      sucesos.error = "sin-ciudad";
    }
  } catch (e) {
    sucesos.error = "red";
  }
  sucesos.loading = false;
  if (location.hash === "#/sucesos") render();
}

const SEEN_KEY = "justiciero.sucesos.seen";
function lastSeen() { try { return Number(localStorage.getItem(SEEN_KEY)) || 0; } catch (e) { return 0; } }

const fold = (t) => String(t || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
/** Nombres de tu zona (barrio, distrito...) separados por comas. */
const zoneNames = () => (state.profile.zone || "").split(",").map((z) => z.trim()).filter((z) => z.length >= 3);
function inZone(item) {
  const title = fold(item.title);
  return zoneNames().some((z) => new RegExp(`(^|[^a-z0-9])${fold(z).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`).test(title));
}

let locating = false;
async function locateZone() {
  if (!("geolocation" in navigator)) { alert("Tu navegador no permite obtener la ubicación. Escribe tu ciudad y tu barrio a mano."); return; }
  locating = true;
  render();
  try {
    const pos = await new Promise((ok, ko) => navigator.geolocation.getCurrentPosition(ok, ko, { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 }));
    const { latitude, longitude } = pos.coords;
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=16&accept-language=es&lat=${latitude.toFixed(4)}&lon=${longitude.toFixed(4)}`);
    const a = (await r.json()).address || {};
    const city = a.city || a.town || a.village || a.municipality || "";
    const zones = [a.suburb || a.city_district || a.district, a.quarter || a.neighbourhood].filter(Boolean);
    if (!city) throw new Error("sin ciudad");
    commit((s) => { s.profile.city = city; s.profile.zone = [...new Set(zones)].join(", "); });
    toast(`📍 ${zones[0] ? `${zones[0]}, ` : ""}${city}`);
    loadSucesos(true);
  } catch (e) {
    alert("No he podido obtener tu ubicación. Revisa que Safari tenga permiso de ubicación o escribe tu ciudad y tu barrio a mano.");
  } finally {
    locating = false;
    render();
  }
}

function newsCard(i, seen) {
  return `
    <div class="card stack" style="gap:6px">
      <div class="row"><span class="tiny grow muted">${esc(i.source)} · ${timeAgo(i.date)}</span>${seen && new Date(i.date).getTime() > seen ? pill("Nuevo") : ""}</div>
      <a href="${esc(i.link)}" target="_blank" rel="noopener" style="color:var(--text);text-decoration:none"><p class="title">${esc(i.title)}</p></a>
      <div class="row"><a class="linkbtn tiny" style="padding-left:0" href="${esc(i.link)}" target="_blank" rel="noopener">Leer noticia ↗</a><span class="grow"></span>
        <a class="linkbtn tiny" href="#/bitacora-nueva/observacion?t=${encodeURIComponent(i.title)}">📝 Anotar</a></div>
    </div>`;
}

function viewSucesos() {
  const city = state.profile.city || "";
  const zone = state.profile.zone || "";
  const zones = zoneNames();
  if (sucesos.slug !== (city ? citySlug(city) : null) || (!sucesos.data && !sucesos.error && !sucesos.loading)) setTimeout(() => loadSucesos(), 0);
  const seen = lastSeen();
  const cities = sucesos.index ? sucesos.index.cities.map((c) => c.city) : [];
  const place = zones[0] ? `"${zones[0]}" ${city}` : `"${city || "España"}"`;
  const newsQuery = encodeURIComponent(`${place} (sucesos OR detenido OR robo OR agresión)`);
  const alertQuery = encodeURIComponent(`${place} (sucesos OR detenido OR robo)`);
  let feed = "";
  if (!city) {
    feed = `<div class="card muted">Pulsa «Usar mi ubicación» o escribe tu ciudad para ver los sucesos de tu zona.</div>`;
  } else if (sucesos.loading) {
    feed = `<div class="card muted center">Cargando noticias…</div>`;
  } else if (sucesos.error === "red") {
    feed = callout("warning", "No hay conexión. Vuelve a intentarlo cuando tengas internet.");
  } else if (sucesos.error === "sin-feed" || !sucesos.data) {
    feed = callout("info", `Todavía no hay resumen automático para **${city}** (está disponible para las ${cities.length || 60} ciudades más grandes de España). Mientras tanto, usa el botón «Google Noticias» de abajo, que busca directamente en tu zona.`);
  } else {
    const items = sucesos.data.items;
    const near = zones.length ? items.filter(inZone) : [];
    const rest = items.filter((i) => !near.includes(i));
    const fresh = items.filter((i) => new Date(i.date).getTime() > seen).length;
    feed = `<p class="tiny muted">Actualizado ${timeAgo(sucesos.data.updated)} · ${items.length} noticias de los últimos 3 días${seen && fresh ? ` · <strong style="color:var(--accent)">${fresh} nuevas</strong>` : ""}</p>
      ${zones.length ? section(`En tu zona · ${zones.join(", ")}`, "📍") + (near.length ? near.map((i) => newsCard(i, seen)).join("")
        : `<div class="card muted small">Ninguna noticia de los últimos días menciona ${esc(zones.join(" o "))}. Buena señal. Para buscar más a fondo, usa «Google Noticias» abajo.</div>`) : ""}
      ${section(zones.length ? `Resto de ${city}` : `Últimos sucesos en ${city}`, "📰")}
      ${rest.length ? rest.slice(0, sucesosAll ? rest.length : 10).map((i) => newsCard(i, seen)).join("") : `<div class="card muted">No hay más noticias de sucesos en los últimos días.</div>`}
      ${!sucesosAll && rest.length > 10 ? `<button class="btn ghost" data-act="sucesos-all">Ver las ${rest.length} noticias</button>` : ""}`;
    setTimeout(() => { try { localStorage.setItem(SEEN_KEY, String(Date.now())); } catch (e) { /* sin almacenamiento */ } }, 2000);
  }
  return {
    title: "Sucesos", back: "#/mas",
    action: city ? `<button class="linkbtn" data-act="sucesos-reload" aria-label="Actualizar">↻</button>` : "",
    html: `<div class="stack">
      ${callout("danger", "Enterarte de un suceso **no es para ir allí**. Sirve para evitar zonas, avisar a los tuyos y estar atento. Si sabes algo útil para la investigación, llama al 091 / 062 o usa AlertCops. No difundas bulos ni datos de nadie.")}
      <div class="card stack" style="gap:10px">
        <button class="btn" data-act="sucesos-locate" ${locating ? "disabled" : ""}>${locating ? "Buscando tu zona…" : "📍 Usar mi ubicación"}</button>
        <div class="field"><label for="sucesos-city">Ciudad o pueblo</label>
          <input type="text" id="sucesos-city" list="sucesos-cities" value="${esc(city)}" placeholder="Ej. Madrid" autocomplete="off"></div>
        <div class="field"><label for="sucesos-zone">Barrio o distrito (opcional, separa varios con comas)</label>
          <input type="text" id="sucesos-zone" value="${esc(zone)}" placeholder="Ej. Latina, Aluche" autocomplete="off"></div>
        <button class="btn ghost" data-act="sucesos-city">Guardar zona</button>
        <datalist id="sucesos-cities">${cities.map((c) => `<option value="${esc(c)}">`).join("")}</datalist>
        <p class="tiny muted">Tu ubicación solo se usa para saber tu ciudad y tu barrio. No se guarda ni se envía a nadie más.</p>
      </div>
      ${feed}
      ${section("Buscar más en tu zona", "🔎")}
      <div class="card list" style="padding:4px 16px">
        <a class="list-item chev" href="https://news.google.com/search?q=${newsQuery}%20when%3A7d&hl=es&gl=ES&ceid=ES%3Aes" target="_blank" rel="noopener"><span style="width:28px;text-align:center">🗞️</span><span class="grow">Google Noticias: sucesos en ${esc(zones[0] || city || "tu zona")} (7 días)</span></a>
        <a class="list-item chev" href="https://alertcops.ses.mir.es/" target="_blank" rel="noopener"><span style="width:28px;text-align:center">🚨</span><span class="grow">AlertCops: alertas oficiales y avisar a la policía</span></a>
        <a class="list-item chev" href="https://x.com/policia" target="_blank" rel="noopener"><span style="width:28px;text-align:center">👮</span><span class="grow">Policía Nacional (@policia)</span></a>
        <a class="list-item chev" href="https://x.com/guardiacivil" target="_blank" rel="noopener"><span style="width:28px;text-align:center">🚓</span><span class="grow">Guardia Civil (@guardiacivil)</span></a>
        <a class="list-item chev" href="https://www.interior.gob.es/opencms/es/prensa/balances-e-informes/" target="_blank" rel="noopener"><span style="width:28px;text-align:center">📊</span><span class="grow">Balance de criminalidad por municipio (Interior)</span></a>
      </div>
      ${section("Que te avisen", "🔔")}
      <div class="card stack" style="gap:10px">
        <p class="small">Crea una <strong>alerta de Google</strong> y te llegará un correo cada vez que se publique un suceso en ${esc(zones[0] || city || "tu zona")}.</p>
        <a class="btn ghost" href="https://www.google.com/alerts?q=${alertQuery}" target="_blank" rel="noopener">Crear alerta por correo</a>
        <p class="small">Sigue también en X o Instagram a la <strong>Policía Local</strong> y al <strong>112</strong> de tu comunidad, y únete al grupo de vecinos de tu barrio: suelen ser los primeros en avisar.</p>
      </div>
    </div>`,
  };
}

/* ---------- Onboarding ---------- */

let onb = { page: 0, alias: "", isAdult: true, accepted: false, contactName: "", contactPhone: "" };

function renderOnboarding() {
  document.body.classList.add("no-tabbar");
  $("#topbar").style.display = "none";
  const feature = (emoji, text) => `<div class="feature"><span class="ico">${emoji}</span><span>${text}</span></div>`;
  const pages = [
    `<div class="big">🌙</div><h2>Justiciero</h2>
     <p style="font-size:1.15rem" class="muted">Un programa de 12 meses para convertirte en alguien que protege a los demás por la noche. De verdad.</p>
     <div class="stack" style="gap:12px">
       ${feature("💪", "Entrenamiento progresivo, empezando en casa")}${feature("🥋", "Dojo en casa: 7 cinturones con entrenador por voz")}${feature("⛑️", "Primeros auxilios, la habilidad que más vidas salva")}
       ${feature("⚖️", "Lo que la ley te permite y lo que no")}${feature("👁️", "Observación y memoria de detective")}
       ${feature("🎭", "Simulador de situaciones reales")}${feature("🛡️", "Del entrenamiento al servicio real")}</div>`,
    `<div class="big">💬</div><h2>La verdad sobre Batman</h2>
     <p style="font-size:1.15rem" class="muted">En la vida real, un justiciero enmascarado que pega a delincuentes acaba herido, detenido o las dos cosas.</p>
     ${callout("danger", "Nada de armas, persecuciones, máscaras ni «dar lecciones».")}
     ${callout("tip", "Lo que sí funciona: estar en forma, saber primeros auxilios, ser un testigo excelente, saber desescalar y unirte a quienes ya protegen la ciudad de noche (Protección Civil, Cruz Roja, emergencias...).")}
     <p class="small muted">Esta app te convierte en ese tipo de héroe. El que llega a casa entero y ha ayudado de verdad.</p>`,
    `<div class="big">❤️</div><h2>Antes de empezar</h2>
     <p style="font-size:1.15rem" class="muted">Unas reglas para que esto sea seguro.</p>
     <div class="stack" style="gap:12px">
       ${feature("🩺", "Si tienes alguna condición de salud, consulta a tu médico antes de entrenar.")}
       ${feature("🏠", "Las primeras semanas son en casa. La calle llega cuando estés preparado.")}
       ${feature("🥋", "Artes marciales en tu propio dojo: técnica lenta y limpia, y nunca contra personas sin control.")}
       ${feature("📞", "Ante cualquier peligro: distancia y 112.")}</div>
     <label class="switch card"><span class="small">Entiendo que esta app no sustituye a la formación presencial ni me autoriza a intervenir en situaciones peligrosas.</span>
       <input type="checkbox" data-onb="accepted" ${onb.accepted ? "checked" : ""}></label>`,
    `<div class="big">🦇</div><h2>Tu identidad</h2>
     <p style="font-size:1.15rem" class="muted">Todo se guarda solo en tu iPhone.</p>
     <div class="field"><label>Tu alias de vigilante</label><input type="text" data-onb="alias" value="${esc(onb.alias)}" autocomplete="off"></div>
     <label class="switch"><span>Soy mayor de edad</span><input type="checkbox" data-onb="isAdult" ${onb.isAdult ? "checked" : ""}></label>
     <div id="minor-note">${onb.isAdult ? "" : callout("info", "Perfecto, puedes hacer el programa. Las partes de calle se adaptan: siempre de día o con un adulto, y el voluntariado a través de programas juveniles.")}</div>
     <p class="small muted">Tu «Alfred»: alguien de confianza que siempre sepa dónde estás (opcional, puedes añadirlo después).</p>
     <div class="field"><label>Nombre</label><input type="text" data-onb="contactName" value="${esc(onb.contactName)}"></div>
     <div class="field"><label>Teléfono</label><input type="tel" data-onb="contactPhone" value="${esc(onb.contactPhone)}"></div>`,
  ];
  $("#app").innerHTML = `<div class="onb">
    <div class="stack grow" style="gap:18px">${pages[onb.page]}</div>
    <div class="dots">${pages.map((_, i) => `<span class="${i === onb.page ? "on" : ""}"></span>`).join("")}</div>
    <div class="row">${onb.page ? `<button class="btn ghost" style="width:auto;padding:14px 20px" data-act="onb-back">Atrás</button>` : ""}
      <button class="btn" id="onb-next" data-act="onb-next">${onb.page < 3 ? "Siguiente" : "Empezar en La Cueva"}</button></div>
  </div>`;
  updateOnbButton();
}

function onbCanContinue() {
  if (onb.page === 2) return onb.accepted;
  if (onb.page === 3) return onb.alias.trim().length > 0;
  return true;
}
function updateOnbButton() {
  const b = $("#onb-next");
  if (b) b.disabled = !onbCanContinue();
}

/* ---------- Router y render ---------- */

const TABS = [
  ["#/base", "🌙", "Base"], ["#/programa", "🗺️", "Programa"], ["#/entreno", "💪", "Entreno"],
  ["#/academia", "📚", "Academia"], ["#/mas", "☰", "Más"],
];

const ROUTES = [
  [/^#\/base$/, viewBase],
  [/^#\/programa$/, viewProgram],
  [/^#\/entreno$/, viewTraining],
  [/^#\/academia$/, viewAcademy],
  [/^#\/mas$/, viewMore],
  [/^#\/fase\/(\d+)$/, viewPhase],
  [/^#\/entreno\/([\w-]+)$/, viewWorkout],
  [/^#\/sesion\/([\w-]+)$/, viewSession],
  [/^#\/test$/, viewTest],
  [/^#\/modulo\/([\w-]+)$/, viewModule],
  [/^#\/leccion\/([\w-]+)\/([\w-]+)$/, viewLesson],
  [/^#\/codigo$/, viewCode],
  [/^#\/escenarios$/, viewScenarios],
  [/^#\/escenario\/([\w-]+)$/, viewScenario],
  [/^#\/kim$/, viewKim],
  [/^#\/salida$/, viewOuting],
  [/^#\/emergencias$/, viewEmergency],
  [/^#\/equipo$/, viewGear],
  [/^#\/rangos$/, viewRanks],
  [/^#\/aviso$/, viewAbout],
  [/^#\/instalar$/, viewInstall],
  [/^#\/bitacora(?:\/(\w+))?$/, viewJournal],
  [/^#\/bitacora-nueva\/(\w+)(?:\?t=(.*))?$/, (k, t) => viewJournalNew(k, t ? decodeURIComponent(t) : "")],
  [/^#\/sucesos$/, viewSucesos],
  [/^#\/semana$/, viewWeek],
  [/^#\/autoridad$/, viewAuthority],
  [/^#\/mente$/, viewMental],
  [/^#\/practica\/([\w-]+)$/, viewPractice],
  [/^#\/sos-mental$/, viewSOSMind],
  [/^#\/reinicio$/, viewReboot],
  [/^#\/plan$/, viewPlan],
  [/^#\/plan-test$/, viewPlanQuiz],
  [/^#\/nutricion$/, viewNutrition],
  [/^#\/mallorca$/, viewMallorca],
  [/^#\/ia$/, viewCoachSettings],
  [/^#\/glow$/, viewGlow],
  [/^#\/glow-revision$/, viewGlowCheckin],
  [/^#\/glow-comparar$/, viewGlowCompare],
  [/^#\/productos$/, viewProducts],
  [/^#\/oraculo$/, viewOracle],
  [/^#\/oraculo-sobre-ti$/, viewOracleAbout],
  [/^#\/oraculo-notas$/, viewOracleNotes],
  [/^#\/oraculo-programas$/, viewOraclePrograms],
  [/^#\/oraculo-progreso$/, viewOracleProgress],
  [/^#\/oraculo-test\/(\w+)$/, viewOracleTest],
  [/^#\/oraculo-nota\/([\w-]+)$/, viewOracleNote],
  [/^#\/piel-pelo$/, viewCareProfile],
  [/^#\/producto\/([\w-]+)$/, viewProduct],
  [/^#\/impulso$/, viewUrge],
  [/^#\/ruta\/([\w-]+)$/, viewRoute],
  [/^#\/perfil$/, viewProfile],
  [/^#\/dojo$/, viewDojo],
  [/^#\/cinturon\/(\d+)$/, viewBelt],
  [/^#\/tecnicas$/, viewTechniques],
  [/^#\/tecnica\/([\w-]+)$/, viewTechnique],
  [/^#\/clase\/(\d+)$/, viewDojoClass],
];

function tabFor(hash) {
  const map = { fase: "#/programa", entreno: "#/entreno", sesion: "#/entreno", test: "#/entreno", modulo: "#/academia", leccion: "#/academia",
    codigo: "#/academia", escenarios: "#/academia", escenario: "#/academia", kim: "#/academia",
    sucesos: "#/mas", semana: "#/base", autoridad: "#/mas", ruta: "#/mas", mente: "#/mas", practica: "#/mas", reinicio: "#/mas", impulso: "#/mas", plan: "#/entreno", "plan-test": "#/entreno", nutricion: "#/entreno", mallorca: "#/mas", ia: "#/mas", glow: "#/mas", "glow-revision": "#/mas", "glow-comparar": "#/mas", productos: "#/mas", oraculo: "#/mas", "oraculo-sobre-ti": "#/mas", "oraculo-notas": "#/mas", "oraculo-nota": "#/mas", "oraculo-programas": "#/mas", "oraculo-progreso": "#/mas", "oraculo-test": "#/mas", "piel-pelo": "#/mas", producto: "#/mas", "sos-mental": "#/base", dojo: "#/entreno", cinturon: "#/entreno", tecnicas: "#/entreno", tecnica: "#/entreno", clase: "#/entreno" };
  const key = hash.split("/")[1];
  return TABS.find(([h]) => h === hash)?.[0] || map[key] || "#/mas";
}

let lastHash = null;

function render() {
  if (!state.profile.onboarded) return renderOnboarding();
  $("#topbar").style.display = "";
  const hash = location.hash || "#/base";
  let view = null;
  for (const [re, fn] of ROUTES) {
    const m = hash.match(re);
    if (m) { view = fn(...m.slice(1)); break; }
  }
  if (!view) { location.replace("#/base"); return; }

  if (hash !== lastHash && !hash.startsWith("#/sesion")) session = null;
  if (hash !== lastHash && hash !== "#/sucesos") sucesosAll = false;
  if (hash !== lastHash && hash !== "#/impulso") urgeStart = null;
  if (hash !== lastHash && hash !== "#/plan-test") quiz = null;
  if (hash !== lastHash && hash !== "#/plan") planWeekSel = 0;
  if (hash !== lastHash) coach.error = null;
  if (hash !== lastHash && hash !== "#/glow-revision" && glowDraft) { glowDraft.newPhotos.forEach((n) => photoDel(n).catch(() => {})); glowDraft = null; }
  if (hash !== lastHash && !hash.startsWith("#/oraculo-test/")) questionnaire = null;
  if (hash !== lastHash && hash !== "#/glow-comparar") glowCmp = { before: null, after: null, slider: false, loading: false, error: null };
  if (hash !== lastHash && !hash.startsWith("#/entreno/")) quickFeelFor = null;
  if (hash !== lastHash) productUI = { loading: false, error: null };
  if (hash !== lastHash && !hash.startsWith("#/producto/") && productDraft) { if (productDraft.newPhoto) photoDel(productDraft.newPhoto).catch(() => {}); productDraft = null; }
  if (hash !== lastHash && !hash.startsWith("#/clase")) { if (dojoClass) stopSpeech(); dojoClass = null; }
  if (hash !== lastHash && !hash.startsWith("#/escenario/")) scenarioPlay = null;
  if (hash !== lastHash && hash !== "#/kim") kim = { stage: "menu", hard: kim.hard };

  const top = $("#topbar");
  top.className = `topbar${view.back ? "" : " large"}`;
  top.innerHTML = `${view.back ? `<button class="back" data-act="back" data-href="${view.back}">Atrás</button>` : ""}<h1>${esc(view.title)}</h1>${view.action || ""}`;
  document.body.classList.toggle("no-tabbar", !!view.hideTabs);
  const active = tabFor(hash);
  $("#tabbar").innerHTML = TABS.map(([h, emoji, label]) =>
    `<button class="tab ${h === active ? "active" : ""}" data-act="tab" data-href="${h}"><span class="ico">${emoji}</span>${label}</button>`).join("");

  const scrollY = hash === lastHash ? window.scrollY : 0;
  $("#app").innerHTML = view.html;
  window.scrollTo(0, hash === "#/oraculo" ? document.body.scrollHeight : scrollY);
  lastHash = hash;
  hydratePhotos();
}

/* ---------- Acciones ---------- */

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

let audioCtx = null;
function beep(times = 1) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    for (let i = 0; i < times; i++) {
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.frequency.value = 880;
      gain.gain.value = 0.15;
      osc.connect(gain).connect(audioCtx.destination);
      const t = audioCtx.currentTime + i * 0.25;
      osc.start(t);
      osc.stop(t + 0.15);
    }
  } catch (e) { /* sin audio */ }
}

let wakeLock = null;
async function requestWakeLock() {
  try { if ("wakeLock" in navigator && !wakeLock) wakeLock = await navigator.wakeLock.request("screen"); wakeLock?.addEventListener?.("release", () => { wakeLock = null; }); } catch (e) { /* no soportado */ }
}

const ACTIONS = {
  tab: (d) => { location.hash = d.href; },
  back: (d) => { location.hash = d.href; },
  expand: (d, el) => el.querySelector("p.small").classList.toggle("clamp"),
  "toggle-task": (d) => commit((s) => {
    const i = s.completedTasks.indexOf(d.id);
    if (i >= 0) { s.completedTasks.splice(i, 1); s.xp = Math.max(0, s.xp - XP.task); }
    else { s.completedTasks.push(d.id); gainXP(XP.task); markActive(); markHabit(d.id.startsWith("r-") ? "ruta" : "mision"); }
  }),
  "practice-done": () => {
    commit((s) => { gainXP(XP.mental); markActive(); markHabit("mental"); }, false);
    location.hash = "#/mente";
  },
  "reboot-checkin": (d) => commit((s) => {
    s.rebootLog = s.rebootLog || {};
    if (s.rebootLog[dayKey()] === undefined) gainXP(XP.mental);
    s.rebootLog[dayKey()] = d.v === "1";
    markActive();
    markHabit("reinicio");
  }),
  "reboot-start": () => commit((s) => {
    const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + REBOOT.length);
    s.rebootUntil = d.getTime();
  }),
  "reboot-stop": () => {
    if (confirm("¿Terminar la semana de reinicio? Tu plan volverá al de tu fase. El contador y tu mejor racha se mantienen.")) commit((s) => { s.rebootUntil = null; });
  },
  "reboot-barrier": (d) => commit((s) => {
    const i = Number(d.i), list = s.rebootBarriers || (s.rebootBarriers = []);
    const at = list.indexOf(i);
    if (at >= 0) list.splice(at, 1); else list.push(i);
  }),
  "urge-start": () => { urgeStart = Date.now(); render(); },
  coach: (d) => coachAdapt(COACH_REQUESTS[Number(d.i)][1]),
  "coach-custom": () => { const t = document.getElementById("coach-text").value.trim(); if (t) coachAdapt(t.slice(0, 300)); },
  "coach-reset": () => {
    commit((s) => { if (s.aiSessions) delete s.aiSessions[dayNumber(new Date())]; }, false);
    const original = planSession(state.trainingPlan);
    location.hash = original ? `#/entreno/${original.id}` : "#/plan";
    render();
  },
  "groq-save": () => {
    const key = document.getElementById("groq-key").value.trim();
    if (!key) return;
    try { localStorage.setItem(GROQ_KEY, key); } catch (e) { toast("No se pudo guardar"); return; }
    toast("Clave guardada");
    render();
  },
  "groq-delete": () => { try { localStorage.removeItem(GROQ_KEY); } catch (e) { /* sin almacenamiento */ } render(); },
  "groq-model": () => {
    const model = document.getElementById("groq-model").value.trim();
    try { if (model) localStorage.setItem(GROQ_MODEL, model); else localStorage.removeItem(GROQ_MODEL); } catch (e) { /* sin almacenamiento */ }
    toast("Modelo guardado");
  },
  "groq-test": async () => {
    const el = document.getElementById("groq-status");
    el.textContent = "Probando…";
    try { el.textContent = `Conexión correcta. Modelo disponible: ${await groqPickModel(groqKey())}`; } catch (e) { el.textContent = e.message; }
  },
  "quiz-set": (d) => {
    const [k, v] = d.v.split(":");
    quiz.a[k] = k === "goal" || k === "sex" ? v : k === "pullupBar" || k === "lowImpact" ? v === "1" : Number(v);
    render();
  },
  "quiz-focus": (d) => {
    const f = quiz.a.focus, i = f.indexOf(d.v);
    if (i >= 0) f.splice(i, 1); else f.push(d.v);
    render();
  },
  "quiz-back": () => { quiz.step = Math.max(0, quiz.step - 1); render(); window.scrollTo(0, 0); },
  "quiz-next": () => {
    if (quiz.step < QUIZ_STEPS - 1) { quiz.step++; render(); window.scrollTo(0, 0); return; }
    const a = { ...quiz.a, start: Date.now() };
    commit((s) => {
      s.trainingPlan = a;
      s.weights = s.weights || [];
      const last = s.weights[s.weights.length - 1];
      if (!last || Math.abs(last.kg - a.weightKg) > 0.05) s.weights.push({ id: String(Date.now()), date: Date.now(), kg: a.weightKg });
    }, false);
    quiz = null;
    location.hash = "#/plan";
  },
  "plan-week": (d) => {
    const cur = Math.max(1, planWeekOf(state.trainingPlan));
    planWeekSel = Math.min(PLAN_WEEKS, Math.max(1, (planWeekSel || cur) + Number(d.d)));
    render();
  },
  "plan-level": (d) => commit((s) => { s.trainingPlan.level = Math.min(3, Math.max(0, s.trainingPlan.level + Number(d.d))); }),
  "plan-cycle": () => { planWeekSel = 0; commit((s) => { s.trainingPlan.level = Math.min(3, s.trainingPlan.level + 1); s.trainingPlan.start = Date.now(); }); },
  "plan-redo": () => { quiz = null; location.hash = "#/plan-test"; },
  "plan-delete": () => { if (confirm("¿Borrar el plan? Tu historial de entrenos y de peso se mantiene.")) commit((s) => { s.trainingPlan = null; }); },
  "weight-add": () => {
    const kg = parseFloat(String(document.getElementById("weight-input").value).replace(",", "."));
    if (!(kg >= 30 && kg <= 250)) { toast("Peso no válido"); return; }
    commit((s) => { s.weights = s.weights || []; s.weights.push({ id: String(Date.now()), date: Date.now(), kg }); markActive(); });
    toast("Peso registrado");
  },
  "route-choose": (d) => { commit((s) => { s.profile.route = d.id; }); toast("Ruta principal elegida"); },
  "toggle-habit": (d) => {
    const item = plan().find((i) => i.id === d.id);
    if (!item) return;
    commit((s) => {
      s.habitLog = s.habitLog || {};
      const k = dayKey();
      let log = s.habitLog[k] || [];
      if (habitDone(item)) log = log.filter((x) => x !== item.id && x !== `kind:${item.kind}`);
      else { log.push(item.id); markActive(); }
      s.habitLog[k] = log;
    });
  },
  "workout-quick": (d) => {
    const w = findWorkout(d.id);
    logWorkout(w, w.minutes);
    quickFeelFor = w.id;
    render();
  },
  "feel-set": (d) => { session.feel = Number(d.v); render(); },
  "feel-log": (d) => {
    commit((s) => { const log = s.workouts.find((x) => x.workoutID === quickFeelFor); if (log) log.feel = Number(d.v); });
    toast("Gracias: así ajusto tu nivel");
  },
  "workout-voice": () => {
    workoutVoice = !workoutVoice;
    try { localStorage.setItem("justiciero.workout.voice", workoutVoice ? "1" : "0"); } catch (e) { /* sin almacenamiento */ }
    if (!workoutVoice) stopSpeech();
    render();
  },
  suggest: (d) => {
    const s = levelSuggestion();
    commit((st) => {
      if (d.v === "1" && s) st.trainingPlan.level = Math.min(3, Math.max(0, st.trainingPlan.level + (s === "up" ? 1 : -1)));
      const newest = st.workouts.find((w) => w.workoutID.startsWith("plan-") && w.feel != null);
      st.levelSuggestionSeen = newest ? newest.id : null;
    });
  },
  "glow-rate": (d) => { glowDraft.ratings[d.q] = Number(d.v); render(); },
  "glow-save": () => {
    const g = glowDraft;
    GLOW.questions.forEach((q) => { if (g.ratings[q.id] == null) g.ratings[q.id] = 3; });
    const { newPhotos, ...checkin } = g;
    commit((s) => {
      s.glowStart = s.glowStart || Date.now();
      s.glowCheckins = (s.glowCheckins || []).filter((c) => c.id !== checkin.id);
      s.glowCheckins.push(checkin);
      s.glowCheckins.sort((a, b) => a.date - b.date);
      const k = dayKey(new Date(checkin.date));
      s.habitLog[k] = s.habitLog[k] || [];
      if (!s.habitLog[k].includes("glow-revision")) s.habitLog[k].push("glow-revision");
      if (checkin.weightKg) { s.weights = s.weights || []; s.weights.push({ id: String(Date.now()), date: Date.now(), kg: checkin.weightKg }); }
      markActive();
    }, false);
    // La puntuación se calcula con la revisión ya guardada (cuenta las rutinas de ese día).
    commit((s) => { const c = s.glowCheckins.find((x) => x.id === checkin.id); c.score = glowScore(new Date(c.date), c); }, false);
    glowDraft = null;
    toast("Revisión guardada");
    location.hash = "#/glow";
  },
  "glow-delete": () => {
    if (!confirm("Se borran todas tus fotos y revisiones de este dispositivo. No se puede deshacer. ¿Continuar?")) return;
    photoClear().catch(() => {});
    commit((s) => { s.glowCheckins = []; s.glowStart = null; });
  },
  "glow-view": (d) => { glowCmp.slider = d.v === "1"; render(); },
  "glow-ai": () => glowAnalyze(),
  "care-set": (d) => commit((s) => { s.careProfile = { ...careProfile(), [d.k]: d.v }; s.routineReview = null; }),
  "care-toggle": (d) => commit((s) => {
    const p = { ...careProfile() };
    p[d.k] = p[d.k].includes(d.v) ? p[d.k].filter((x) => x !== d.v) : [...p[d.k], d.v];
    s.careProfile = p; s.routineReview = null;
  }),
  "product-ai": () => productAnalyze(),
  "product-save": () => {
    const d = productDraft;
    commit((s) => {
      s.products = s.products || [];
      const i = s.products.findIndex((x) => x.id === d.p.id);
      if (i >= 0) { const old = s.products[i].photo; if (old && old !== d.p.photo) photoDel(old).catch(() => {}); s.products[i] = d.p; } else s.products.push(d.p);
      s.routineReview = null;
    }, false);
    productDraft = null;
    toast("Producto guardado");
    location.hash = "#/productos";
  },
  "product-delete": () => {
    if (!confirm("¿Quitar este producto?")) return;
    const p = productDraft.p;
    if (p.photo) photoDel(p.photo).catch(() => {});
    commit((s) => { s.products = s.products.filter((x) => x.id !== p.id); s.routineReview = null; }, false);
    productDraft = null;
    location.hash = "#/productos";
  },
  "routine-review": () => routineReviewAI(),
  "oracle-accept": () => { oracle.accepted = true; saveOracle(); render(); },
  "oracle-topic": (d) => oracleSend(ORACLE.topics[Number(d.i)]),
  "oracle-send": () => oracleSend(document.getElementById("oracle-text").value),
  "oracle-mic": () => oracleToggleMic(),
  "oracle-close": () => { oracleUI.askMood = true; render(); },
  "oracle-mood-after": (d) => { oracleUI.askMood = false; oracleSummarize(d.v === "" ? null : Number(d.v)); },
  "oracle-mood": (d) => { oracle.sessionMood = Number(d.v); saveOracle(); render(); },
  "oracle-program": (d) => {
    const id = d.id || null;
    if (id !== oracle.program) { oracle.program = id; oracle.step = 0; saveOracle(); }
    location.hash = "#/oraculo";
  },
  "oracle-program-start": () => oracleSend("Empecemos la sesión de hoy del programa."),
  "test-answer": (d) => { questionnaire.answers[Number(d.i)] = Number(d.v); render(); },
  "test-finish": () => {
    const q = questionnaire, t = { id: String(Date.now()), date: Date.now(), kind: q.kind, answers: q.answers, score: q.answers.reduce((a, b) => a + b, 0) };
    oracle.tests.push(t); saveOracle(); q.result = t;
    window.scrollTo(0, 0); render();
  },
  "oracle-voice": () => {
    oracleVoice = !oracleVoice;
    try { localStorage.setItem("justiciero.oraculo.voice", oracleVoice ? "1" : "0"); } catch (e) { /* sin almacenamiento */ }
    if (!oracleVoice) stopSpeech();
    render();
  },
  "oracle-clear": () => { if (confirm("¿Borrar la conversación? Las notas de tus sesiones se mantienen.")) { oracle.messages = []; oracleUI.crisis = false; saveOracle(); render(); } },
  "oracle-about": () => { oracle.about = document.getElementById("oracle-about").value.slice(0, 1500); saveOracle(); toast("Guardado"); location.hash = "#/oraculo"; },
  "oracle-share": async (d) => {
    const text = noteShareText(oracle.notes.find((n) => n.id === d.id));
    try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); toast("Copiado"); } } catch (e) { /* cancelado */ }
  },
  "oracle-note-delete": (d) => { if (confirm("¿Borrar esta nota?")) { oracle.notes = oracle.notes.filter((n) => n.id !== d.id); saveOracle(); location.hash = "#/oraculo-notas"; } },
  "session-end": () => { session.running = false; session.stage = "finished"; render(); },
  "dojo-quick": (d) => {
    const b = BELTS[Number(d.id)];
    if (!beltUnlocked(b)) return;
    logDojoClass(b);
    toast(`Clase registrada · ${classesDone(b)}/${b.minClasses}`);
    render();
  },
  "dojo-end": () => { const c = dojoClass; c.running = false; c.finished = true; stopSpeech(); render(); },
  "sucesos-city": () => {
    const city = document.getElementById("sucesos-city").value.trim();
    const zone = document.getElementById("sucesos-zone").value.trim();
    if (!city) return;
    commit((s) => { s.profile.city = city; s.profile.zone = zone; });
    toast("Zona guardada");
    loadSucesos(true);
  },
  "sucesos-locate": () => locateZone(),
  "sucesos-reload": () => loadSucesos(true),
  "sucesos-all": () => { sucesosAll = true; render(); },
  "session-toggle": () => { session.running = !session.running; beep(0); render(); },
  "session-done": () => { sessionFinishSet(); render(); },
  "session-skip": () => { sessionAdvance(); render(); },
  "session-save": () => {
    if (session.saved) return;
    session.saved = true;
    logWorkout(session.w, Math.max(1, Math.round((Date.now() - session.start) / 60000)), session.feel);
    location.hash = session.w.id.startsWith("plan-") ? "#/plan" : "#/entreno";
  },
  step: (d, el) => {
    const input = el.closest("form").querySelector(`[name="${d.target}"]`);
    input.value = Math.max(0, (parseInt(input.value, 10) || 0) + Number(d.step));
  },
  "lesson-done": (d) => {
    const m = MODULES.find((x) => x.id === d.mid);
    if (!state.completedLessons.includes(d.lid)) commit((s) => { s.completedLessons.push(d.lid); gainXP(XP.lesson); markActive(); markHabit("leccion"); }, false);
    location.hash = `#/modulo/${m.id}`;
  },
  "scenario-pick": (d) => {
    const s = SCENARIOS.find((x) => x.id === scenarioPlay.id);
    const i = Number(d.i), score = s.options[i].score;
    scenarioPlay.selected = i;
    commit((st) => {
      const best = st.scenarioBest[s.id];
      markActive();
      markHabit("escenario");
      if (best === undefined || score > best) {
        st.scenarioBest[s.id] = score;
        scenarioPlay.gained = Math.max(0, score - (best || 0)) * XP.scenarioPerPoint;
        gainXP(scenarioPlay.gained);
      }
    });
  },
  "scenario-retry": () => { scenarioPlay = null; render(); },
  "kim-level": (d) => { kim.hard = d.hard === "1"; render(); },
  "kim-start": () => { kimStart(); render(); },
  "kim-recall": () => { kim.stage = "recall"; render(); },
  "kim-pick": (d) => {
    const i = kim.picks.indexOf(d.e);
    if (i >= 0) kim.picks.splice(i, 1); else kim.picks.push(d.e);
    render();
  },
  "kim-check": () => kimFinish(),
  "kim-menu": () => { kim = { stage: "menu", hard: kim.hard }; render(); },
  "outing-check": (d) => { const i = Number(d.i); outingChecks.has(i) ? outingChecks.delete(i) : outingChecks.add(i); render(); },
  "outing-interval": (d) => { outingInterval = Number(d.v); render(); },
  "outing-start": () => {
    if ("Notification" in window && Notification.permission === "default") Notification.requestPermission();
    beep(0);
    outingAlerted = false;
    commit((s) => { s.outing = { started: Date.now(), interval: outingInterval, end: Date.now() + outingInterval * 60000 }; });
    if (state.profile.contactPhone) {
      location.href = smsLink(state.profile.contactPhone, `Salgo ahora. Te aviso cuando vuelva. Si no sabes nada de mí en ${outingInterval * 2} minutos, llámame.`);
    }
  },
  "outing-checkin": () => {
    outingAlerted = false;
    commit((s) => { s.outing.end = Date.now() + s.outing.interval * 60000; });
    toast("Check-in hecho");
  },
  "outing-finish": () => {
    outingChecks = new Set();
    commit((s) => { s.outing = null; }, false);
    location.hash = "#/bitacora-nueva/salida";
  },
  "journal-delete": (d) => { if (confirm("¿Borrar esta entrada?")) commit((s) => { s.journal = s.journal.filter((e) => e.id !== d.id); }); },
  mood: (d, el) => {
    el.parentElement.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === el));
    el.closest("form").querySelector('[name="mood"]').value = d.v;
  },
  metric: (d) => { metric = d.m; render(); },
  "exam-toggle": (d) => commit((s) => {
    const i = s.dojoExam.indexOf(d.key);
    if (i >= 0) s.dojoExam.splice(i, 1); else s.dojoExam.push(d.key);
  }),
  "belt-earn": (d) => {
    const b = BELTS[Number(d.id)];
    if (!canEarn(b)) return;
    commit((s) => { s.dojoBelts.push(b.id); gainXP(XP.belt); markActive(); });
  },
  "dojo-toggle": () => {
    const c = dojoClass;
    c.running = !c.running;
    beep(0);
    if (c.running && !c.started) { c.started = true; dojoAnnounce(c.segments[0]); }
    render();
  },
  "dojo-skip": () => { dojoAdvance(); render(); },
  "dojo-voice": () => {
    dojoVoice = !dojoVoice;
    try { localStorage.setItem("justiciero.voice", dojoVoice ? "1" : "0"); } catch (e) { /* sin almacenamiento */ }
    if (!dojoVoice) stopSpeech();
    render();
  },
  "dojo-save": () => {
    const c = dojoClass;
    if (!c || c.saved) return;
    c.saved = true;
    logDojoClass(c.belt);
    location.hash = `#/cinturon/${c.belt.id}`;
  },
  export: () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `justiciero-${dayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  reset: () => { if (confirm("¿Borrar todo tu progreso? No se puede deshacer.")) { photoClear().catch(() => {}); oracle = ORACLE_EMPTY(); saveOracle(); state = defaultState(); save(); location.hash = "#/base"; render(); } },
  "onb-back": () => { onb.page--; renderOnboarding(); },
  "onb-next": () => {
    if (!onbCanContinue()) return;
    if (onb.page < 3) { onb.page++; renderOnboarding(); window.scrollTo(0, 0); return; }
    commit((s) => {
      Object.assign(s.profile, { alias: onb.alias.trim(), isAdult: onb.isAdult, contactName: onb.contactName.trim(), contactPhone: onb.contactPhone.trim(), startDate: Date.now(), onboarded: true });
    }, false);
    location.hash = state.trainingPlan ? "#/base" : "#/plan-test";
    render();
  },
};

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el || el.tagName === "INPUT" || el.tagName === "SELECT") return;
  const fn = ACTIONS[el.dataset.act];
  if (!fn) return;
  if (el.tagName === "BUTTON") e.preventDefault();
  fn(el.dataset, el);
});

document.addEventListener("input", (e) => {
  const gk = e.target.dataset.glow;
  if (gk && glowDraft) {
    if (gk === "note") glowDraft.note = e.target.value.slice(0, 500);
    else { const v = parseFloat(String(e.target.value).replace(",", ".")); glowDraft[gk] = Number.isFinite(v) && v > 0 ? v : null; }
    return;
  }
  if (e.target.id === "oracle-text") { oracleUI.draft = e.target.value; return; }
  const pk = e.target.dataset.product;
  if (pk && productDraft) { productDraft.p[pk] = e.target.value.slice(0, 80); return; }
  if (e.target.dataset.glowSplit !== undefined) {
    document.querySelectorAll(".compare-slider").forEach((el) => el.style.setProperty("--split", `${e.target.value}%`));
    return;
  }
  const q = e.target.dataset.quiz;
  if (q && quiz) {
    const v = parseFloat(String(e.target.value).replace(",", "."));
    if (!Number.isNaN(v)) quiz.a[q] = v;
    return;
  }
  const key = e.target.dataset.onb;
  if (!key) return;
  onb[key] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
  if (key === "isAdult") {
    $("#minor-note").innerHTML = onb.isAdult ? "" : callout("info", "Perfecto, puedes hacer el programa. Las partes de calle se adaptan: siempre de día o con un adulto, y el voluntariado a través de programas juveniles.");
  }
  updateOnbButton();
});

document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.dataset.glowPose && t.files[0] && glowDraft) {
    const pose = t.dataset.glowPose, draft = glowDraft;
    compressImage(t.files[0]).then(async (blob) => {
      const name = `glow-${Date.now()}-${pose}.jpg`;
      await photoPut(name, blob);
      const old = draft.photos[pose];
      if (old && draft.newPhotos.includes(old)) { photoDel(old).catch(() => {}); draft.newPhotos = draft.newPhotos.filter((n) => n !== old); }
      draft.photos[pose] = name;
      draft.newPhotos.push(name);
      if (glowDraft === draft) render();
    }).catch(() => toast("No se pudo guardar la foto"));
    return;
  }
  if (t.dataset.glowPick) { glowCmp[t.dataset.glowPick] = t.value; render(); return; }
  if (t.dataset.productKind !== undefined && productDraft) { productDraft.p.kind = t.value; render(); return; }
  if (t.dataset.productPhoto !== undefined && t.files[0] && productDraft) {
    const draft = productDraft;
    compressImage(t.files[0]).then(async (blob) => {
      const name = `product-${Date.now()}.jpg`;
      await photoPut(name, blob);
      if (draft.newPhoto) photoDel(draft.newPhoto).catch(() => {});
      draft.newPhoto = name;
      draft.p.photo = name;
      if (productDraft === draft) render();
    }).catch(() => toast("No se pudo guardar la foto"));
    return;
  }
  if (t.dataset.act === "journal-kind") {
    const k = JOURNAL_KINDS[t.value];
    const form = t.closest("form");
    form.querySelector('[name="notes"]').placeholder = k.prompt;
    form.querySelector('[name="title"]').placeholder = k.label;
  }
  if (t.dataset.act === "import" && t.files[0]) {
    t.files[0].text().then((text) => {
      const data = JSON.parse(text);
      if (!data.profile || !Array.isArray(data.completedTasks)) throw new Error("formato");
      if (!confirm("Esto sustituirá tu progreso actual por el de la copia. ¿Continuar?")) return;
      state = Object.assign(defaultState(), data);
      save();
      toast("Copia restaurada");
      render();
    }).catch(() => alert("El archivo no es una copia de seguridad válida de Justiciero."));
  }
});

document.addEventListener("submit", (e) => {
  const form = e.target;
  e.preventDefault();
  const f = new FormData(form);
  const num = (k) => Math.max(0, parseInt(f.get(k), 10) || 0);
  if (form.dataset.form === "test") {
    commit((s) => {
      s.tests.push({ id: String(Date.now()), date: Date.now(), pushups: num("pushups"), squats: num("squats"), plankSeconds: num("plank"), burpees: num("burpees"), run5kMinutes: f.get("hasRun") ? num("run") : null });
      gainXP(XP.test);
      markActive();
      markHabit("test");
    }, false);
    history.length > 1 ? history.back() : (location.hash = "#/perfil");
  } else if (form.dataset.form === "journal") {
    const kind = f.get("kind");
    commit((s) => {
      s.journal.unshift({ id: String(Date.now()), date: Date.now(), kind, title: String(f.get("title")).trim() || JOURNAL_KINDS[kind].label, notes: String(f.get("notes")).trim(), mood: Number(f.get("mood")) || 3 });
      gainXP(XP.journal);
      markActive();
      markHabit("bitacora");
    }, false);
    location.hash = "#/bitacora";
  } else if (form.dataset.form === "profile") {
    commit((s) => {
      Object.assign(s.profile, { alias: String(f.get("alias")).trim() || s.profile.alias, isAdult: f.get("isAdult") === "on", contactName: String(f.get("contactName")).trim(), contactPhone: String(f.get("contactPhone")).trim() });
    });
    toast("Perfil guardado");
  }
});

window.addEventListener("hashchange", render);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    if (session || dojoClass) requestWakeLock();
    outingTick();
    if (location.hash === "#/salida") render();
  }
});

setInterval(() => {
  if (session && location.hash.startsWith("#/sesion")) sessionTick();
  if (dojoClass && location.hash.startsWith("#/clase")) dojoTick();
  if (kim.stage === "memorize" && location.hash === "#/kim") {
    kim.countdown--;
    if (kim.countdown <= 0) kim.stage = "recall";
    render();
  }
  outingTick();
}, 1000);

if ("serviceWorker" in navigator) {
  // Busca versiones nuevas al abrir la app y al volver a ella, y recarga sola cuando llega una.
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").then((reg) => {
    reg.update();
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
  }).catch(() => {}));
}

render();

// Enter envía el mensaje a Oráculo (Mayúsculas + Enter hace un salto de línea).
document.addEventListener("keydown", (e) => {
  if (e.target.id === "oracle-text" && e.key === "Enter" && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    oracleSend(e.target.value);
  }
});
