/* ==========================================================================
   store.js — progression de l'apprenant, conservée dans le navigateur
   ========================================================================== */

const Store = (() => {
  const KEY = 'jangwolof.v1';
  const MAX_HEARTS = 5;
  const REFILL_MS = 25 * 60 * 1000; // une vie regagnée toutes les 25 minutes

  const DEFAULTS = {
    xp: 0,
    streak: 0,
    lastDay: null,        // dernier jour d'activité, au format AAAA-MM-JJ
    dayXp: 0,             // XP gagnés aujourd'hui
    hearts: MAX_HEARTS,
    heartsAt: 0,          // horodatage de la dernière perte de vie
    crowns: {},           // { idLeçon: nombre de couronnes }
    seen: [],             // mots déjà rencontrés
    settings: {
      sound: true,
      autoplay: true,
      infinite: false,
      rate: 0.85,
      target: 30,
    },
  };

  let data = load();

  /* ------------------------------------------------------------ utilitaires */
  function today() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function daysBetween(a, b) {
    const [ay, am, ad] = a.split('-').map(Number);
    const [by, bm, bd] = b.split('-').map(Number);
    const ms = Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad);
    return Math.round(ms / 86400000);
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return structuredClone(DEFAULTS);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULTS),
        ...parsed,
        settings: { ...DEFAULTS.settings, ...(parsed.settings || {}) },
        crowns: parsed.crowns || {},
        seen: Array.isArray(parsed.seen) ? parsed.seen : [],
      };
    } catch (_) {
      return structuredClone(DEFAULTS);
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (_) {
      /* mode navigation privée ou quota atteint : on continue sans sauvegarde */
    }
  }

  /* --------------------------------------------- remise à zéro quotidienne */
  function rollDay() {
    const t = today();
    if (data.lastDay === t) return;
    // Un nouveau jour commence : les XP du jour repartent de zéro.
    if (data.lastDay) {
      const gap = daysBetween(data.lastDay, t);
      if (gap > 1) data.streak = 0; // la série est rompue
    }
    data.dayXp = 0;
    save();
  }

  /* ------------------------------------------------------------------ vies */
  function regenHearts() {
    if (data.settings.infinite) return;
    if (data.hearts >= MAX_HEARTS) return;
    if (!data.heartsAt) { data.heartsAt = Date.now(); return; }
    const gained = Math.floor((Date.now() - data.heartsAt) / REFILL_MS);
    if (gained > 0) {
      data.hearts = Math.min(MAX_HEARTS, data.hearts + gained);
      data.heartsAt = data.hearts >= MAX_HEARTS ? 0 : data.heartsAt + gained * REFILL_MS;
      save();
    }
  }

  function nextHeartIn() {
    if (data.settings.infinite || data.hearts >= MAX_HEARTS || !data.heartsAt) return 0;
    return Math.max(0, REFILL_MS - ((Date.now() - data.heartsAt) % REFILL_MS));
  }

  /* --------------------------------------------------------------- lecture */
  const api = {
    MAX_HEARTS,

    get xp() { return data.xp; },
    get streak() { return data.streak; },
    get dayXp() { return data.dayXp; },
    get hearts() { regenHearts(); return data.settings.infinite ? MAX_HEARTS : data.hearts; },
    get settings() { return data.settings; },
    get target() { return data.settings.target; },
    get seenCount() { return data.seen.length; },

    crownsOf(lessonId) { return data.crowns[lessonId] || 0; },
    totalCrowns() { return Object.values(data.crowns).reduce((a, b) => a + b, 0); },
    hasSeen(w) { return data.seen.includes(w); },
    nextHeartIn,

    /* ------------------------------------------------------------ écriture */
    markSeen(words) {
      let changed = false;
      for (const w of words) {
        if (!data.seen.includes(w)) { data.seen.push(w); changed = true; }
      }
      if (changed) save();
    },

    loseHeart() {
      if (data.settings.infinite) return MAX_HEARTS;
      regenHearts();
      if (data.hearts === MAX_HEARTS) data.heartsAt = Date.now();
      data.hearts = Math.max(0, data.hearts - 1);
      save();
      return data.hearts;
    },

    refillHearts() {
      data.hearts = MAX_HEARTS;
      data.heartsAt = 0;
      save();
    },

    addXp(n) {
      rollDay();
      data.xp += n;
      data.dayXp += n;
      const t = today();
      if (data.lastDay !== t) {
        // Première activité du jour : la série avance.
        const gap = data.lastDay ? daysBetween(data.lastDay, t) : null;
        data.streak = gap === 1 ? data.streak + 1 : 1;
        data.lastDay = t;
      }
      save();
    },

    completeLesson(lessonId) {
      const cur = data.crowns[lessonId] || 0;
      data.crowns[lessonId] = Math.min(5, cur + 1);
      save();
      return data.crowns[lessonId];
    },

    setSetting(k, v) {
      data.settings[k] = v;
      if (k === 'infinite' && v) { data.hearts = MAX_HEARTS; data.heartsAt = 0; }
      save();
    },

    reset() {
      data = structuredClone(DEFAULTS);
      try { localStorage.removeItem(KEY); } catch (_) { /* rien à faire */ }
    },

    init() { rollDay(); regenHearts(); },
  };

  return api;
})();
