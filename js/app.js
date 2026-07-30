/* ===== Jàng Wolof — logique de l'application ===== */

(function () {
  "use strict";

  /* ---------- Progression (localStorage) ---------- */

  const STORAGE_KEY = "jang-wolof-progress";

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* stockage indisponible : on repart de zéro */ }
    return { xp: 0, streak: 0, lastDay: null, done: {} };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) { /* stockage indisponible : la session reste en mémoire */ }
  }

  let progress = loadProgress();

  function isLessonDone(unitId, lessonIdx) {
    return (progress.done[unitId] || []).includes(lessonIdx);
  }

  function markLessonDone(unitId, lessonIdx) {
    const list = progress.done[unitId] || (progress.done[unitId] = []);
    if (!list.includes(lessonIdx)) list.push(lessonIdx);
  }

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function updateStreak() {
    const today = todayKey();
    if (progress.lastDay === today) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    progress.streak = progress.lastDay === yesterday ? progress.streak + 1 : 1;
    progress.lastDay = today;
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
    return normalize(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ñ/g, "n");
  }

  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  /* ---------- Prononciation (synthèse vocale) ---------- */

  const ttsAvailable = "speechSynthesis" in window;

  function speak(item) {
    if (!ttsAvailable) return;
    window.speechSynthesis.cancel();
    // Aucune voix wolof n'existe dans les navigateurs : on lit le guide
    // phonétique (écrit "à la française") avec une voix française.
    const utter = new SpeechSynthesisUtterance(item.phon.replace(/-/g, " "));
    utter.lang = "fr-FR";
    utter.rate = 0.85;
    window.speechSynthesis.speak(utter);
  }

  function audioButton(item, big) {
    const btn = el("button", "audio-btn" + (big ? " big" : ""), "🔊");
    btn.type = "button";
    btn.title = "Écouter la prononciation";
    btn.addEventListener("click", () => speak(item));
    return btn;
  }

  /* ---------- Fausses orthographes ---------- */

  const SPELLING_SWAPS = [
    [/ë/g, "e"], [/é/g, "e"], [/à/g, "a"], [/ó/g, "o"],
    [/ñ/g, "gn"], [/ñ/g, "n"], [/x/g, "kh"], [/j/g, "dj"],
    [/aa/g, "a"], [/ee/g, "e"], [/oo/g, "o"], [/uu/g, "u"],
    [/kk/g, "k"], [/tt/g, "t"], [/nn/g, "n"], [/gg/g, "g"], [/mm/g, "m"],
    [/w/g, "ou"], [/u/g, "ou"], [/c/g, "tch"]
  ];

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
    const size = Math.ceil(unit.items.length / LESSONS_PER_UNIT);
    return unit.items.slice(lessonIdx * size, (lessonIdx + 1) * size);
  }

  function buildExercises(unit, lessonIdx) {
    const items = lessonItems(unit, lessonIdx);
    const pool = unit.items;
    const exercises = [];

    // Premier passage : découverte (wolof -> français, avec audio).
    for (const item of items) {
      exercises.push({ type: "choice", direction: "wo2fr", item, pool });
    }

    // Deuxième passage : exercices variés, plus exigeants.
    const hardTypes = ["spelling", "choiceFr", "listen", "build", "type"];
    let t = 0;
    for (const item of shuffle(items)) {
      for (let k = 0; k < 2; k++) {
        let type = hardTypes[t++ % hardTypes.length];
        if (type === "build" && item.wo.trim().split(/\s+/).length < 2) type = "type";
        exercises.push(
          type === "choiceFr" ? { type: "choice", direction: "fr2wo", item, pool }
                              : { type, item, pool }
        );
      }
    }
    return exercises;
  }

  /* ---------- Éléments d'interface partagés ---------- */

  const $ = (id) => document.getElementById(id);
  const screens = { home: $("screen-home"), lesson: $("screen-lesson"), results: $("screen-results") };

  function showScreen(name) {
    Object.entries(screens).forEach(([k, node]) => node.classList.toggle("hidden", k !== name));
    window.scrollTo(0, 0);
  }

  /* ---------- Accueil ---------- */

  function renderHome() {
    $("stat-streak").querySelector("b").textContent = progress.streak;
    $("stat-xp").querySelector("b").textContent = progress.xp;

    const path = $("path");
    path.innerHTML = "";
    let previousDone = true; // la toute première leçon est débloquée

    UNITS.forEach((unit) => {
      const unitNode = el("section", "unit");
      const header = el("div", "unit-header");
      header.style.background = unit.color;
      header.innerHTML =
        `<span class="unit-emoji">${unit.emoji}</span>` +
        `<div>${unit.title}<small>${unit.subtitle}</small></div>`;
      unitNode.appendChild(header);

      const lessons = el("div", "lessons");
      for (let i = 0; i < LESSONS_PER_UNIT; i++) {
        const done = isLessonDone(unit.id, i);
        const unlocked = previousDone || done;
        const bubble = el("button", "lesson-bubble" + (done ? " done" : "") + (unlocked ? "" : " locked"));
        bubble.type = "button";
        bubble.innerHTML =
          (done ? "👑" : unlocked ? unit.emoji : "🔒") +
          `<span class="lesson-label">Leçon ${i + 1}</span>`;
        if (unlocked) {
          bubble.addEventListener("click", () => startLesson(unit, i));
        } else {
          bubble.disabled = true;
        }
        lessons.appendChild(bubble);
        previousDone = done;
      }
      unitNode.appendChild(lessons);
      path.appendChild(unitNode);
    });
  }

  /* ---------- Déroulement d'une leçon ---------- */

  let session = null;
  // Décrit l'exercice affiché : { check() -> {ok, correct, note}, reveal() }
  let current = null;

  function startLesson(unit, lessonIdx) {
    session = {
      unit,
      lessonIdx,
      queue: buildExercises(unit, lessonIdx),
      idx: 0,
      hearts: 5,
      correct: 0,
      answered: 0,
      retried: new Set()
    };
    showScreen("lesson");
    nextExercise();
  }

  function updateLessonBar() {
    const total = session.queue.length;
    $("lesson-progress").style.width = Math.round((session.idx / total) * 100) + "%";
    $("hearts-count").textContent = session.hearts;
  }

  function nextExercise() {
    if (session.idx >= session.queue.length) { finishLesson(); return; }
    updateLessonBar();
    resetFeedback();
    const ex = session.queue[session.idx];
    const zone = $("exercise");
    zone.innerHTML = "";
    RENDERERS[ex.type](zone, ex);
  }

  function resetFeedback() {
    const bar = $("feedback-bar");
    bar.classList.remove("good", "bad");
    $("feedback-msg").innerHTML = "";
    $("btn-check").classList.remove("hidden");
    $("btn-check").disabled = true;
    $("btn-skip").classList.remove("hidden");
    $("btn-continue").classList.add("hidden");
  }

  function enableCheck() {
    $("btn-check").disabled = false;
  }

  function showFeedback(ok, correctText, note) {
    const bar = $("feedback-bar");
    bar.classList.add(ok ? "good" : "bad");
    const msg = ok
      ? shuffle(["Baax na ! (C'est bien !)", "Excellent !", "Waaw, c'est ça !", "Bravo !"])[0]
      : "Pas tout à fait…";
    $("feedback-msg").innerHTML =
      `${msg}` +
      (correctText ? `<small>Bonne réponse : <b>${correctText}</b></small>` : "") +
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
    if (ok) {
      session.correct++;
      showFeedback(true, note ? correct : "", note);
    } else {
      session.hearts--;
      updateLessonBar();
      showFeedback(false, correct, note);
      // On reposera une fois l'exercice raté en fin de leçon.
      const exKey = session.idx;
      if (!session.retried.has(exKey)) {
        session.retried.add(exKey);
        session.queue.push({ ...session.queue[session.idx] });
      }
      if (session.hearts <= 0) {
        $("btn-continue").textContent = "Réessayer la leçon";
        $("btn-continue").onclick = () => {
          $("btn-continue").textContent = "Continuer";
          $("btn-continue").onclick = advance;
          startLesson(session.unit, session.lessonIdx);
        };
        return;
      }
    }
  }

  function skipExercise() {
    if (!current) return;
    const { correct } = current.check();
    current.reveal && current.reveal(false);
    showFeedback(false, correct, "Exercice passé — pas de cœur perdu.");
  }

  function advance() {
    session.idx++;
    current = null;
    nextExercise();
  }

  /* ---------- Fin de leçon ---------- */

  function finishLesson() {
    const xpEarned = session.correct * XP_PER_CORRECT;
    const accuracy = session.answered ? Math.round((session.correct / session.answered) * 100) : 100;
    progress.xp += xpEarned;
    updateStreak();
    markLessonDone(session.unit.id, session.lessonIdx);
    saveProgress();

    const card = $("results-card");
    card.innerHTML =
      `<div class="big-emoji">🎉</div>` +
      `<h1>Leçon terminée !</h1>` +
      `<p>${session.unit.emoji} ${session.unit.title} — Leçon ${session.lessonIdx + 1}</p>` +
      `<div class="results-badges">` +
      `  <div class="badge xp"><div class="badge-title">XP gagnés</div>⭐ ${xpEarned}</div>` +
      `  <div class="badge acc"><div class="badge-title">Précision</div>🎯 ${accuracy}%</div>` +
      `  <div class="badge"><div class="badge-title">Série</div>🔥 ${progress.streak} j</div>` +
      `</div>` +
      `<button id="btn-results-home" class="btn btn-primary">Continuer</button>`;
    card.querySelector("#btn-results-home").addEventListener("click", () => {
      renderHome();
      showScreen("home");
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

    /* Traduction en QCM, dans les deux sens. */
    choice(zone, ex) {
      const { item, pool, direction } = ex;
      const wo2fr = direction === "wo2fr";
      zone.appendChild(el("h2", null, wo2fr ? "Que veut dire cette phrase ?" : "Comment dit-on en wolof… ?"));

      const prompt = el("div", "prompt-card");
      prompt.appendChild(el("div", "speech-bubble", wo2fr ? item.wo : item.fr));
      if (wo2fr && ttsAvailable) prompt.appendChild(audioButton(item));
      zone.appendChild(prompt);
      if (wo2fr) zone.appendChild(el("p", "phonetic", item.phon));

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
      zone.appendChild(el("h2", null, "Choisis la bonne orthographe"));
      const prompt = el("div", "prompt-card");
      prompt.appendChild(el("div", "speech-bubble", `« ${item.fr} »`));
      if (ttsAvailable) prompt.appendChild(audioButton(item));
      zone.appendChild(prompt);
      zone.appendChild(el("p", "phonetic", item.phon));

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
      if (ttsAvailable) {
        zone.appendChild(el("h2", null, "Écoute et choisis ce que tu entends"));
        zone.appendChild(audioButton(item, true));
        speak(item);
      } else {
        // Sans synthèse vocale, on s'appuie sur le guide de prononciation écrit.
        zone.appendChild(el("h2", null, "Quelle phrase correspond à cette prononciation ?"));
        zone.appendChild(el("div", "speech-bubble", `🗣 ${item.phon}`));
        zone.appendChild(el("div", null, "&nbsp;"));
      }

      const others = pickOthers(pool, item, 3, (it) => it.wo);
      const options = shuffle([item, ...others]);
      const answerIdx = options.indexOf(item);
      const ui = renderChoices(zone, options, (it) => it.wo);

      current = {
        check: () => ({
          ok: ui.getSelected() === answerIdx,
          correct: item.wo,
          note: `Traduction : ${item.fr}`
        }),
        reveal: () => ui.reveal(answerIdx)
      };
    },

    /* Construire la phrase wolof avec une banque de mots. */
    build(zone, ex) {
      const { item } = ex;
      zone.appendChild(el("h2", null, "Écris cette phrase en wolof"));
      const prompt = el("div", "prompt-card");
      prompt.appendChild(el("div", "speech-bubble", item.fr));
      if (ttsAvailable) prompt.appendChild(audioButton(item));
      zone.appendChild(prompt);
      zone.appendChild(el("p", "phonetic", item.phon));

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
      zone.appendChild(el("h2", null, "Écris en wolof"));
      const prompt = el("div", "prompt-card");
      prompt.appendChild(el("div", "speech-bubble", item.fr));
      if (ttsAvailable) prompt.appendChild(audioButton(item));
      zone.appendChild(prompt);
      zone.appendChild(el("p", "phonetic", item.phon));

      const input = el("textarea", "type-input");
      input.rows = 2;
      input.placeholder = "Écris ta réponse en wolof…";
      input.addEventListener("input", () => {
        $("btn-check").disabled = input.value.trim() === "";
      });
      zone.appendChild(input);

      const chars = el("div", "special-chars");
      ["à", "é", "ë", "ó", "ñ", "Ñ"].forEach((ch) => {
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
      zone.appendChild(el("p", "hint", "Astuce : utilise les boutons ci-dessus pour les lettres spéciales du wolof."));
      input.focus();

      current = {
        check() {
          const given = input.value;
          const accepted = [item.wo, ...(item.alt || [])];
          if (accepted.some((a) => normalize(a) === normalize(given))) {
            return { ok: true, correct: item.wo };
          }
          if (accepted.some((a) => stripAccents(a) === stripAccents(given))) {
            return { ok: true, correct: item.wo, note: `Presque parfait ! Attention aux accents : <b>${item.wo}</b>` };
          }
          return { ok: false, correct: item.wo };
        }
      };
    }
  };

  /* ---------- Événements globaux ---------- */

  $("btn-check").addEventListener("click", submitAnswer);
  $("btn-skip").addEventListener("click", skipExercise);
  $("btn-continue").onclick = advance;

  $("btn-quit").addEventListener("click", () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    renderHome();
    showScreen("home");
  });

  $("btn-reset").addEventListener("click", () => {
    if (confirm("Effacer toute ta progression (XP, série, leçons) ?")) {
      progress = { xp: 0, streak: 0, lastDay: null, done: {} };
      saveProgress();
      renderHome();
    }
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

  /* ---------- Démarrage ---------- */

  renderHome();
  showScreen("home");
})();
