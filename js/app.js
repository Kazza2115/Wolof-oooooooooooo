/* ===== Jàng Wolof — logique de l'application ===== */

(function () {
  "use strict";

  /* ---------- Constantes de jeu (identiques pour toutes les langues) ---------- */

  const LESSONS_PER_UNIT = 3;
  const XP_PER_CORRECT = 10;
  function COMBO_BONUS(combo) {
    if (combo >= 10) return 20;
    if (combo >= 5) return 10;
    if (combo >= 3) return 5;
    return 0;
  }
  const LESSON_BONUS = 30;
  const PERFECT_BONUS = 50;
  const MASTERY_TARGET = 2;
  const EXAM_QUESTIONS = 12;
  const EXAM_HEARTS = 3;
  const EXAM_BONUS = 60;
  const CONVO_BONUS = 40;
  const AVATARS = ["🦁", "🦜", "🐆", "🦅", "🐘", "⚽", "🌴", "🥁", "🌊", "🔥", "🌙", "⚔️", "🛡️", "👑"];

  /* ---------- Langues disponibles ---------- */

  const LANGS = { wolof: LANG_WOLOF, br: LANG_BR, fr: LANG_FR };

  // Réassignés par setLanguage() selon la langue choisie.
  let APP_CONFIG, UNITS, RANKS, SPELLING_SWAPS, LETTER_NOTES, DISTRACTOR_WORDS,
      NPC_NAMES, CONVO_INTROS, CONVO_BLOCKS;

  /* Traduction de l'interface : le français est la langue par défaut,
   * chaque cours peut fournir un dictionnaire APP_CONFIG.ui qui remplace
   * les textes (ex. cours de français => interface en portugais). */
  function t(key, fallback, vars) {
    let out = (APP_CONFIG && APP_CONFIG.ui && APP_CONFIG.ui[key]) || fallback;
    if (vars) for (const [k, v] of Object.entries(vars)) out = out.split("{" + k + "}").join(v);
    return out;
  }

  /* ---------- Comptes et progression (localStorage) ---------- */

  const STORAGE_KEY = "jang-langs-v3";

  function freshUser(name, avatar) {
    return { name, avatar, createdAt: new Date().toISOString(), pass: null, langs: {} };
  }

  /* ---------- Mot de passe (haché, jamais stocké en clair) ---------- */

  function randomSalt() {
    const a = new Uint8Array(12);
    crypto.getRandomValues(a);
    return [...a].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  async function hashPassword(pass, salt) {
    const data = new TextEncoder().encode(salt + ":" + pass);
    if (crypto.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", data);
      return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    // Repli hors contexte sécurisé (ouverture en file://)
    let h = 5381;
    for (const c of data) h = ((h * 33) ^ c) >>> 0;
    return "djb2:" + h.toString(16);
  }

  async function checkPassword(profileObj, pass) {
    if (!profileObj.pass) return true;
    return (await hashPassword(pass, profileObj.pass.salt)) === profileObj.pass.hash;
  }

  function freshProgress() {
    return {
      xp: 0,
      streak: 0,
      lastDay: null,
      done: {},
      exams: {},
      convos: {},
      stats: { correct: 0, wrong: 0, bestCombo: 0, lessons: 0 }
    };
  }

  function loadDB() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const db = JSON.parse(raw);
        if (db && db.users) {
          db.lang = LANGS[db.lang] ? db.lang : "wolof";
          return db;
        }
      }
    } catch (e) { /* stockage indisponible ou corrompu : on repart de zéro */ }

    // Migration des sauvegardes des anciennes versions (une par langue).
    const db = { currentUser: null, lang: "wolof", users: {} };
    try {
      for (const [langId, oldKey] of [["wolof", "jang-wolof-v2"], ["br", "fala-brasil-v1"]]) {
        const raw = localStorage.getItem(oldKey);
        if (!raw) continue;
        const old = JSON.parse(raw);
        if (!old || !old.users) continue;
        for (const [name, ou] of Object.entries(old.users)) {
          const profile = db.users[name] || (db.users[name] = {
            name, avatar: ou.avatar || AVATARS[0], createdAt: ou.createdAt || "", langs: {}
          });
          profile.langs[langId] = {
            xp: ou.xp || 0,
            streak: ou.streak || 0,
            lastDay: ou.lastDay || null,
            done: ou.done || {},
            exams: ou.exams || {},
            convos: ou.convos || {},
            stats: ou.stats || freshProgress().stats
          };
        }
        if (!db.currentUser && old.currentUser) db.currentUser = old.currentUser;
      }
    } catch (e) { /* anciennes sauvegardes illisibles : on les ignore */ }
    return db;
  }

  let cloudPushTimer = null;

  function scheduleCloudPush() {
    if (typeof CLOUD === "undefined" || !CLOUD.hasSession()) return;
    const p = db.currentUser ? db.users[db.currentUser] : null;
    if (!p || !p.cloudEmail || p.cloudEmail !== CLOUD.email()) return;
    clearTimeout(cloudPushTimer);
    cloudPushTimer = setTimeout(() => {
      p.updatedAt = Date.now();
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); } catch (e) { /* plein */ }
      CLOUD.pushProfile(p).catch(() => { /* hors ligne : on repoussera plus tard */ });
    }, 2500);
  }

  function saveDB() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) { /* stockage indisponible : la session reste en mémoire */ }
    scheduleCloudPush();
  }

  /* Fusion de deux profils (local/cloud) : pour chaque langue, on garde
   * la progression qui a le plus de points. */
  function mergeProfiles(a, b) {
    const merged = { ...a, ...b, langs: { ...(a.langs || {}) } };
    for (const [langId, prog] of Object.entries(b.langs || {})) {
      const mine = merged.langs[langId];
      if (!mine || (prog.xp || 0) >= (mine.xp || 0)) merged.langs[langId] = prog;
    }
    return merged;
  }

  let db = loadDB();

  /* Le profil du chasseur (nom, avatar) — commun à toutes les langues. */
  function profile() {
    return db.currentUser ? db.users[db.currentUser] : null;
  }

  /* La progression du chasseur DANS LA LANGUE EN COURS. */
  function user() {
    const p = profile();
    if (!p) return null;
    return p.langs[db.lang] || (p.langs[db.lang] = freshProgress());
  }

  /* Progression totale (toutes langues) d'un profil, pour l'affichage. */
  function totalXp(p) {
    return Object.values(p.langs || {}).reduce((a, l) => a + (l.xp || 0), 0);
  }

  function langXp(p) {
    return ((p.langs || {})[db.lang] || {}).xp || 0;
  }

  function isLessonDone(unitId, lessonIdx) {
    return ((user().done || {})[unitId] || []).includes(lessonIdx);
  }

  function markLessonDone(unitId, lessonIdx) {
    const done = user().done || (user().done = {});
    const list = done[unitId] || (done[unitId] = []);
    if (!list.includes(lessonIdx)) list.push(lessonIdx);
  }

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function updateStreak() {
    const u = user();
    const today = todayKey();
    if (u.lastDay === today) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    u.streak = u.lastDay === yesterday ? u.streak + 1 : 1;
    u.lastDay = today;
  }

  /* ---------- Rangs ---------- */

  function rankFor(xp) {
    let rank = RANKS[0];
    for (const r of RANKS) if (xp >= r.min) rank = r;
    return rank;
  }

  function nextRank(xp) {
    return RANKS.find((r) => r.min > xp) || null;
  }

  function showRankUp(rank) {
    const overlay = $("rankup-overlay");
    $("rankup-rank").textContent = rank.key;
    $("rankup-rank").style.color = rank.color;
    $("rankup-rank").style.textShadow = `0 0 24px ${rank.color}, 0 0 60px ${rank.color}`;
    $("rankup-name").textContent = rank.name;
    overlay.classList.remove("hidden");
  }

  /* ---------- Outils ---------- */

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickOthers(pool, exclude, n, key) {
    const seen = new Set([key(exclude)]);
    const out = [];
    for (const it of shuffle(pool)) {
      const k = key(it);
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(it);
      if (out.length === n) break;
    }
    return out;
  }

  function normalize(s) {
    return s.toLowerCase()
      .replace(/[?!.,;:'"«»]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stripAccents(s) {
    return normalize(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ñ/g, "n");
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function phoneticEl(text) {
    const n = el("p", "phonetic", text);
    n.dataset.label = t("pronLabel", "🗣 prononciation");
    return n;
  }

  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  /* ---------- Prononciation (synthèse vocale) ---------- */

  const ttsAvailable = "speechSynthesis" in window;
  // Enregistrements de locuteurs natifs de la langue en cours.
  let nativeAudio = {};
  let audioIndex = {};
  let currentClip = null;

  /* Bascule toute l'application sur une langue (données + textes). */
  function setLanguage(id) {
    const L = LANGS[id] || LANGS.wolof;
    db.lang = L.id;
    APP_CONFIG = L.config;
    UNITS = L.units;
    RANKS = L.ranks;
    SPELLING_SWAPS = L.spellingSwaps;
    LETTER_NOTES = L.letterNotes;
    DISTRACTOR_WORDS = L.distractors;
    NPC_NAMES = L.npcNames;
    CONVO_INTROS = L.convoIntros;
    CONVO_BLOCKS = L.convoBlocks;
    nativeAudio = L.audio || {};
    audioIndex = {};
    for (const [k, v] of Object.entries(nativeAudio)) audioIndex[normalize(k)] = v;
    // Textes de l'interface propres à la langue
    document.title = APP_CONFIG.pageTitle;
    const setText = (id, txt) => { const n = $(id); if (n) n.textContent = txt; };
    setText("brand-mascot", APP_CONFIG.mascot);
    setText("brand-name", APP_CONFIG.brandName);
    setText("hero-title", APP_CONFIG.heroTitle);
    setText("hero-sub", APP_CONFIG.heroSub);
    setText("auth-sub", APP_CONFIG.authSub);
    // Textes statiques traduits (interface en portugais pour le cours de français)
    const sq = (sel, txt) => { const n = document.querySelector(sel); if (n) n.textContent = txt; };
    sq("#btn-check", t("check", "Vérifier"));
    sq("#btn-skip", t("skip", "Passer"));
    if ($("btn-continue") && !$("btn-continue").textContent.trim()) {} // géré dynamiquement
    sq("#btn-continue", t("continue", "Continuer"));
    sq("#btn-mode-drill b", t("modeDrill", "Apprentissage en chaîne"));
    sq("#btn-mode-drill small", t("modeDrillSub", "Répète jusqu'à la maîtrise totale"));
    sq("#btn-mode-convo b", t("modeConvo", "Conversation"));
    sq("#btn-mode-convo small", t("modeConvoSub", "Apprends à répondre pour de vrai"));
    sq("#screen-drill-picker .picker-title", t("drillTitle", "🔁 Apprentissage en chaîne"));
    sq("#screen-drill-picker .picker-sub", t("drillSub", "Choisis une unité : chaque mot devra être réussi plusieurs fois d'affilée. Une erreur, et son compteur repart à zéro !"));
    sq("#screen-convo-picker .picker-title", t("convoTitle", "💬 Conversations"));
    sq("#screen-convo-picker .picker-sub", t("convoSub", "Mets en pratique ce que tu as appris dans de vrais dialogues générés au hasard."));
    sq("#screen-auth .system-title", t("systemWord", "⚔ SYSTÈME"));
    sq("#screen-auth .system-heading", t("authWelcome", "Bienvenue, Chasseur"));
    sq("#screen-auth .system-label[for=auth-name]", t("newHunter", "Nouveau chasseur"));
    const ph = (id, txt) => { const n = $(id); if (n) n.placeholder = txt; };
    ph("auth-name", t("phName", "Ton nom de chasseur…"));
    ph("auth-pass", t("phPass", "Choisis un mot de passe (6 caractères min.)…"));
    ph("auth-email", t("phEmail", "E-mail (optionnel — pour te connecter partout)"));
    ph("auth-login-pass", t("phYourPass", "Ton mot de passe…"));
    ph("cloud-email", t("phCloudEmail", "Ton e-mail…"));
    ph("cloud-pass", t("phYourPass", "Ton mot de passe…"));
    sq("#btn-create-account", t("createAccount", "Créer mon compte"));
    sq("#btn-login", t("logIn", "Se connecter"));
    sq("#btn-login-cancel", t("cancel", "Annuler"));
    sq("#btn-show-cloud", t("cloudLoginBtn", "☁️ Se connecter avec mon compte en ligne"));
    sq("#btn-cloud-login", t("logIn", "Se connecter"));
    sq("#auth-login-error", t("wrongPass", "Mot de passe incorrect"));
    sq("#screen-auth .system-note", t("authNote", "Avec un e-mail, ton compte se synchronise en ligne : connecte-toi depuis n'importe quel appareil et retrouve toute ta progression. Sans e-mail, il reste sur cet appareil (code de sauvegarde disponible dans la fenêtre de statut)."));
    sq(".rankup-label", t("rankupLabel", "⚔ LE SYSTÈME A PARLÉ"));
    sq(".rankup-title", t("rankupTitle", "MONTÉE EN RANG"));
    sq("#btn-rankup-close", t("arise", "LEVEZ-VOUS"));
    // Boutons du sélecteur de langue
    document.querySelectorAll("#lang-switch .lang-chip").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === db.lang);
    });
    saveDB();
  }

  function audioFor(item) {
    return nativeAudio[item.wo] || audioIndex[normalize(item.wo)] || null;
  }

  function hasAudio(item) {
    return Boolean(audioFor(item)) || ttsAvailable;
  }

  function speakTTS(item) {
    if (!ttsAvailable) return;
    window.speechSynthesis.cancel();
    // Repli sans enregistrement : chaque mot a un texte `tts` réglé à la
    // main pour qu'une voix française reproduise au mieux la prononciation
    // wolof traditionnelle (voyelles longues, consonnes appuyées, « x »
    // guttural rendu par le r français…).
    const text = APP_CONFIG.ttsSpeakTarget
      ? item.wo
      : item.tts || (item.phon ? item.phon.replace(/\(.*?\)/g, "").replace(/-/g, "") : null);
    if (!text) return;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = APP_CONFIG.ttsLang;
    utter.rate = APP_CONFIG.ttsSpeakTarget ? 0.9 : 0.8;
    window.speechSynthesis.speak(utter);
  }

  function speak(item) {
    // Priorité au vrai accent wolof : enregistrement natif s'il existe,
    // synthèse vocale approximative sinon.
    const file = audioFor(item);
    if (!file) { speakTTS(item); return; }
    if (currentClip) currentClip.pause();
    if (ttsAvailable) window.speechSynthesis.cancel();
    const clip = new Audio(file);
    currentClip = clip;
    clip.onerror = () => speakTTS(item);
    clip.play().catch(() => speakTTS(item));
  }

  function audioButton(item, big) {
    const btn = el("button", "audio-btn" + (big ? " big" : ""), "🔊");
    btn.type = "button";
    btn.title = "Écouter la prononciation";
    btn.addEventListener("click", () => speak(item));
    return btn;
  }

  /* ---------- Fausses orthographes (SPELLING_SWAPS vient des données,
   * propre à chaque langue) ---------- */

  function misspellings(word, count) {
    const out = new Set();
    for (const [re, repl] of shuffle(SPELLING_SWAPS)) {
      if (out.size >= count) break;
      const variant = word.replace(re, repl);
      if (variant !== word && normalize(variant) !== normalize(word)) out.add(variant);
    }
    // Filet de sécurité : doubler la dernière consonne si les swaps n'ont pas suffi.
    if (out.size < count) {
      const doubled = word.replace(/([bdgklmnprst])(?=[^bdgklmnprst]*$)/, "$1$1");
      if (doubled !== word) out.add(doubled);
    }
    return [...out].slice(0, count);
  }

  /* ---------- Génération des exercices ---------- */

  function lessonItems(unit, lessonIdx) {
    if (unit.split) {
      const start = unit.split.slice(0, lessonIdx).reduce((a, n) => a + n, 0);
      return unit.items.slice(start, start + unit.split[lessonIdx]);
    }
    const size = Math.ceil(unit.items.length / LESSONS_PER_UNIT);
    return unit.items.slice(lessonIdx * size, (lessonIdx + 1) * size);
  }

  /* Mélange en évitant deux exercices de suite sur le même mot. */
  function spreadShuffle(arr, key) {
    const a = shuffle(arr);
    for (let i = 1; i < a.length; i++) {
      if (key(a[i]) === key(a[i - 1])) {
        const j = a.findIndex((x, k) => k > i && key(x) !== key(a[i - 1]));
        if (j > 0) [a[i], a[j]] = [a[j], a[i]];
      }
    }
    return a;
  }

  /* Fabrique un exercice d'un type donné, avec replis pour les mots isolés. */
  function makeVaried(item, pool, type) {
    const multiWord = item.wo.trim().split(/\s+/).length >= 2;
    if (type === "build" && !multiWord) type = "type";
    if (type === "gap" && !multiWord) type = "truefalse";
    if (type === "choice") return { type: "choice", direction: "wo2fr", item, pool };
    if (type === "choiceFr") return { type: "choice", direction: "fr2wo", item, pool };
    if (type === "truefalse") {
      const isTrue = Math.random() < 0.5;
      const claim = isTrue ? item.fr : pickOthers(pool, item, 1, (it) => it.fr)[0].fr;
      return { type: "truefalse", item, claim, isTrue, pool };
    }
    return { type, item, pool };
  }

  /* Examen d'unité : questions exigeantes tirées de toute l'unité. */
  function buildExamExercises(unit) {
    const pool = unit.items;
    const seq = shuffle(["choice", "choiceFr", "spelling", "listen", "gap", "build", "type", "truefalse"]);
    const picked = [];
    while (picked.length < EXAM_QUESTIONS) picked.push(...shuffle(pool));
    return picked.slice(0, EXAM_QUESTIONS).map((item, i) => makeVaried(item, pool, seq[i % seq.length]));
  }

  function buildExercises(unit, lessonIdx) {
    const items = lessonItems(unit, lessonIdx);
    const pool = unit.items;
    const exercises = [];

    // 1. Cartes de découverte : le mot, sa prononciation, ses règles de lecture.
    for (const item of items) {
      exercises.push({ type: "intro", item });
    }

    // 2. Reconnaissance rapide (wolof -> français, avec audio).
    for (const item of shuffle(items)) {
      exercises.push({ type: "choice", direction: "wo2fr", item, pool });
    }

    // 3. Exercices variés : types et ordre tirés au sort à chaque session,
    // sans jamais deux exercices de suite sur le même mot.
    const variedTypes = shuffle(["spelling", "choiceFr", "listen", "gap", "build", "truefalse", "type"]);
    let t = 0;
    const varied = [];
    for (const item of shuffle(items)) {
      for (let k = 0; k < 2; k++) {
        varied.push(makeVaried(item, pool, variedTypes[t++ % variedTypes.length]));
      }
    }
    exercises.push(...spreadShuffle(varied, (ex) => ex.item.wo));

    // 4. Final : associer les paires (complétées avec des mots de l'unité si besoin).
    const pairItems = items.slice(0, 5);
    for (const it of shuffle(pool)) {
      if (pairItems.length >= 4) break;
      if (!pairItems.includes(it)) pairItems.push(it);
    }
    exercises.push({ type: "pairs", items: pairItems });

    return exercises;
  }

  /* ---------- Éléments d'interface partagés ---------- */

  const $ = (id) => document.getElementById(id);
  const screens = {
    auth: $("screen-auth"),
    home: $("screen-home"),
    status: $("screen-status"),
    lesson: $("screen-lesson"),
    results: $("screen-results"),
    drillPicker: $("screen-drill-picker"),
    convoPicker: $("screen-convo-picker"),
    convo: $("screen-convo")
  };

  function showScreen(name) {
    Object.entries(screens).forEach(([k, node]) => node.classList.toggle("hidden", k !== name));
    document.body.classList.toggle("system-bg", name === "auth" || name === "status");
    window.scrollTo(0, 0);
  }

  /* ---------- Écran de connexion ---------- */

  let chosenAvatar = AVATARS[0];

  function renderAuth() {
    const listZone = $("auth-profiles");
    listZone.innerHTML = "";
    const names = Object.keys(db.users);
    if (names.length) {
      listZone.appendChild(el("div", "system-label", t("resume", "Reprendre une partie")));
      for (const name of names) {
        const u = db.users[name];
        const rank = rankFor(langXp(u));
        const row = el("button", "profile-row",
          `<span class="profile-avatar">${u.avatar}</span>` +
          `<span class="profile-name">${escapeHtml(u.name)}${u.pass ? ' <span class="profile-lock">🔐</span>' : ""}</span>` +
          `<span class="rank-tag" style="color:${rank.color};border-color:${rank.color}">${rank.key}</span>` +
          `<span class="profile-xp">⚡ ${totalXp(u)}</span>`);
        row.type = "button";
        row.addEventListener("click", () => {
          if (u.pass) showLoginFor(name);
          else openProfile(name);
        });
        listZone.appendChild(row);
      }
    }

    const avatarZone = $("auth-avatars");
    avatarZone.innerHTML = "";
    AVATARS.forEach((a) => {
      const b = el("button", "avatar-choice" + (a === chosenAvatar ? " selected" : ""), a);
      b.type = "button";
      b.addEventListener("click", () => {
        chosenAvatar = a;
        [...avatarZone.children].forEach((c) => c.classList.toggle("selected", c.textContent === a));
      });
      avatarZone.appendChild(b);
    });

    $("auth-name").value = "";
    $("auth-pass").value = "";
    $("auth-login").classList.add("hidden");
    $("btn-create-account").disabled = true;
  }

  function openProfile(name) {
    db.currentUser = name;
    saveDB();
    renderHome();
    showScreen("home");
  }

  let pendingLogin = null;

  function showLoginFor(name) {
    pendingLogin = name;
    $("auth-login-label").textContent = `Mot de passe de ${name}`;
    $("auth-login-pass").value = "";
    $("auth-login-error").classList.add("hidden");
    $("auth-login").classList.remove("hidden");
    $("auth-login-pass").focus();
  }

  async function tryLogin() {
    const u = db.users[pendingLogin];
    if (!u) return;
    if (await checkPassword(u, $("auth-login-pass").value)) {
      openProfile(pendingLogin);
    } else {
      const err = $("auth-login-error");
      err.classList.remove("hidden");
      err.classList.add("shake");
      $("auth-login-pass").classList.add("shake");
      setTimeout(() => {
        err.classList.remove("shake");
        $("auth-login-pass").classList.remove("shake");
      }, 450);
    }
  }

  $("btn-login").addEventListener("click", tryLogin);
  $("auth-login-pass").addEventListener("keydown", (e) => { if (e.key === "Enter") tryLogin(); });
  $("btn-login-cancel").addEventListener("click", () => {
    pendingLogin = null;
    $("auth-login").classList.add("hidden");
  });

  function updateCreateButton() {
    $("btn-create-account").disabled =
      $("auth-name").value.trim().length < 2 || $("auth-pass").value.length < 6;
  }
  $("auth-name").addEventListener("input", updateCreateButton);
  $("auth-pass").addEventListener("input", updateCreateButton);

  $("btn-create-account").addEventListener("click", async () => {
    const name = $("auth-name").value.trim();
    const pass = $("auth-pass").value;
    if (name.length < 2 || pass.length < 6) return;
    if (db.users[name]) {
      alert("Ce nom de chasseur existe déjà sur cet appareil.");
      return;
    }
    const u = freshUser(name, chosenAvatar);
    const salt = randomSalt();
    u.pass = { salt, hash: await hashPassword(pass, salt) };

    const email = $("auth-email").value.trim();
    if (email) {
      if (pass.length < 6) {
        alert("Pour un compte en ligne, le mot de passe doit faire au moins 6 caractères.");
        return;
      }
      const r = await CLOUD.signup(email, pass, u);
      if (r.ok) {
        u.cloudEmail = email;
      } else {
        alert(r.error + "\nLe compte est créé sur cet appareil seulement — tu pourras l'associer plus tard depuis la fenêtre de statut.");
      }
    }
    db.users[name] = u;
    openProfile(name);
  });

  /* Connexion avec un compte en ligne : récupère le profil du cloud. */
  $("btn-show-cloud").addEventListener("click", () => {
    $("cloud-login").classList.toggle("hidden");
    if (!$("cloud-login").classList.contains("hidden")) $("cloud-email").focus();
  });

  $("btn-cloud-login").addEventListener("click", async () => {
    const email = $("cloud-email").value.trim();
    const pass = $("cloud-pass").value;
    const errZone = $("cloud-error");
    errZone.classList.add("hidden");
    if (!email || !pass) return;
    $("btn-cloud-login").disabled = true;
    try {
      const r = await CLOUD.login(email, pass);
      if (!r.ok) {
        errZone.textContent = r.error;
        errZone.classList.remove("hidden");
        return;
      }
      const cp = r.profile || await CLOUD.fetchProfile();
      if (!cp || !cp.name) {
        errZone.textContent = "Ce compte en ligne ne contient pas encore de progression : crée d'abord ton chasseur puis associe-le depuis la fenêtre de statut.";
        errZone.classList.remove("hidden");
        return;
      }
      const local = db.users[cp.name];
      const merged = local ? mergeProfiles(local, cp) : cp;
      merged.cloudEmail = email;
      db.users[merged.name] = merged;
      openProfile(merged.name);
    } catch (e) {
      errZone.textContent = "Connexion impossible : vérifie ta connexion internet.";
      errZone.classList.remove("hidden");
    } finally {
      $("btn-cloud-login").disabled = false;
    }
  });

  /* ---------- Écran de statut (Solo Leveling) ---------- */

  function statLine(label, value) {
    return `<div class="stat-line"><span>${label}</span><b>${value}</b></div>`;
  }

  function renderStatus() {
    const u = user();
    const prof = profile();
    const rank = rankFor(u.xp);
    const next = nextRank(u.xp);
    const total = u.stats.correct + u.stats.wrong;
    const accuracy = total ? Math.round((u.stats.correct / total) * 100) : 100;
    const doneCount = Object.values(u.done || {}).reduce((n, l) => n + l.length, 0);
    const pct = next
      ? Math.round(((u.xp - rank.min) / (next.min - rank.min)) * 100)
      : 100;

    const board = Object.values(db.users)
      .slice()
      .sort((a, b) => langXp(b) - langXp(a))
      .map((pr, i) => {
        const r = rankFor(langXp(pr));
        return `<div class="board-row${pr.name === prof.name ? " me" : ""}">` +
          `<span>#${i + 1}</span><span>${pr.avatar} ${escapeHtml(pr.name)}</span>` +
          `<span class="rank-tag" style="color:${r.color};border-color:${r.color}">${r.key}</span>` +
          `<b>⚡ ${langXp(pr)}</b></div>`;
      }).join("");

    $("status-window").innerHTML =
      `<div class="system-title">${t("statusTitle", "⚔ FENÊTRE DE STATUT")}</div>` +
      `<div class="status-head">` +
      `  <div class="status-avatar">${prof.avatar}</div>` +
      `  <div><div class="status-name">${escapeHtml(prof.name)} <span class="rank-tag">${APP_CONFIG.chipLabel}</span></div>` +
      `  <div class="status-rank" style="color:${rank.color};text-shadow:0 0 18px ${rank.color}">${t("rankWord", "RANG")} ${rank.key}</div>` +
      `  <div class="status-rankname">${rank.name}</div></div>` +
      `</div>` +
      `<div class="rank-progress">` +
      `  <div class="rank-progress-track"><div class="rank-progress-fill" style="width:${pct}%;background:${rank.color};box-shadow:0 0 12px ${rank.color}"></div></div>` +
      `  <div class="rank-progress-label">${next ? `⚡ ${u.xp} / ${next.min} pts — ${t("nextRankLabel", "prochain rang")} : ${next.key}` : `⚡ ${u.xp} pts — ${t("maxRank", "rang maximal atteint 👑")}`}</div>` +
      `</div>` +
      statLine(t("goodAnswers", "Bonnes réponses"), u.stats.correct) +
      statLine(t("bestCombo", "Meilleur combo"), "⚡ x" + u.stats.bestCombo) +
      statLine(t("precision", "Précision"), accuracy + " %") +
      statLine(t("lessonsDone", "Leçons terminées"), doneCount + " / " + UNITS.length * LESSONS_PER_UNIT) +
      statLine(t("convosOk", "Conversations réussies"), "💬 " + (u.stats.convos || 0)) +
      statLine(t("dayStreak", "Série de jours"), "🔥 " + u.streak) +
      `<div class="system-label" style="margin-top:18px">${t("sync", "Synchronisation")}</div>` +
      (prof.cloudEmail
        ? `<div class="stat-line"><span>${t("cloudAcct", "☁️ Compte en ligne")}</span><b>${escapeHtml(prof.cloudEmail)}</b></div>`
        : `<div class="stat-line"><span>${t("cloudAcct", "☁️ Compte en ligne")}</span><b>${t("notLinked", "non associé")}</b></div>`) +
      `<div class="system-label" style="margin-top:18px">${t("board", "Classement de cet appareil")}</div>` +
      `<div class="board">${board}</div>` +
      `<div class="status-actions">` +
      `  <button id="btn-export" class="btn btn-system btn-small">${t("copyCode", "Copier mon code de sauvegarde")}</button>` +
      `  <button id="btn-import" class="btn btn-system btn-small">${t("importCode", "Importer un code")}</button>` +
      `  <button id="btn-back-home" class="btn btn-system btn-small">${t("back", "← Retour")}</button>` +
      `  <button id="btn-password" class="btn btn-ghost-dark btn-small">🔐 ${prof.pass ? t("changePass", "Changer le mot de passe") : t("setPass", "Définir le mot de passe")}</button>` +
      (prof.cloudEmail ? "" : `  <button id="btn-cloud-link" class="btn btn-system btn-small">${t("linkCloud", "☁️ Associer à un compte en ligne")}</button>`) +
      `  <button id="btn-logout" class="btn btn-ghost-dark btn-small">${t("logout", "Se déconnecter")}</button>` +
      `  <button id="btn-delete" class="btn btn-ghost-dark btn-small">${t("deleteAcct", "Supprimer ce compte")}</button>` +
      `</div>`;

    $("btn-back-home").addEventListener("click", () => { renderHome(); showScreen("home"); });
    $("btn-password").addEventListener("click", async () => {
      if (prof.pass) {
        const current = prompt("Mot de passe actuel :");
        if (current === null) return;
        if (!(await checkPassword(prof, current))) { alert("Mot de passe incorrect."); return; }
      }
      const next = prompt("Nouveau mot de passe (6 caractères minimum) :");
      if (next === null) return;
      if (next.length < 6) { alert("Trop court : 6 caractères minimum."); return; }
      const salt = randomSalt();
      prof.pass = { salt, hash: await hashPassword(next, salt) };
      saveDB();
      alert("Mot de passe enregistré ! Il sera demandé à la prochaine connexion.");
      renderStatus();
    });
    const linkBtn = $("btn-cloud-link");
    if (linkBtn) linkBtn.addEventListener("click", async () => {
      const email = prompt("Ton e-mail (il servira à te connecter partout) :");
      if (!email || !email.trim()) return;
      const pass = prompt("Mot de passe du compte en ligne (6 caractères minimum) :");
      if (!pass) return;
      if (pass.length < 6) { alert("Trop court : 6 caractères minimum."); return; }
      prof.updatedAt = Date.now();
      let r = await CLOUD.signup(email.trim(), pass, prof);
      if (!r.ok && /déjà/.test(r.error)) {
        // Compte existant : on se connecte puis on fusionne
        const l = await CLOUD.login(email.trim(), pass);
        if (!l.ok) { alert(l.error); return; }
        const cp = l.profile || await CLOUD.fetchProfile();
        if (cp && cp.langs) {
          const merged = mergeProfiles(prof, cp);
          merged.name = prof.name;
          Object.assign(prof, merged);
        }
        r = { ok: await CLOUD.pushProfile(prof) };
      }
      if (!r.ok) { alert(r.error || "Association impossible pour le moment."); return; }
      prof.cloudEmail = email.trim();
      saveDB();
      alert("Compte associé ! Ta progression se synchronise maintenant en ligne.");
      renderStatus();
    });
    $("btn-logout").addEventListener("click", () => {
      if (typeof CLOUD !== "undefined") CLOUD.logout();
      db.currentUser = null;
      saveDB();
      renderAuth();
      showScreen("auth");
    });
    $("btn-delete").addEventListener("click", () => {
      if (!confirm(`Supprimer définitivement le compte de ${prof.name} sur cet appareil (toutes les langues) ?`)) return;
      delete db.users[prof.name];
      db.currentUser = null;
      saveDB();
      renderAuth();
      showScreen("auth");
    });
    $("btn-export").addEventListener("click", async () => {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(prof))));
      try {
        await navigator.clipboard.writeText(code);
        alert("Code de sauvegarde copié ! Colle-le dans « Importer un code » sur ton autre appareil.");
      } catch (e) {
        prompt("Copie ce code de sauvegarde :", code);
      }
    });
    $("btn-import").addEventListener("click", () => {
      const code = prompt("Colle ton code de sauvegarde :");
      if (!code) return;
      try {
        const data = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
        if (!data || !data.name) throw new Error("invalide");
        let merged;
        if (data.langs) {
          merged = { ...freshUser(data.name, data.avatar || AVATARS[0]), ...data };
        } else if (typeof data.xp === "number") {
          // Ancien format (une seule langue) : importé comme progression wolof.
          merged = freshUser(data.name, data.avatar || AVATARS[0]);
          merged.langs.wolof = {
            xp: data.xp, streak: data.streak || 0, lastDay: data.lastDay || null,
            done: data.done || {}, exams: data.exams || {}, convos: data.convos || {},
            stats: data.stats || freshProgress().stats
          };
        } else {
          throw new Error("invalide");
        }
        db.users[merged.name] = merged;
        db.currentUser = merged.name;
        saveDB();
        alert(`Progression de ${merged.name} importée !`);
        renderStatus();
      } catch (e) {
        alert("Ce code de sauvegarde n'est pas valide.");
      }
    });
  }

  /* ---------- Accueil ---------- */

  function renderHome() {
    const u = user();
    const prof = profile();
    const rank = rankFor(u.xp);
    $("chip-avatar").textContent = prof.avatar;
    $("chip-name").textContent = prof.name;
    const tag = $("chip-rank");
    tag.textContent = rank.key;
    tag.style.color = rank.color;
    tag.style.borderColor = rank.color;
    $("stat-streak").querySelector("b").textContent = u.streak;
    $("stat-xp").querySelector("b").textContent = u.xp;

    const path = $("path");
    path.innerHTML = "";
    // Une unité ne se débloque que si l'EXAMEN de l'unité précédente est réussi.
    let unitUnlocked = true;

    UNITS.forEach((unit) => {
      const unitNode = el("section", "unit");
      const header = el("div", "unit-header");
      header.style.background = unit.color;
      header.innerHTML =
        `<span class="unit-emoji">${unit.emoji}</span>` +
        `<div>${unit.title}<small>${unit.subtitle}</small></div>`;
      unitNode.appendChild(header);

      const lessons = el("div", "lessons");
      let allDone = true;
      let prevLessonDone = true;
      for (let i = 0; i < LESSONS_PER_UNIT; i++) {
        const done = isLessonDone(unit.id, i);
        if (!done) allDone = false;
        const unlocked = done || (unitUnlocked && prevLessonDone);
        const bubble = el("button", "lesson-bubble" + (done ? " done" : "") + (unlocked ? "" : " locked"));
        bubble.type = "button";
        bubble.innerHTML =
          (done ? "👑" : unlocked ? unit.emoji : "🔒") +
          `<span class="lesson-label">${t("lesson", "Leçon")} ${i + 1}</span>`;
        if (unlocked) {
          bubble.addEventListener("click", () => startLesson(unit, i));
        } else {
          bubble.disabled = true;
        }
        lessons.appendChild(bubble);
        prevLessonDone = done;
      }

      // Bulle d'examen : obligatoire pour débloquer l'unité suivante.
      const passed = Boolean(u.exams[unit.id]);
      const examOpen = passed || (unitUnlocked && allDone);
      const examBubble = el("button",
        "lesson-bubble exam" + (passed ? " done" : "") + (examOpen ? "" : " locked"));
      examBubble.type = "button";
      examBubble.innerHTML =
        (passed ? "🏆" : examOpen ? "🎓" : "🔒") +
        `<span class="lesson-label">${t("exam", "Examen")}</span>`;
      if (examOpen) {
        examBubble.addEventListener("click", () => startExam(unit));
      } else {
        examBubble.disabled = true;
      }
      lessons.appendChild(examBubble);

      unitNode.appendChild(lessons);
      path.appendChild(unitNode);
      unitUnlocked = passed;
    });
  }

  /* Unités dont toutes les leçons sont terminées : leurs mots sont
   * considérés comme appris (réserve du générateur de conversations). */
  function learnedUnits() {
    return UNITS.filter((unit) => {
      for (let i = 0; i < LESSONS_PER_UNIT; i++) {
        if (!isLessonDone(unit.id, i)) return false;
      }
      return true;
    });
  }

  /* Unités accessibles (pour les modes chaîne et conversation). */
  function unlockedUnits() {
    const u = user();
    const out = [];
    let open = true;
    for (const unit of UNITS) {
      if (open) out.push(unit);
      open = Boolean(u.exams[unit.id]);
    }
    return out;
  }

  /* ---------- Déroulement d'une leçon ---------- */

  let session = null;
  // Décrit l'exercice affiché : { check() -> {ok, correct, note}, reveal() }
  let current = null;

  function baseSession(mode, unit) {
    return {
      mode,
      unit,
      idx: 0,
      correct: 0,
      answered: 0,
      combo: 0,
      maxCombo: 0,
      points: 0,
      perfect: true,
      retried: new Set()
    };
  }

  function startLesson(unit, lessonIdx) {
    session = { ...baseSession("lesson", unit), lessonIdx, hearts: 5, queue: buildExercises(unit, lessonIdx) };
    showScreen("lesson");
    nextExercise();
  }

  function startExam(unit) {
    session = { ...baseSession("exam", unit), hearts: EXAM_HEARTS, queue: buildExamExercises(unit) };
    showScreen("lesson");
    nextExercise();
  }

  function startDrill(unit) {
    session = {
      ...baseSession("drill", unit),
      hearts: 0,
      queue: [],
      mastery: new Map(unit.items.map((i) => [i.wo, 0])),
      lastWo: null,
      drillCount: 0
    };
    showScreen("lesson");
    nextExercise();
  }

  function updateLessonBar() {
    let pct;
    if (session.mode === "drill") {
      const total = session.unit.items.length * MASTERY_TARGET;
      const got = [...session.mastery.values()].reduce((a, m) => a + Math.min(m, MASTERY_TARGET), 0);
      pct = Math.round((got / total) * 100);
    } else {
      pct = Math.round((session.idx / session.queue.length) * 100);
    }
    $("lesson-progress").style.width = pct + "%";
    $("hearts").classList.toggle("hidden", session.mode === "drill");
    $("hearts-count").textContent = session.hearts;
    const tag = $("combo-tag");
    tag.classList.toggle("hidden", session.combo < 2);
    $("combo-count").textContent = session.combo;
  }

  function renderExercise(ex) {
    session.currentEx = ex;
    const zone = $("exercise");
    zone.innerHTML = "";
    RENDERERS[ex.type](zone, ex);
  }

  /* Mode chaîne : choisit le mot le moins maîtrisé (jamais deux fois de
   * suite si possible) et varie le type d'exercice à chaque passage. */
  const DRILL_TYPES = ["choice", "spelling", "choiceFr", "listen", "gap", "type"];

  function nextDrillExercise() {
    const remaining = session.unit.items.filter((i) => session.mastery.get(i.wo) < MASTERY_TARGET);
    if (!remaining.length) { finishLesson(); return; }
    updateLessonBar();
    resetFeedback();
    let pool = remaining.filter((i) => i.wo !== session.lastWo);
    if (!pool.length) pool = remaining;
    const minM = Math.min(...pool.map((i) => session.mastery.get(i.wo)));
    const cands = pool.filter((i) => session.mastery.get(i.wo) === minM);
    const item = cands[Math.floor(Math.random() * cands.length)];
    session.lastWo = item.wo;
    let types = DRILL_TYPES.filter((x) => x !== session.lastType);
    const type = types[Math.floor(Math.random() * types.length)];
    session.lastType = type;
    renderExercise(makeVaried(item, session.unit.items, type));
  }

  function nextExercise() {
    if (session.mode === "drill") { nextDrillExercise(); return; }
    if (session.idx >= session.queue.length) { finishLesson(); return; }
    updateLessonBar();
    resetFeedback();
    renderExercise(session.queue[session.idx]);
  }

  function resetFeedback() {
    const bar = $("feedback-bar");
    bar.classList.remove("good", "bad");
    $("feedback-msg").innerHTML = "";
    $("btn-check").classList.remove("hidden");
    $("btn-check").disabled = true;
    // Pas de « Passer » à l'examen : chaque question compte.
    $("btn-skip").classList.toggle("hidden", Boolean(session && session.mode === "exam"));
    $("btn-continue").classList.add("hidden");
  }

  function enableCheck() {
    $("btn-check").disabled = false;
  }

  function showFeedback(ok, correctText, note) {
    const bar = $("feedback-bar");
    bar.classList.add(ok ? "good" : "bad");
    const msg = ok
      ? shuffle(APP_CONFIG.praise)[0]
      : t("notQuite", "Pas tout à fait…");
    $("feedback-msg").innerHTML =
      `${msg}` +
      (correctText ? `<small>${t("goodAnswer", "Bonne réponse")} : <b>${correctText}</b></small>` : "") +
      (note ? `<small>${note}</small>` : "");
    $("btn-check").classList.add("hidden");
    $("btn-skip").classList.add("hidden");
    $("btn-continue").classList.remove("hidden");
    $("btn-continue").focus();
  }

  function submitAnswer() {
    if (!current) return;
    const { ok, correct, note } = current.check();
    current.reveal && current.reveal(ok);
    session.answered++;
    const u = user();
    if (ok) {
      session.correct++;
      session.combo++;
      session.maxCombo = Math.max(session.maxCombo, session.combo);
      u.stats.correct++;
      u.stats.bestCombo = Math.max(u.stats.bestCombo, session.combo);
      const bonus = COMBO_BONUS(session.combo);
      const gained = XP_PER_CORRECT + bonus;
      session.points += gained;
      let masteryNote = "";
      if (session.mode === "drill" && session.currentEx.item) {
        const wo = session.currentEx.item.wo;
        const m = session.mastery.get(wo) + 1;
        session.mastery.set(wo, m);
        masteryNote = m >= MASTERY_TARGET
          ? t("mastered", "🔗 « {w} » est maîtrisé !", { w: wo })
          : t("masteryProgress", "🔗 Maîtrise de « {w} » : {m}/{t}", { w: wo, m, t: MASTERY_TARGET });
      }
      updateLessonBar();
      const comboNote = bonus
        ? t("comboPts", "⚡ +{p} pts — COMBO x{c} !", { p: gained, c: session.combo })
        : t("plusPts", "⚡ +{p} pts", { p: gained });
      showFeedback(true, note ? correct : "", [comboNote, masteryNote, note].filter(Boolean).join(" · "));
    } else {
      session.combo = 0;
      session.perfect = false;
      u.stats.wrong++;
      if (session.mode === "drill") {
        // La chaîne se brise : le compteur du mot repart à zéro.
        if (session.currentEx.item) session.mastery.set(session.currentEx.item.wo, 0);
        updateLessonBar();
        showFeedback(false, correct, t("chainBreak", "💥 La chaîne se brise : ce mot repart à zéro !"));
        saveDB();
        return;
      }
      session.hearts--;
      updateLessonBar();
      showFeedback(false, correct, note);
      if (session.mode === "lesson") {
        // On reposera une fois l'exercice raté en fin de leçon.
        const exKey = session.idx;
        if (!session.retried.has(exKey)) {
          session.retried.add(exKey);
          session.queue.push({ ...session.queue[session.idx] });
        }
      }
      if (session.hearts <= 0) {
        saveDB();
        const isExam = session.mode === "exam";
        $("feedback-msg").innerHTML = isExam
          ? `${t("examFailed", "❌ Examen échoué…")}<small>${t("goodAnswer", "Bonne réponse")} : <b>${correct}</b></small><small>${t("reviseRetry", "Révise l'unité puis retente ta chance !")}</small>`
          : $("feedback-msg").innerHTML;
        $("btn-continue").textContent = isExam ? t("retryExam", "Réessayer l'examen") : t("retryLesson", "Réessayer la leçon");
        $("btn-continue").onclick = () => {
          $("btn-continue").textContent = t("continue", "Continuer");
          $("btn-continue").onclick = advance;
          if (isExam) startExam(session.unit);
          else startLesson(session.unit, session.lessonIdx);
        };
        return;
      }
    }
    saveDB();
  }

  function skipExercise() {
    if (!current) return;
    const { correct } = current.check();
    current.reveal && current.reveal(false);
    session.combo = 0;
    session.perfect = false;
    updateLessonBar();
    showFeedback(false, correct, t("skipped", "Exercice passé — pas de cœur perdu."));
  }

  function advance() {
    session.idx++;
    current = null;
    nextExercise();
  }

  /* ---------- Fin de leçon ---------- */

  function finishLesson() {
    const u = user();
    const rankBefore = rankFor(u.xp);
    const accuracy = session.answered ? Math.round((session.correct / session.answered) * 100) : 100;
    let earned = session.points;
    let emoji, title, sub;

    if (session.mode === "exam") {
      const firstPass = !u.exams[session.unit.id];
      u.exams[session.unit.id] = true;
      if (firstPass) earned += EXAM_BONUS;
      emoji = "🏆";
      title = t("examPassed", "Examen réussi !");
      sub = `${session.unit.emoji} ${session.unit.title}` +
        (firstPass ? ` · <b class="perfect">${t("examUnlock", "+{n} pts — unité suivante débloquée !", { n: EXAM_BONUS })}</b>` : " · " + t("examAlready", "déjà validé"));
    } else if (session.mode === "drill") {
      earned += LESSON_BONUS;
      emoji = "🔗";
      title = t("chainDone", "Chaîne complète !");
      sub = `${session.unit.emoji} ${session.unit.title} — ${t("chainWords", "les {n} mots sont rentrés !", { n: session.unit.items.length })}` +
        (session.perfect ? ` · <b class="perfect">${t("noChainBreak", "SANS CASSER LA CHAÎNE")}</b>` : "");
    } else {
      earned += LESSON_BONUS;
      if (session.perfect) earned += PERFECT_BONUS;
      markLessonDone(session.unit.id, session.lessonIdx);
      u.stats.lessons++;
      emoji = "🎉";
      title = t("lessonDone", "Leçon terminée !");
      sub = `${session.unit.emoji} ${session.unit.title} — ${t("lesson", "Leçon")} ${session.lessonIdx + 1}` +
        (session.perfect ? ` · <b class="perfect">${t("noMistakes", "SANS FAUTE")} +${PERFECT_BONUS}</b>` : "");
    }

    u.xp += earned;
    updateStreak();
    saveDB();
    const rankAfter = rankFor(u.xp);

    const card = $("results-card");
    card.innerHTML =
      `<div class="big-emoji">${emoji}</div>` +
      `<h1>${title}</h1>` +
      `<p>${sub}</p>` +
      `<div class="results-badges">` +
      `  <div class="badge xp"><div class="badge-title">${t("ptsEarned", "Points gagnés")}</div>⚡ ${earned}</div>` +
      `  <div class="badge combo"><div class="badge-title">${t("bestCombo", "Meilleur combo")}</div>🔗 x${session.maxCombo}</div>` +
      `  <div class="badge acc"><div class="badge-title">${t("precision", "Précision")}</div>🎯 ${accuracy}%</div>` +
      `  <div class="badge"><div class="badge-title">${t("streakB", "Série")}</div>🔥 ${u.streak} ${t("daysShort", "j")}</div>` +
      `</div>` +
      `<button id="btn-results-home" class="btn btn-primary">${t("continue", "Continuer")}</button>`;
    card.querySelector("#btn-results-home").addEventListener("click", () => {
      renderHome();
      showScreen("home");
      if (rankAfter.key !== rankBefore.key) showRankUp(rankAfter);
    });
    showScreen("results");
  }

  /* ---------- Rendus des exercices ---------- */

  function renderChoices(zone, options, labelFor) {
    let selected = -1;
    const list = el("div", "choices");
    options.forEach((opt, i) => {
      const btn = el("button", "choice",
        `<span class="choice-num">${i + 1}</span>${labelFor(opt)}`);
      btn.type = "button";
      btn.addEventListener("click", () => {
        if ($("btn-check").classList.contains("hidden")) return; // déjà validé
        selected = i;
        [...list.children].forEach((c, j) => c.classList.toggle("selected", j === i));
        enableCheck();
      });
      list.appendChild(btn);
    });
    zone.appendChild(list);
    return {
      getSelected: () => selected,
      reveal(answerIdx) {
        [...list.children].forEach((c, j) => {
          c.classList.remove("selected");
          if (j === answerIdx) c.classList.add("correct");
          else if (j === selected) c.classList.add("wrong");
        });
      }
    };
  }

  const RENDERERS = {

    /* Carte de découverte : le mot, sa prononciation traditionnelle et
     * les règles de lecture des lettres wolof qu'il contient. */
    intro(zone, ex) {
      const { item } = ex;
      zone.appendChild(el("h2", null, t("newWord", "✨ Nouveau mot")));
      const card = el("div", "intro-card");
      const prompt = el("div", "prompt-card");
      prompt.appendChild(el("div", "speech-bubble intro-word", item.wo));
      if (hasAudio(item)) prompt.appendChild(audioButton(item));
      card.appendChild(prompt);
      card.appendChild(phoneticEl(item.phon));
      card.appendChild(el("div", "intro-translation", `= ${item.fr}`));
      const notes = LETTER_NOTES.filter(([re]) => re.test(item.wo.toLowerCase())).slice(0, 3);
      if (notes.length) {
        card.appendChild(el("ul", "letter-notes",
          notes.map(([, n]) => `<li>${n}</li>`).join("")));
      }
      zone.appendChild(card);
      if (hasAudio(item)) speak(item);

      // Pas de question : on découvre, puis on continue (sans points).
      current = null;
      $("btn-check").classList.add("hidden");
      $("btn-skip").classList.add("hidden");
      $("btn-continue").classList.remove("hidden");
    },

    /* Associer les paires wolof <-> français. */
    pairs(zone, ex) {
      zone.appendChild(el("h2", null, t("pairsH", "Associe les paires")));
      const grid = el("div", "pairs-grid");
      const left = shuffle(ex.items);
      const right = shuffle(ex.items);
      let selL = null, selR = null, matched = 0;

      function makeChip(item, side, label) {
        const chip = el("button", "pair-chip", label);
        chip.type = "button";
        chip.dataset.wo = item.wo;
        chip.addEventListener("click", () => {
          if (chip.classList.contains("matched")) return;
          const prev = side === "L" ? selL : selR;
          if (prev) prev.classList.remove("selected");
          if (side === "L") { selL = chip; speak(item); } else { selR = chip; }
          chip.classList.add("selected");
          if (selL && selR) {
            const okPair = selL.dataset.wo === selR.dataset.wo;
            const a = selL, b = selR;
            selL = selR = null;
            if (okPair) {
              [a, b].forEach((c) => { c.classList.remove("selected"); c.classList.add("matched"); });
              matched++;
              if (matched === ex.items.length) submitAnswer();
            } else {
              [a, b].forEach((c) => { c.classList.remove("selected"); c.classList.add("shake"); });
              setTimeout(() => [a, b].forEach((c) => c.classList.remove("shake")), 450);
            }
          }
        });
        return chip;
      }

      for (let i = 0; i < ex.items.length; i++) {
        grid.appendChild(makeChip(left[i], "L", left[i].wo));
        grid.appendChild(makeChip(right[i], "R", right[i].fr));
      }
      zone.appendChild(grid);

      // La validation se déclenche toute seule quand tout est associé.
      current = { check: () => ({ ok: true, correct: "" }) };
      $("btn-check").classList.add("hidden");
      $("btn-skip").classList.add("hidden");
    },

    /* Vrai ou faux sur une traduction proposée. */
    truefalse(zone, ex) {
      const { item, claim, isTrue } = ex;
      zone.appendChild(el("h2", null, t("trueFalseH", "Vrai ou faux ?")));
      const prompt = el("div", "prompt-card");
      prompt.appendChild(el("div", "speech-bubble", `« ${item.wo} » ${t("means", "veut dire")} « ${claim} »`));
      if (hasAudio(item)) prompt.appendChild(audioButton(item));
      zone.appendChild(prompt);
      zone.appendChild(phoneticEl(item.phon));

      const ui = renderChoices(zone, [t("true", "Vrai ✅"), t("false", "Faux ❌")], (s) => s);
      const answerIdx = isTrue ? 0 : 1;
      current = {
        check: () => ({
          ok: ui.getSelected() === answerIdx,
          correct: isTrue ? t("trueWord", "Vrai") : t("falseWord", "Faux"),
          note: `« ${item.wo} » ${t("means", "veut dire")} « ${item.fr} »`
        }),
        reveal: () => ui.reveal(answerIdx)
      };
    },

    /* Compléter la phrase : retrouver le mot manquant. */
    gap(zone, ex) {
      const { item, pool } = ex;
      const words = item.wo.replace(/[?!]/g, "").trim().split(/\s+/);
      // On ne masque que de vrais mots (pas les « ... » des phrases à compléter).
      const maskable = words.map((w, i) => i).filter((i) => normalize(words[i]).length >= 2);
      const idx = maskable[Math.floor(Math.random() * maskable.length)];
      const missing = words[idx];
      const display = words.map((w, i) => (i === idx ? "＿＿＿" : w)).join(" ");

      zone.appendChild(el("h2", null, t("fillGapH", "Complète la phrase")));
      const prompt = el("div", "prompt-card");
      prompt.appendChild(el("div", "speech-bubble", display));
      if (hasAudio(item)) prompt.appendChild(audioButton(item));
      zone.appendChild(prompt);
      zone.appendChild(el("p", "hint", `${t("translation", "Traduction")} : ${item.fr}`));

      const seen = new Set([normalize(missing)]);
      const others = [];
      const candidates = shuffle([
        ...pool.flatMap((it) => it.wo.replace(/[?!]/g, "").trim().split(/\s+/)),
        ...DISTRACTOR_WORDS
      ]);
      for (const w of candidates) {
        const k = normalize(w);
        if (seen.has(k)) continue;
        seen.add(k);
        others.push(w);
        if (others.length === 3) break;
      }
      const options = shuffle([missing, ...others]);
      const answerIdx = options.indexOf(missing);
      const ui = renderChoices(zone, options, (s) => s);

      current = {
        check: () => ({ ok: ui.getSelected() === answerIdx, correct: item.wo }),
        reveal: () => ui.reveal(answerIdx)
      };
    },

    /* Traduction en QCM, dans les deux sens. */
    choice(zone, ex) {
      const { item, pool, direction } = ex;
      const wo2fr = direction === "wo2fr";
      zone.appendChild(el("h2", null, wo2fr ? t("whatMeans", "Que veut dire cette phrase ?") : t("howSay", "Comment dit-on en {lang}… ?", { lang: APP_CONFIG.langName })));

      const prompt = el("div", "prompt-card");
      prompt.appendChild(el("div", "speech-bubble", wo2fr ? item.wo : item.fr));
      if (wo2fr && hasAudio(item)) prompt.appendChild(audioButton(item));
      zone.appendChild(prompt);
      if (wo2fr) zone.appendChild(phoneticEl(item.phon));

      const others = pickOthers(pool, item, 3, (it) => wo2fr ? it.fr : it.wo);
      const options = shuffle([item, ...others]);
      const answerIdx = options.indexOf(item);
      const ui = renderChoices(zone, options, (it) => wo2fr ? it.fr : it.wo);

      current = {
        check: () => ({
          ok: ui.getSelected() === answerIdx,
          correct: wo2fr ? item.fr : item.wo
        }),
        reveal: () => ui.reveal(answerIdx)
      };
    },

    /* Choisir la bonne orthographe parmi des variantes proches. */
    spelling(zone, ex) {
      const { item } = ex;
      zone.appendChild(el("h2", null, t("chooseSpelling", "Choisis la bonne orthographe")));
      const prompt = el("div", "prompt-card");
      prompt.appendChild(el("div", "speech-bubble", `« ${item.fr} »`));
      if (hasAudio(item)) prompt.appendChild(audioButton(item));
      zone.appendChild(prompt);
      zone.appendChild(phoneticEl(item.phon));

      const wrong = misspellings(item.wo, 3);
      const options = shuffle([item.wo, ...wrong]);
      const answerIdx = options.indexOf(item.wo);
      const ui = renderChoices(zone, options, (s) => s);

      current = {
        check: () => ({ ok: ui.getSelected() === answerIdx, correct: item.wo }),
        reveal: () => ui.reveal(answerIdx)
      };
    },

    /* Écouter puis reconnaître la phrase. */
    listen(zone, ex) {
      const { item, pool } = ex;
      if (hasAudio(item)) {
        zone.appendChild(el("h2", null, t("listenH", "Écoute et choisis ce que tu entends")));
        zone.appendChild(audioButton(item, true));
        speak(item);
      } else {
        // Sans synthèse vocale, on s'appuie sur le guide de prononciation écrit.
        zone.appendChild(el("h2", null, t("listenFallbackH", "Quelle phrase correspond à cette prononciation ?")));
        zone.appendChild(el("div", "speech-bubble", `🗣 ${item.phon}`));
      }

      const others = pickOthers(pool, item, 3, (it) => it.wo);
      const options = shuffle([item, ...others]);
      const answerIdx = options.indexOf(item);
      const ui = renderChoices(zone, options, (it) => it.wo);

      current = {
        check: () => ({
          ok: ui.getSelected() === answerIdx,
          correct: item.wo,
          note: `${t("translation", "Traduction")} : ${item.fr}`
        }),
        reveal: () => ui.reveal(answerIdx)
      };
    },

    /* Construire la phrase wolof avec une banque de mots. */
    build(zone, ex) {
      const { item } = ex;
      zone.appendChild(el("h2", null, t("writeSentence", "Écris cette phrase en {lang}", { lang: APP_CONFIG.langName })));
      // Pas de prononciation ici : elle révélerait la réponse.
      const prompt = el("div", "prompt-card");
      prompt.appendChild(el("div", "speech-bubble", item.fr));
      zone.appendChild(prompt);

      const answerWords = item.wo.replace(/[?!]/g, "").trim().split(/\s+/);
      const extra = shuffle(DISTRACTOR_WORDS)
        .filter((w) => !answerWords.map(normalize).includes(normalize(w)))
        .slice(0, Math.min(3, Math.max(2, 6 - answerWords.length)));
      const bank = shuffle([...answerWords, ...extra]);

      const answerZone = el("div", "build-answer");
      zone.appendChild(answerZone);
      const bankZone = el("div", "word-bank");
      zone.appendChild(bankZone);

      const chosen = []; // { word, chip }
      function sync() {
        answerZone.innerHTML = "";
        chosen.forEach((entry, i) => {
          const chip = el("button", "word-chip", entry.word);
          chip.type = "button";
          chip.addEventListener("click", () => {
            if ($("btn-check").classList.contains("hidden")) return;
            chosen.splice(i, 1);
            entry.chip.classList.remove("used");
            sync();
          });
          answerZone.appendChild(chip);
        });
        $("btn-check").disabled = chosen.length === 0;
      }

      bank.forEach((word) => {
        const chip = el("button", "word-chip", word);
        chip.type = "button";
        chip.addEventListener("click", () => {
          if (chip.classList.contains("used")) return;
          if ($("btn-check").classList.contains("hidden")) return;
          chip.classList.add("used");
          chosen.push({ word, chip });
          sync();
        });
        bankZone.appendChild(chip);
      });

      current = {
        check: () => ({
          ok: normalize(chosen.map((c) => c.word).join(" ")) === normalize(item.wo),
          correct: item.wo
        })
      };
    },

    /* Écrire la traduction au clavier, avec aide pour les lettres wolof. */
    type(zone, ex) {
      const { item } = ex;
      zone.appendChild(el("h2", null, t("writeWord", "Écris en {lang}", { lang: APP_CONFIG.langName })));
      // Pas de prononciation ici : elle révélerait la réponse.
      const prompt = el("div", "prompt-card");
      prompt.appendChild(el("div", "speech-bubble", item.fr));
      zone.appendChild(prompt);

      const input = el("textarea", "type-input");
      input.rows = 2;
      input.placeholder = t("typePh", "Écris ta réponse en {lang}…", { lang: APP_CONFIG.langName });
      input.addEventListener("input", () => {
        $("btn-check").disabled = input.value.trim() === "";
      });
      zone.appendChild(input);

      const chars = el("div", "special-chars");
      APP_CONFIG.specialChars.forEach((ch) => {
        const b = el("button", "special-char", ch);
        b.type = "button";
        b.addEventListener("click", () => {
          const { selectionStart: s, selectionEnd: e } = input;
          input.setRangeText(ch, s, e, "end");
          input.focus();
          input.dispatchEvent(new Event("input"));
        });
        chars.appendChild(b);
      });
      zone.appendChild(chars);
      zone.appendChild(el("p", "hint", t("typeHint", "Astuce : utilise les boutons ci-dessus pour les lettres spéciales du {lang}.", { lang: APP_CONFIG.langName })));
      input.focus();

      current = {
        check() {
          const given = input.value;
          const accepted = [item.wo, ...(item.alt || [])];
          if (accepted.some((a) => normalize(a) === normalize(given))) {
            return { ok: true, correct: item.wo };
          }
          if (accepted.some((a) => stripAccents(a) === stripAccents(given))) {
            return { ok: true, correct: item.wo, note: `${t("almostAccents", "Presque parfait ! Attention aux accents :")} <b>${item.wo}</b>` };
          }
          return { ok: false, correct: item.wo };
        }
      };
    }
  };

  /* ---------- Mode apprentissage en chaîne : choix de l'unité ---------- */

  function renderDrillPicker() {
    const zone = $("drill-units");
    zone.innerHTML = "";
    for (const unit of unlockedUnits()) {
      const row = el("button", "picker-row");
      row.type = "button";
      row.innerHTML =
        `<span class="mode-emoji">${unit.emoji}</span>` +
        `<span class="mode-info"><b>${unit.title}</b>` +
        `<small>${t("drillRow", "{n} mots × {t} réussites chacun", { n: unit.items.length, t: MASTERY_TARGET })}</small></span>`;
      row.addEventListener("click", () => startDrill(unit));
      zone.appendChild(row);
    }
    showScreen("drillPicker");
  }

  /* ---------- Mode conversation ---------- */

  let convo = null;

  /* Génère une conversation aléatoire à partir des briques dont l'unité
   * est déjà apprise (toutes les leçons terminées). */
  function generateConvo(hard) {
    const learned = new Set(learnedUnits().map((x) => x.id));
    const blocks = CONVO_BLOCKS.filter((b) => learned.has(b.req));
    const greets = blocks.filter((b) => b.tag === "greet");
    const byes = blocks.filter((b) => b.tag === "bye");
    const middles = shuffle(blocks.filter((b) => !b.tag));

    const picked = [];
    if (greets.length) picked.push(greets[Math.floor(Math.random() * greets.length)]);
    const targetTurns = 3 + Math.floor(Math.random() * 2); // 3-4 tours au milieu
    let count = 0;
    for (const b of middles) {
      if (count >= targetTurns) break;
      picked.push(b);
      count += b.turns.length;
    }
    if (byes.length) picked.push(byes[Math.floor(Math.random() * byes.length)]);

    // Réponses possibles de toute la réserve, pour fabriquer les pièges.
    const allReplies = CONVO_BLOCKS.flatMap((b) => b.turns.flatMap((t) => t.replies.map((r) => r.wo)));

    const name = NPC_NAMES[Math.floor(Math.random() * NPC_NAMES.length)];
    const turns = [];
    for (const b of picked) {
      for (const bt of b.turns) {
        const reply = bt.replies[Math.floor(Math.random() * bt.replies.length)];
        const mode = hard ? "type" : (Math.random() < 0.5 ? "choice" : "build");
        let decoys = null;
        if (mode === "choice") {
          decoys = shuffle([...new Set(allReplies.filter((w) => normalize(w) !== normalize(reply.wo)))]).slice(0, 2);
        }
        turns.push({ npc: bt.npc, reply, task: reply.task, mode, decoys });
      }
    }
    return {
      emoji: hard ? "🔥" : "🎲",
      title: hard ? "Conversation difficile" : "Conversation",
      npcName: name,
      intro: CONVO_INTROS[Math.floor(Math.random() * CONVO_INTROS.length)].replace("{name}", name),
      turns,
      hard
    };
  }

  function renderConvoPicker() {
    const u = user();
    const zone = $("convo-list");
    zone.innerHTML = "";
    const unlocked = Boolean(u.exams[UNITS[0].id]);
    const learned = learnedUnits().length;
    const poolSize = CONVO_BLOCKS.filter((b) => learnedUnits().some((x) => x.id === b.req)).length;

    const cards = [
      { hard: false, emoji: "🎲", title: t("convoRandom", "Conversation aléatoire"),
        sub: t("convoRandomSub", "Un dialogue tiré au sort avec tes mots appris — jamais deux fois le même. {p} scènes disponibles ({l} unité(s) apprise(s)).", { p: poolSize, l: learned }) },
      { hard: true, emoji: "🔥", title: t("convoHard", "Mode difficile"),
        sub: t("convoHardSub", "Le même dialogue aléatoire, mais toutes tes réponses s'écrivent au clavier, sans propositions.") }
    ];
    for (const c of cards) {
      const row = el("button", "picker-row" + (unlocked ? "" : " locked"));
      row.type = "button";
      row.innerHTML =
        `<span class="mode-emoji">${unlocked ? c.emoji : "🔒"}</span>` +
        `<span class="mode-info"><b>${c.title}</b>` +
        `<small>${unlocked ? c.sub : t("convoLocked", "Réussis l'examen « {u} » pour débloquer les conversations", { u: UNITS[0].title })}</small></span>`;
      if (unlocked) row.addEventListener("click", () => startConvo(generateConvo(c.hard)));
      else row.disabled = true;
      zone.appendChild(row);
    }
    showScreen("convoPicker");
  }

  function chatScrollDown() {
    const log = $("chat-log");
    log.scrollTop = log.scrollHeight;
  }

  function addChatBubble(side, line, name) {
    const row = el("div", "chat-row " + side);
    const bubble = el("div", "chat-bubble");
    bubble.innerHTML =
      (name ? `<div class="chat-name">${name}</div>` : "") +
      `<div class="chat-wo">${escapeHtml(line.wo)} <button type="button" class="chat-audio" title="Écouter">🔊</button></div>` +
      `<div class="chat-fr hidden">${escapeHtml(line.fr)}</div>` +
      `<div class="chat-hint">${t("tapForTranslation", "toucher pour la traduction")}</div>`;
    bubble.addEventListener("click", (e) => {
      if (e.target.classList.contains("chat-audio")) { speak(line); return; }
      bubble.querySelector(".chat-fr").classList.toggle("hidden");
      bubble.querySelector(".chat-hint").classList.add("hidden");
    });
    row.appendChild(bubble);
    $("chat-log").appendChild(row);
    chatScrollDown();
  }

  function startConvo(c) {
    convo = { c, idx: 0, points: 0, turnFailed: false, firstTries: 0 };
    $("convo-title").textContent = c.emoji;
    const log = $("chat-log");
    log.innerHTML = "";
    log.appendChild(el("div", "chat-intro", `${c.emoji} <b>${c.title}</b><br>${c.intro}`));
    showScreen("convo");
    nextTurn();
  }

  function nextTurn() {
    const turns = convo.c.turns;
    $("convo-progress").style.width = Math.round((convo.idx / turns.length) * 100) + "%";
    const turn = turns[convo.idx];
    if (!turn) { finishConvo(); return; }
    addChatBubble("npc", turn.npc, convo.c.npcName);
    speak(turn.npc);
    renderConvoResponse(turn);
  }

  function convoSuccess(turn) {
    const u = user();
    if (!convo.turnFailed) {
      convo.firstTries++;
      convo.points += XP_PER_CORRECT;
      u.stats.correct++;
    } else {
      u.stats.wrong++;
    }
    convo.turnFailed = false;
    saveDB();
    $("convo-response").innerHTML = "";
    addChatBubble("user", turn.reply, null);
    speak(turn.reply);
    convo.idx++;
    setTimeout(nextTurn, 700);
  }

  function renderConvoResponse(turn) {
    const zone = $("convo-response");
    zone.innerHTML = "";
    zone.appendChild(el("div", "convo-task", `🎯 ${escapeHtml(turn.task)}`));

    if (turn.mode === "choice") {
      const options = shuffle([turn.reply.wo, ...turn.decoys]);
      const list = el("div", "choices");
      options.forEach((opt) => {
        const btn = el("button", "choice", escapeHtml(opt));
        btn.type = "button";
        btn.addEventListener("click", () => {
          if (normalize(opt) === normalize(turn.reply.wo)) {
            btn.classList.add("correct");
            convoSuccess(turn);
          } else {
            convo.turnFailed = true;
            btn.classList.add("wrong", "shake");
            btn.disabled = true;
          }
        });
        list.appendChild(btn);
      });
      zone.appendChild(list);

    } else if (turn.mode === "type") {
      // Mode difficile : on écrit la réponse soi-même.
      const input = el("textarea", "type-input");
      input.rows = 2;
      input.placeholder = t("typePh", "Écris ta réponse en {lang}…", { lang: APP_CONFIG.langName });
      const chars = el("div", "special-chars");
      APP_CONFIG.specialChars.forEach((ch) => {
        const b = el("button", "special-char", ch);
        b.type = "button";
        b.addEventListener("click", () => {
          const { selectionStart: st, selectionEnd: en } = input;
          input.setRangeText(ch, st, en, "end");
          input.focus();
          input.dispatchEvent(new Event("input"));
        });
        chars.appendChild(b);
      });
      const send = el("button", "btn btn-primary convo-send", t("send", "Envoyer"));
      send.type = "button";
      send.disabled = true;
      input.addEventListener("input", () => { send.disabled = input.value.trim() === ""; });
      const hint = el("p", "hint hidden");
      let attempts = 0;

      send.addEventListener("click", () => {
        const given = input.value;
        const accepted = [turn.reply.wo, ...(turn.reply.alt || [])];
        const okExact = accepted.some((a) => normalize(a) === normalize(given));
        const okLoose = accepted.some((a) => stripAccents(a) === stripAccents(given));
        if (okExact || okLoose) {
          convoSuccess(turn);
          return;
        }
        convo.turnFailed = true;
        attempts++;
        input.classList.add("shake");
        setTimeout(() => input.classList.remove("shake"), 450);
        if (attempts >= 2) {
          hint.innerHTML = t("expectedAnswer", "💡 La réponse attendue : {a} — recopie-la pour continuer.", { a: "<b>" + escapeHtml(turn.reply.wo) + "</b>" });
          hint.classList.remove("hidden");
        } else {
          hint.innerHTML = t("tryAgain", "💡 Pas tout à fait… essaie encore !");
          hint.classList.remove("hidden");
        }
      });

      zone.appendChild(input);
      zone.appendChild(chars);
      zone.appendChild(hint);
      zone.appendChild(send);
      input.focus();

    } else {
      // Construction de la réponse avec une banque de mots.
      const answerWords = turn.reply.wo.replace(/[?!.,]/g, "").trim().split(/\s+/);
      const extra = shuffle(DISTRACTOR_WORDS)
        .filter((w) => !answerWords.map(normalize).includes(normalize(w)))
        .slice(0, 3);
      const bank = shuffle([...answerWords, ...extra]);

      const answerZone = el("div", "build-answer");
      const bankZone = el("div", "word-bank");
      const send = el("button", "btn btn-primary convo-send", t("send", "Envoyer"));
      send.type = "button";
      send.disabled = true;
      const chosen = [];

      function sync() {
        answerZone.innerHTML = "";
        chosen.forEach((entry, i) => {
          const chip = el("button", "word-chip", entry.word);
          chip.type = "button";
          chip.addEventListener("click", () => {
            chosen.splice(i, 1);
            entry.chip.classList.remove("used");
            sync();
          });
          answerZone.appendChild(chip);
        });
        send.disabled = chosen.length === 0;
      }

      bank.forEach((word) => {
        const chip = el("button", "word-chip", word);
        chip.type = "button";
        chip.addEventListener("click", () => {
          if (chip.classList.contains("used")) return;
          chip.classList.add("used");
          chosen.push({ word, chip });
          sync();
        });
        bankZone.appendChild(chip);
      });

      send.addEventListener("click", () => {
        const given = chosen.map((c) => c.word).join(" ");
        if (normalize(given) === normalize(turn.reply.wo)) {
          convoSuccess(turn);
        } else {
          convo.turnFailed = true;
          answerZone.classList.add("shake");
          setTimeout(() => answerZone.classList.remove("shake"), 450);
          chosen.forEach((entry) => entry.chip.classList.remove("used"));
          chosen.length = 0;
          sync();
        }
      });

      zone.appendChild(answerZone);
      zone.appendChild(bankZone);
      zone.appendChild(send);
    }
  }

  function finishConvo() {
    const u = user();
    const rankBefore = rankFor(u.xp);
    u.stats.convos = (u.stats.convos || 0) + 1;
    const earned = convo.points + CONVO_BONUS;
    u.xp += earned;
    updateStreak();
    saveDB();
    const rankAfter = rankFor(u.xp);
    const total = convo.c.turns.length;

    const card = $("results-card");
    card.innerHTML =
      `<div class="big-emoji">💬</div>` +
      `<h1>${t("convoDone", "Conversation réussie !")}</h1>` +
      `<p>${convo.c.emoji} ${convo.c.title} avec ${convo.c.npcName}` +
      (convo.firstTries === total ? ` · <b class="perfect">${t("noMistakes", "SANS FAUTE")}</b>` : "") + `</p>` +
      `<div class="results-badges">` +
      `  <div class="badge xp"><div class="badge-title">${t("ptsEarned", "Points gagnés")}</div>⚡ ${earned}</div>` +
      `  <div class="badge acc"><div class="badge-title">${t("firstTry", "Du premier coup")}</div>🎯 ${convo.firstTries}/${total}</div>` +
      `  <div class="badge"><div class="badge-title">${t("convosDone", "Dialogues finis")}</div>💬 ${u.stats.convos}</div>` +
      `</div>` +
      `<div class="results-again">` +
      `  <button id="btn-convo-again" class="btn btn-ghost">${t("anotherConvo", "🎲 Encore un dialogue")}</button>` +
      `  <button id="btn-results-home" class="btn btn-primary">${t("continue", "Continuer")}</button>` +
      `</div>`;
    card.querySelector("#btn-results-home").addEventListener("click", () => {
      renderHome();
      showScreen("home");
      if (rankAfter.key !== rankBefore.key) showRankUp(rankAfter);
    });
    card.querySelector("#btn-convo-again").addEventListener("click", () => {
      if (rankAfter.key !== rankBefore.key) showRankUp(rankAfter);
      startConvo(generateConvo(convo.c.hard));
    });
    showScreen("results");
  }

  /* ---------- Événements globaux ---------- */

  $("btn-mode-drill").addEventListener("click", renderDrillPicker);
  $("btn-mode-convo").addEventListener("click", renderConvoPicker);
  $("btn-drill-back").addEventListener("click", () => { renderHome(); showScreen("home"); });
  $("btn-convo-back").addEventListener("click", () => { renderHome(); showScreen("home"); });
  $("btn-convo-quit").addEventListener("click", () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (currentClip) currentClip.pause();
    renderHome();
    showScreen("home");
  });

  $("btn-check").addEventListener("click", submitAnswer);
  $("btn-skip").addEventListener("click", skipExercise);
  $("btn-continue").onclick = advance;

  $("btn-quit").addEventListener("click", () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (currentClip) currentClip.pause();
    renderHome();
    showScreen("home");
  });

  $("btn-profile").addEventListener("click", () => {
    renderStatus();
    showScreen("status");
  });

  $("btn-rankup-close").addEventListener("click", () => {
    $("rankup-overlay").classList.add("hidden");
  });

  document.addEventListener("keydown", (e) => {
    if (screens.lesson.classList.contains("hidden")) return;
    if (e.key === "Enter" && !(e.target instanceof HTMLTextAreaElement)) {
      e.preventDefault();
      if (!$("btn-continue").classList.contains("hidden")) $("btn-continue").click();
      else if (!$("btn-check").disabled) submitAnswer();
    } else if (e.key === "Enter" && e.target instanceof HTMLTextAreaElement && !e.shiftKey) {
      e.preventDefault();
      if (!$("btn-continue").classList.contains("hidden")) $("btn-continue").click();
      else if (!$("btn-check").disabled) submitAnswer();
    } else if (/^[1-4]$/.test(e.key) && !(e.target instanceof HTMLTextAreaElement)) {
      const choices = document.querySelectorAll(".choice");
      const idx = Number(e.key) - 1;
      if (choices[idx]) choices[idx].click();
    }
  });

  document.querySelectorAll("#lang-switch .lang-chip").forEach((b) => {
    b.addEventListener("click", () => {
      if (b.dataset.lang === db.lang) return;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      if (currentClip) currentClip.pause();
      setLanguage(b.dataset.lang);
      if (profile()) renderHome();
    });
  });

  /* Au lancement, si le profil est lié à un compte en ligne, on adopte
   * la version la plus récente (cloud ou locale). */
  async function pullCloudProfile() {
    const p = profile();
    if (typeof CLOUD === "undefined" || !p || !p.cloudEmail || !CLOUD.hasSession()) return;
    if (CLOUD.email() !== p.cloudEmail) return;
    try {
      const cp = await CLOUD.fetchProfile();
      if (cp && cp.name === p.name && (cp.updatedAt || 0) > (p.updatedAt || 0)) {
        db.users[p.name] = { ...cp, cloudEmail: p.cloudEmail };
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); } catch (e) { /* plein */ }
        if (!screens.home.classList.contains("hidden")) renderHome();
      } else if (cp === null || (p.updatedAt || 0) > (cp && cp.updatedAt || 0)) {
        CLOUD.pushProfile(p).catch(() => {});
      }
    } catch (e) { /* hors ligne : la version locale fait foi */ }
  }

  /* ---------- Démarrage ---------- */

  setLanguage(db.lang);
  if (profile()) {
    renderHome();
    showScreen("home");
    pullCloudProfile();
  } else {
    renderAuth();
    showScreen("auth");
  }
})();
