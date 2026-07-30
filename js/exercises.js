/* ==========================================================================
   exercises.js — fabrique des exercices d'une leçon et correction des réponses
   ========================================================================== */

const Ex = (() => {

  /* ------------------------------------------------------------ utilitaires */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  /* ------------------------------------------ normalisation des réponses */

  // Enlève la ponctuation et les espaces superflus, garde les accents.
  function norm(s) {
    return String(s)
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[.,!?;:«»"()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Version « sans accent » : sert à repérer une réponse juste mal orthographiée.
  function bare(s) {
    return norm(s)
      .replace(/ñ/g, 'n').replace(/ŋ/g, 'n')
      .replace(/[àâä]/g, 'a')
      .replace(/[éèêë]/g, 'e')
      .replace(/[îï]/g, 'i')
      .replace(/[óôö]/g, 'o')
      .replace(/[ùûü]/g, 'u')
      .replace(/'/g, '');
  }

  /**
   * Compare la réponse de l'apprenant à la solution.
   * @returns {'exact'|'accent'|'wrong'}
   *   'accent' = les lettres sont bonnes, seuls les accents ou les lettres
   *   propres au wolof (ñ, ë, ó…) diffèrent. On l'accepte en le signalant,
   *   car c'est précisément l'écriture qu'on veut faire progresser.
   */
  function grade(given, expected) {
    if (norm(given) === norm(expected)) return 'exact';
    if (bare(given) && bare(given) === bare(expected)) return 'accent';
    return 'wrong';
  }

  /* ------------------------------------------------------ petits pictogrammes */
  const EMOJI = [
    [/riz|ceeb/i, '🍚'], [/poisson/i, '🐟'], [/eau/i, '💧'], [/pain/i, '🥖'],
    [/lait/i, '🥛'], [/sucre/i, '🍬'], [/thé/i, '🫖'], [/café/i, '☕'],
    [/œuf/i, '🥚'], [/viande/i, '🍖'], [/tomate/i, '🍅'], [/oignon/i, '🧅'],
    [/sel/i, '🧂'], [/huile/i, '🫗'], [/arachide/i, '🥜'], [/mangue/i, '🥭'],
    [/manger/i, '😋'], [/boire/i, '🥤'], [/faim/i, '🍽️'], [/soif/i, '🥵'],
    [/père/i, '👨'], [/mère/i, '👩'], [/enfant|gamin/i, '🧒'], [/famille|foyer/i, '👨‍👩‍👧'],
    [/grand-parent/i, '👴'], [/ami/i, '🤝'], [/épouse/i, '👰'], [/mari/i, '🤵'],
    [/oncle/i, '🧔'], [/tante/i, '👩‍🦱'], [/cadet|aîné/i, '👦'],
    [/marché/i, '🧺'], [/acheter/i, '🛒'], [/vendre/i, '🏷️'], [/argent/i, '💰'],
    [/cher/i, '💸'], [/donner/i, '🤲'], [/boutique/i, '🏪'],
    [/école/i, '🏫'], [/hôpital/i, '🏥'], [/mosquée/i, '🕌'], [/plage/i, '🏖️'],
    [/maison|chambre|foyer/i, '🏠'], [/route|chemin/i, '🛣️'], [/bus|car/i, '🚌'],
    [/aller|partir/i, '🚶'], [/venir/i, '🙋'], [/asseoir/i, '🪑'], [/arrêter|lever/i, '✋'],
    [/blanc/i, '⚪'], [/noir/i, '⚫'], [/rouge/i, '🔴'], [/vert/i, '🟢'],
    [/bleu/i, '🔵'], [/couleur/i, '🎨'],
    [/travailler/i, '🛠️'], [/dormir/i, '😴'], [/danser/i, '💃'], [/chanter/i, '🎤'],
    [/jouer/i, '⚽'], [/voir/i, '👀'], [/beau/i, '✨'], [/chaud/i, '🔥'], [/froid/i, '🧊'],
    [/nuit/i, '🌙'], [/matin/i, '🌅'], [/demain/i, '📅'], [/hier/i, '⏪'], [/aujourd/i, '📆'],
    [/oui/i, '👍'], [/non/i, '👎'], [/merci/i, '🙏'], [/bonjour/i, '👋'],
    [/pays/i, '🌍'], [/sénégal/i, '🇸🇳'], [/france/i, '🇫🇷'], [/dakar|ville|habiter/i, '🏙️'],
    [/apprendre|étudier/i, '📚'], [/parler|dire/i, '💬'], [/entendre|comprendre/i, '👂'],
    [/savoir|connaître/i, '🧠'], [/année|âge/i, '🎂'], [/nom/i, '🏷️'],
    [/^un \(1\)|^deux|^trois|^quatre|^cinq|^six|^sept|^huit|^neuf|^dix|onze|quinze|vingt|trente|cent|mille/i, '🔢'],
  ];

  function emojiFor(item) {
    const hit = EMOJI.find(([re]) => re.test(item.f));
    return hit ? hit[1] : '🦜';
  }

  /* ------------------------------------------------- réservoir de leurres */

  // Tout le vocabulaire du programme, à plat, pour fabriquer des propositions
  // crédibles quand une leçon ne contient pas assez de mots.
  const ALL_WORDS = [];
  const ALL_PHRASES = [];
  for (const unit of CURRICULUM) {
    for (const lesson of unit.lessons) {
      for (const w of lesson.words) ALL_WORDS.push({ ...w, unit: unit.id, lesson: lesson.id });
      for (const p of lesson.phrases || []) ALL_PHRASES.push({ ...p, unit: unit.id, lesson: lesson.id });
    }
  }

  const ALL_ITEMS = ALL_WORDS.concat(ALL_PHRASES);

  /**
   * Choisit `n` leurres différents de `target`, en piochant d'abord dans la
   * leçon, puis dans l'unité, puis dans tout le programme.
   */
  function distractors(target, n, local, sameUnit) {
    const out = [];
    const taken = new Set([norm(target.f), norm(target.w)]);
    const tiers = [shuffle(local), shuffle(sameUnit), shuffle(ALL_ITEMS)];
    for (const tier of tiers) {
      for (const cand of tier) {
        if (out.length >= n) return out;
        if (taken.has(norm(cand.f)) || taken.has(norm(cand.w))) continue;
        taken.add(norm(cand.f));
        taken.add(norm(cand.w));
        out.push(cand);
      }
    }
    return out;
  }

  /* --------------------------------------------------- fabrique d'exercices */

  function mcWolofToFr(item, local, unitPool) {
    const opts = shuffle([item, ...distractors(item, 3, local, unitPool)]);
    return {
      type: 'mc-wf',
      item,
      title: 'Que veut dire ce mot ?',
      prompt: item.w,
      pron: item.p,
      options: opts.map(o => ({ label: o.f, correct: o === item })),
      solution: item.f,
    };
  }

  function mcFrToWolof(item, local, unitPool) {
    const opts = shuffle([item, ...distractors(item, 3, local, unitPool)]);
    return {
      type: 'mc-fw',
      item,
      title: 'Comment dit-on cela en wolof ?',
      prompt: item.f,
      options: opts.map(o => ({ label: o.w, sub: o.p, correct: o === item, speak: o.w })),
      solution: item.w,
    };
  }

  function listen(item, local, unitPool) {
    const opts = shuffle([item, ...distractors(item, 2, local, unitPool)]);
    return {
      type: 'listen',
      item,
      title: 'Écoute et choisis ce que tu entends',
      audio: item.w,
      options: opts.map(o => ({ label: o.w, sub: o.p, correct: o === item, speak: o.w })),
      solution: item.w,
    };
  }

  // Les tuiles sont dépouillées de leur ponctuation : un « ? » collé au
  // dernier mot trahirait sa place, et la correction ignore de toute façon
  // la ponctuation.
  const tokens = s => s.replace(/[.,!?;:«»"]/g, '').split(/\s+/).filter(Boolean);

  function wordBank(item, local) {
    const words = tokens(item.w);
    if (words.length < 2) return null;
    // Quelques intrus tirés des autres phrases de la leçon.
    const others = local
      .filter(o => o !== item)
      .flatMap(o => tokens(o.w))
      .filter(t => !words.some(w => norm(w) === norm(t)));
    const extras = shuffle([...new Set(others)]).slice(0, Math.min(3, words.length));
    return {
      type: 'bank',
      item,
      title: 'Traduis cette phrase en wolof',
      prompt: item.f,
      tiles: shuffle([...words, ...extras]),
      solution: item.w,
    };
  }

  function typeIt(item) {
    return {
      type: 'type',
      item,
      title: 'Écris cette phrase en wolof',
      prompt: item.f,
      solution: item.w,
      hint: item.p,
    };
  }

  function letters(item) {
    const clean = item.w.replace(/\s+/g, '');
    if (clean.length > 11 || /\s/.test(item.w.trim())) return null;
    return {
      type: 'letters',
      item,
      title: 'Reconstitue le mot wolof',
      prompt: item.f,
      tiles: shuffle(item.w.split('')),
      solution: item.w,
    };
  }

  function matchPairs(items) {
    const chosen = shuffle(items).slice(0, 4);
    if (chosen.length < 4) return null;
    return {
      type: 'match',
      title: 'Associe chaque mot à sa traduction',
      pairs: chosen.map((it, i) => ({ id: i, w: it.w, f: it.f, p: it.p })),
      left: shuffle(chosen.map((it, i) => ({ id: i, label: it.w, sub: it.p, speak: it.w }))),
      right: shuffle(chosen.map((it, i) => ({ id: i, label: it.f }))),
    };
  }

  function intro(item) {
    return {
      type: 'intro',
      item,
      emoji: emojiFor(item),
      solution: item.w,
    };
  }

  /* ------------------------------------------------------------ la session */

  /**
   * Construit la file d'exercices d'une leçon.
   * @param {object} lesson  la leçon du programme
   * @param {object} unit    l'unité qui la contient
   * @param {object} opts    { review: true } pour une session de révision
   */
  function buildSession(lesson, unit, opts = {}) {
    const words = lesson.words || [];
    const phrases = lesson.phrases || [];
    const local = words.concat(phrases);
    const unitPool = unit.lessons.flatMap(l => (l.words || []).concat(l.phrases || []));

    const queue = [];

    // 1. Les mots encore inconnus sont d'abord présentés sur une fiche.
    if (!opts.review) {
      const fresh = words.filter(w => !Store.hasSeen(w.w)).slice(0, 5);
      for (const w of fresh) queue.push(intro(w));
    }

    // 2. Un exercice par mot, en variant les formats.
    const wordBuilders = [
      w => mcWolofToFr(w, local, unitPool),
      w => mcFrToWolof(w, local, unitPool),
      w => letters(w),
      w => listen(w, local, unitPool),
    ];
    const core = [];
    words.forEach((w, i) => {
      const builder = wordBuilders[(i + Math.floor(Math.random() * 4)) % wordBuilders.length];
      core.push(builder(w) || mcWolofToFr(w, local, unitPool));
    });

    // 3. Un exercice par phrase : construction, saisie ou écoute.
    const phraseBuilders = [
      p => wordBank(p, phrases),
      p => typeIt(p),
      p => listen(p, phrases, unitPool),
      p => mcFrToWolof(p, phrases, unitPool),
    ];
    phrases.forEach((p, i) => {
      const builder = phraseBuilders[(i + Math.floor(Math.random() * 4)) % phraseBuilders.length];
      core.push(builder(p) || typeIt(p));
    });

    // 4. Toujours au moins une saisie au clavier : c'est là qu'on travaille
    //    vraiment l'orthographe.
    if (!core.some(e => e.type === 'type')) {
      const target = pick(phrases.length ? phrases : words);
      core.push(typeIt(target));
    }

    const mixed = shuffle(core);

    // 5. Une association de paires vient couper la série au milieu.
    const pairs = matchPairs(words);
    if (pairs) mixed.splice(Math.min(3, mixed.length), 0, pairs);

    return queue.concat(mixed.slice(0, 14));
  }

  /** File de révision : puise dans tout ce que l'apprenant a déjà croisé. */
  function buildReview(n = 10) {
    const seen = ALL_ITEMS.filter(it => Store.hasSeen(it.w));
    const pool = seen.length >= 6 ? seen : ALL_ITEMS.slice(0, 14);
    const chosen = shuffle(pool).slice(0, n);
    const out = chosen.map(it => {
      const builders = it.w.includes(' ')
        ? [i => wordBank(i, pool), i => typeIt(i), i => listen(i, pool, pool)]
        : [i => mcWolofToFr(i, pool, pool), i => letters(i), i => listen(i, pool, pool), i => mcFrToWolof(i, pool, pool)];
      return pick(builders)(it) || mcWolofToFr(it, pool, pool);
    });
    const pairs = matchPairs(pool.filter(i => !i.w.includes(' ')));
    if (pairs) out.splice(Math.min(2, out.length), 0, pairs);
    return out;
  }

  return {
    buildSession, buildReview, grade, norm, bare,
    shuffle, pick, emojiFor,
    ALL_WORDS, ALL_PHRASES, ALL_ITEMS,
  };
})();
