/* ==========================================================================
   app.js — écrans, parcours et déroulement d'une leçon
   ========================================================================== */

const App = (() => {
  const $ = sel => document.querySelector(sel);
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  };

  /* Liste plate des leçons, dans l'ordre : sert au déverrouillage. */
  const FLAT = [];
  CURRICULUM.forEach(u => u.lessons.forEach(l => FLAT.push({ unit: u, lesson: l })));

  const isUnlocked = i => i === 0 || Store.crownsOf(FLAT[i - 1].lesson.id) > 0;

  /* ═══════════════════════════════════ navigation ═══════════════════════ */

  function show(name) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('is-active'));
    $('#screen-' + name).classList.add('is-active');
    document.querySelectorAll('.nav-btn').forEach(b =>
      b.classList.toggle('is-active', b.dataset.screen === name));
    document.body.classList.toggle('in-lesson', name === 'lesson');
    window.scrollTo(0, 0);
  }

  /* ═══════════════════════════════════ accueil ══════════════════════════ */

  function renderStats() {
    $('#stat-streak').textContent = Store.streak;
    $('#stat-xp').textContent = Store.xp;
    $('#stat-hearts').textContent = Store.settings.infinite ? '∞' : Store.hearts;

    const target = Store.target;
    const done = Math.min(Store.dayXp, target);
    const pct = target ? done / target : 0;
    $('#goal-done').textContent = Store.dayXp;
    $('#goal-target').textContent = target;
    $('#goal-pct').textContent = Math.round(pct * 100) + '%';
    $('#ring-fg').style.strokeDashoffset = String(119.4 * (1 - pct));
    $('#goal-msg').textContent =
      pct >= 1 ? 'Objectif atteint, bravo !' :
      Store.dayXp > 0 ? 'Continue, tu y es presque.' :
      'On commence ?';
  }

  function renderPath() {
    const path = $('#path');
    path.textContent = '';
    let flatIdx = 0;
    const firstOpen = FLAT.findIndex((f, i) => isUnlocked(i) && Store.crownsOf(f.lesson.id) === 0);

    CURRICULUM.forEach(unit => {
      const wrapper = el('section', 'unit');

      const head = el('div', 'unit-head');
      head.style.background = unit.color;
      head.append(el('span', 'u-icon', unit.icon));
      const ht = el('div');
      ht.append(el('h2', null, unit.title), el('p', null, unit.subtitle));
      head.append(ht);
      const unitCrowns = unit.lessons.reduce((a, l) => a + Store.crownsOf(l.id), 0);
      head.append(el('span', 'u-crowns', `👑 ${unitCrowns}/${unit.lessons.length * 5}`));
      wrapper.append(head);

      const nodes = el('div', 'nodes');
      unit.lessons.forEach(lesson => {
        const i = flatIdx++;
        const crowns = Store.crownsOf(lesson.id);
        const locked = !isUnlocked(i);

        const row = el('div', 'node-row');
        const node = el('div', 'node');
        if (locked) node.classList.add('is-locked');
        if (crowns >= 5) node.classList.add('is-done');
        if (i === firstOpen) node.classList.add('is-current');

        const btn = el('button', 'node-btn');
        btn.style.background = locked ? '' : unit.color;
        btn.style.boxShadow = locked ? '' : `0 6px 0 ${shade(unit.color)}`;
        btn.textContent = locked ? '🔒' : crowns >= 5 ? '👑' : crowns > 0 ? '⭐' : '📘';
        btn.setAttribute('aria-label', `${lesson.title}${locked ? ' (verrouillé)' : ''}`);
        if (locked) {
          btn.addEventListener('click', () => toast('Termine la leçon précédente pour débloquer celle-ci.'));
        } else {
          btn.addEventListener('click', () => startLesson(lesson, unit));
        }
        node.append(btn, el('span', 'node-label', lesson.title));
        if (crowns > 0) node.append(el('span', 'crowns', '●'.repeat(crowns) + '○'.repeat(5 - crowns)));
        row.append(node);
        nodes.append(row);
      });

      wrapper.append(nodes);
      path.append(wrapper);
    });
  }

  // Assombrit une couleur hexadécimale pour dessiner l'ombre portée d'un bouton.
  function shade(hex) {
    const n = parseInt(hex.slice(1), 16);
    const f = 0.72;
    const r = Math.round(((n >> 16) & 255) * f);
    const g = Math.round(((n >> 8) & 255) * f);
    const b = Math.round((n & 255) * f);
    return `rgb(${r},${g},${b})`;
  }

  let toastTimer = null;
  function toast(msg) {
    let t = $('#toast');
    if (!t) {
      t = el('div');
      t.id = 'toast';
      Object.assign(t.style, {
        position: 'fixed', left: '50%', bottom: 'calc(var(--nav-h) + 18px)',
        transform: 'translateX(-50%)', background: 'var(--ink)', color: 'var(--bg)',
        padding: '12px 16px', borderRadius: '12px', fontSize: '0.85rem',
        fontWeight: '800', zIndex: '60', maxWidth: '84%', textAlign: 'center',
        boxShadow: '0 6px 20px rgba(0,0,0,.25)',
      });
      document.body.append(t);
    }
    t.textContent = msg;
    t.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.style.display = 'none'; }, 2600);
  }

  /* ═══════════════════════════════════ lexique ══════════════════════════ */

  function renderLexicon(filter = '') {
    const list = $('#lex-list');
    list.textContent = '';
    const q = Ex.bare(filter);
    let hits = 0;

    CURRICULUM.forEach(unit => {
      const items = unit.lessons.flatMap(l => (l.words || []).concat(l.phrases || []));
      const kept = q
        ? items.filter(it => Ex.bare(it.w).includes(q) || Ex.bare(it.f).includes(q))
        : items;
      if (!kept.length) return;
      hits += kept.length;

      list.append(el('h3', 'lex-group', `${unit.icon} ${unit.title} — ${unit.subtitle}`));
      kept.forEach(it => {
        const row = el('button', 'lex-item');
        const main = el('div', 'li-main');
        main.append(el('div', 'li-w', it.w), el('div', 'li-p', it.p), el('div', 'li-f', it.f));
        row.append(main, el('span', 'li-play', '🔊'));
        row.addEventListener('click', () => {
          Speech.speak(it.w, { rate: Store.settings.rate });
          row.classList.add('pop');
          setTimeout(() => row.classList.remove('pop'), 320);
        });
        list.append(row);
      });
    });

    if (!hits) list.append(el('p', 'empty', 'Aucun mot ne correspond à cette recherche.'));
  }

  /* ═══════════════════════════════ prononciation ════════════════════════ */

  function renderGuide() {
    const rules = $('#rules-list');
    rules.textContent = '';
    PRON_RULES.forEach(r => {
      const box = el('div', 'rule');
      box.append(el('h3', null, r.t), el('p', null, r.d));
      rules.append(box);
    });

    const alpha = $('#alpha-list');
    alpha.textContent = '';
    ALPHABET.forEach(a => {
      const row = el('button', 'alpha-row');
      row.append(el('span', 'a-l', a.l));
      const txt = el('div');
      txt.append(el('div', 'a-s', a.s), el('div', 'a-e', a.ex));
      row.append(txt);
      const word = a.ex.split(' (')[0];
      row.addEventListener('click', () => Speech.speak(word, { rate: Store.settings.rate, slow: true }));
      alpha.append(row);
    });
  }

  /* ═══════════════════════════════════ profil ═══════════════════════════ */

  function renderProfile() {
    $('#p-xp').textContent = Store.xp;
    $('#p-streak').textContent = Store.streak;
    $('#p-crowns').textContent = Store.totalCrowns();
    $('#p-words').textContent = Store.seenCount;
  }

  function applySettings() {
    const s = Store.settings;
    $('#set-sound').checked = s.sound;
    $('#set-autoplay').checked = s.autoplay;
    $('#set-infinite').checked = s.infinite;
    $('#set-rate').value = s.rate;
    $('#set-target').value = s.target;
    $('#rate-val').textContent = String(s.rate).replace('.', ',');
    $('#target-val').textContent = s.target;
    Sfx.setEnabled(s.sound);
  }

  /* ═══════════════════════════════════ leçon ════════════════════════════ */

  let S = null; // état de la session en cours

  function startLesson(lesson, unit) {
    if (!Store.settings.infinite && Store.hearts <= 0) { noHearts(); return; }
    S = {
      queue: Ex.buildSession(lesson, unit, { review: Store.crownsOf(lesson.id) > 0 }),
      idx: 0,
      correct: 0,
      mistakes: [],
      lesson, unit,
      review: false,
      phase: 'answer',
      answer: null,
      ready: false,
    };
    Store.markSeen((lesson.words || []).map(w => w.w));
    show('lesson');
    renderCurrent();
  }

  function startReview() {
    const queue = Ex.buildReview(10);
    if (!queue.length) { toast('Commence une première leçon pour débloquer les révisions.'); return; }
    S = {
      queue, idx: 0, correct: 0, mistakes: [],
      lesson: { id: '__review', title: 'Révision' }, unit: null,
      review: true, phase: 'answer', answer: null, ready: false,
    };
    show('lesson');
    renderCurrent();
  }

  function setReady(v) {
    S.ready = v;
    $('#btn-check').disabled = !v;
  }

  function updateHead() {
    const pct = S.queue.length ? (S.idx / S.queue.length) * 100 : 0;
    $('#lesson-progress').style.width = pct + '%';
    const h = $('#lesson-hearts');
    if (S.review || Store.settings.infinite) {
      h.textContent = '♾️';
      h.classList.remove('is-low');
    } else {
      h.textContent = '❤️ ' + Store.hearts;
      h.classList.toggle('is-low', Store.hearts <= 2);
    }
  }

  function resetFoot() {
    const foot = $('#lesson-foot');
    foot.classList.remove('is-right', 'is-wrong');
    $('#feedback').hidden = true;
    $('#btn-skip').hidden = false;
    const check = $('#btn-check');
    // Les écrans de fin et de vies épuisées masquent ce bouton : il faut le
    // rétablir, sinon relancer une session depuis « Refaire » ou « Réviser »
    // donnerait un exercice sans moyen de le valider.
    check.hidden = false;
    check.textContent = 'Vérifier';
    check.disabled = true;
  }

  /* --------------------------------------------------- rendu d'un exercice */

  function renderCurrent() {
    updateHead();
    resetFoot();
    S.phase = 'answer';
    S.answer = null;

    if (S.idx >= S.queue.length) { finish(); return; }

    const q = S.queue[S.idx];
    const body = $('#lesson-body');
    body.textContent = '';

    const renderers = {
      intro: renderIntro,
      'mc-wf': renderMcWolofToFr,
      'mc-fw': renderMcFrToWolof,
      listen: renderListen,
      bank: renderBank,
      type: renderType,
      letters: renderLetters,
      match: renderMatch,
    };
    (renderers[q.type] || renderMcWolofToFr)(q, body);
  }

  /* -- fiche « nouveau mot » ---------------------------------------------- */
  function renderIntro(q, body) {
    const card = el('div', 'card-new');
    card.append(el('span', 'badge-new', 'Nouveau mot'));
    card.append(el('div', 'cn-emoji', q.emoji));
    card.append(el('div', 'cn-w', q.item.w));
    card.append(el('div', 'cn-p', '[ ' + q.item.p + ' ]'));
    card.append(el('div', 'cn-f', q.item.f));

    const row = el('div', 'speak-row');
    row.style.justifyContent = 'center';
    row.append(speakButton(q.item.w, '🔊 Écouter'), speakButton(q.item.w, '🐢 Lentement', true));
    card.append(row);

    if (q.item.n) card.append(el('div', 'cn-n', q.item.n));
    body.append(card);

    $('#btn-skip').hidden = true;
    const check = $('#btn-check');
    check.textContent = 'Continuer';
    check.disabled = false;
    S.phase = 'intro';
    if (Store.settings.autoplay) setTimeout(() => Speech.speak(q.item.w, { rate: Store.settings.rate }), 260);
  }

  function speakButton(text, label, slow = false) {
    const b = el('button', 'speak-btn', label);
    b.type = 'button';
    b.addEventListener('click', () => {
      b.classList.add('is-playing');
      const ok = Speech.speak(text, { rate: Store.settings.rate, slow, onend: () => b.classList.remove('is-playing') });
      if (!ok) { b.classList.remove('is-playing'); toast('La lecture vocale n\'est pas disponible sur cet appareil.'); }
      setTimeout(() => b.classList.remove('is-playing'), 3200);
    });
    return b;
  }

  /* -- bulle de consigne -------------------------------------------------- */
  function promptBubble(text, pron, withAudio) {
    const wrap = el('div', 'prompt');
    wrap.append(el('div', 'mascot', '🦜'));
    const bubble = el('div', 'bubble');
    bubble.append(document.createTextNode(text));
    if (pron) bubble.append(el('span', 'pron', '[ ' + pron + ' ]'));
    if (withAudio) {
      const row = el('div', 'speak-row');
      row.style.margin = '10px 0 0';
      row.append(speakButton(text, '🔊'), speakButton(text, '🐢', true));
      bubble.append(row);
    }
    wrap.append(bubble);
    return wrap;
  }

  /* -- choix multiples ---------------------------------------------------- */
  function renderOptions(q, body, opts, grid) {
    const box = el('div', 'options' + (grid ? ' is-grid' : ''));
    opts.forEach((o, i) => {
      const b = el('button', 'opt');
      b.append(el('span', 'opt-key', String(i + 1)));
      const main = el('span', 'opt-main');
      main.append(document.createTextNode(o.label));
      if (o.sub) main.append(el('span', 'opt-pron', '[ ' + o.sub + ' ]'));
      b.append(main);
      b.addEventListener('click', () => {
        if (S.phase !== 'answer') return;
        box.querySelectorAll('.opt').forEach(x => x.classList.remove('is-picked'));
        b.classList.add('is-picked');
        S.answer = o;
        Sfx.tap();
        if (o.speak) Speech.speak(o.speak, { rate: Store.settings.rate });
        setReady(true);
      });
      box.append(b);
    });
    body.append(box);
    S.optionBox = box;
  }

  function renderMcWolofToFr(q, body) {
    body.append(el('h1', 'q-title', q.title));
    body.append(promptBubble(q.prompt, q.pron, true));
    renderOptions(q, body, q.options);
    if (Store.settings.autoplay) setTimeout(() => Speech.speak(q.prompt, { rate: Store.settings.rate }), 240);
  }

  function renderMcFrToWolof(q, body) {
    body.append(el('h1', 'q-title', q.title));
    body.append(promptBubble(q.prompt, null, false));
    renderOptions(q, body, q.options);
  }

  function renderListen(q, body) {
    body.append(el('h1', 'q-title', q.title));
    const big = el('button', 'big-audio', '🔊');
    big.setAttribute('aria-label', 'Écouter');
    big.addEventListener('click', () => Speech.speak(q.audio, { rate: Store.settings.rate }));
    body.append(big);
    const row = el('div', 'speak-row');
    row.style.justifyContent = 'center';
    row.append(speakButton(q.audio, '🐢 Plus lentement', true));
    body.append(row);
    renderOptions(q, body, q.options);
    if (Store.settings.autoplay) setTimeout(() => Speech.speak(q.audio, { rate: Store.settings.rate }), 300);
    if (!Speech.supported) body.append(el('p', 'q-sub', 'Voix indisponible : la réponse est ' + q.solution));
  }

  /* -- banque de mots ---------------------------------------------------- */
  function renderBank(q, body) {
    body.append(el('h1', 'q-title', q.title));
    body.append(promptBubble(q.prompt, null, false));

    const zone = el('div', 'answer-zone is-empty');
    const bank = el('div', 'bank');
    const chosen = [];

    function refresh() {
      zone.textContent = '';
      zone.classList.toggle('is-empty', chosen.length === 0);
      chosen.forEach((c, i) => {
        const t = el('button', 'tile tile-slot', c.word);
        t.addEventListener('click', () => {
          if (S.phase !== 'answer') return;
          chosen.splice(i, 1);
          c.node.classList.remove('is-used');
          Sfx.tap();
          refresh();
        });
        zone.append(t);
      });
      S.answer = chosen.map(c => c.word).join(' ');
      setReady(chosen.length > 0);
    }

    q.tiles.forEach(word => {
      const t = el('button', 'tile', word);
      t.addEventListener('click', () => {
        if (S.phase !== 'answer') return;
        t.classList.add('is-used');
        chosen.push({ word, node: t });
        Sfx.tap();
        refresh();
      });
      bank.append(t);
    });

    body.append(zone, bank);
    refresh();
  }

  /* -- lettres ----------------------------------------------------------- */
  function renderLetters(q, body) {
    body.append(el('h1', 'q-title', q.title));
    body.append(promptBubble(q.prompt, null, false));
    body.append(el('p', 'q-sub', 'Attention aux lettres doublées et aux accents.'));

    const out = el('div', 'letter-out');
    const bank = el('div', 'letters');
    const chosen = [];

    function refresh() {
      out.textContent = '';
      chosen.forEach((c, i) => {
        const t = el('button', 'tile tile-slot', c.ch);
        t.addEventListener('click', () => {
          if (S.phase !== 'answer') return;
          chosen.splice(i, 1);
          c.node.classList.remove('is-used');
          Sfx.tap();
          refresh();
        });
        out.append(t);
      });
      S.answer = chosen.map(c => c.ch).join('');
      setReady(chosen.length > 0);
    }

    q.tiles.forEach(ch => {
      const t = el('button', 'tile', ch);
      t.addEventListener('click', () => {
        if (S.phase !== 'answer') return;
        t.classList.add('is-used');
        chosen.push({ ch, node: t });
        Sfx.tap();
        refresh();
      });
      bank.append(t);
    });

    body.append(out, bank);
    refresh();
  }

  /* -- saisie au clavier -------------------------------------------------- */
  const SPECIAL = ['ñ', 'ŋ', 'à', 'é', 'ë', 'ó'];

  function renderType(q, body) {
    body.append(el('h1', 'q-title', q.title));
    body.append(promptBubble(q.prompt, null, false));

    const input = el('textarea', 'type-in');
    input.rows = 2;
    input.placeholder = 'Écris en wolof…';
    input.autocapitalize = 'none';
    input.spellcheck = false;
    input.addEventListener('input', () => {
      S.answer = input.value;
      setReady(input.value.trim().length > 0);
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); onCheck(); }
    });
    body.append(input);

    const keys = el('div', 'special-keys');
    SPECIAL.forEach(ch => {
      const b = el('button', null, ch);
      b.type = 'button';
      b.addEventListener('click', () => {
        const at = input.selectionStart ?? input.value.length;
        input.value = input.value.slice(0, at) + ch + input.value.slice(input.selectionEnd ?? at);
        input.focus();
        input.setSelectionRange(at + 1, at + 1);
        S.answer = input.value;
        setReady(input.value.trim().length > 0);
      });
      keys.append(b);
    });
    body.append(keys);
    body.append(el('p', 'q-sub', 'Ces touches manquent souvent sur les claviers : utilise-les.'));

    S.focusInput = input;
    setTimeout(() => input.focus(), 120);
  }

  /* -- association de paires --------------------------------------------- */
  function renderMatch(q, body) {
    body.append(el('h1', 'q-title', q.title));
    const grid = el('div', 'match');
    const colL = el('div');
    const colR = el('div');
    colL.style.display = colR.style.display = 'flex';
    colL.style.flexDirection = colR.style.flexDirection = 'column';
    colL.style.gap = colR.style.gap = '10px';

    let selected = null;
    let remaining = q.pairs.length;
    let missed = false;

    function makeTile(entry, side) {
      const t = el('button', 'tile');
      const main = el('span');
      main.append(document.createTextNode(entry.label));
      if (entry.sub) main.append(el('span', 'opt-pron', '[ ' + entry.sub + ' ]'));
      t.append(main);
      t.dataset.id = entry.id;
      t.dataset.side = side;
      t.addEventListener('click', () => {
        if (t.classList.contains('is-ok')) return;
        if (entry.speak) Speech.speak(entry.speak, { rate: Store.settings.rate });
        if (!selected) {
          selected = t;
          t.classList.add('is-sel');
          Sfx.tap();
          return;
        }
        if (selected === t) { selected = null; t.classList.remove('is-sel'); return; }
        if (selected.dataset.side === side) {
          selected.classList.remove('is-sel');
          selected = t;
          t.classList.add('is-sel');
          return;
        }
        // Une paire est proposée.
        if (selected.dataset.id === t.dataset.id) {
          selected.classList.remove('is-sel');
          selected.classList.add('is-ok');
          t.classList.add('is-ok');
          selected = null;
          remaining--;
          Sfx.right();
          if (remaining === 0) {
            S.answer = { matched: true, missed };
            setReady(true);
            setTimeout(() => { if (S.phase === 'answer') onCheck(); }, 420);
          }
        } else {
          missed = true;
          const other = selected;
          other.classList.add('is-ko');
          t.classList.add('is-ko');
          Sfx.wrong();
          setTimeout(() => {
            other.classList.remove('is-ko', 'is-sel');
            t.classList.remove('is-ko');
          }, 550);
          selected = null;
        }
      });
      return t;
    }

    q.left.forEach(e => colL.append(makeTile(e, 'L')));
    q.right.forEach(e => colR.append(makeTile(e, 'R')));
    grid.append(colL, colR);
    body.append(grid);
    $('#btn-skip').hidden = true;
  }

  /* ------------------------------------------------------ correction */

  function onCheck() {
    if (!S) return;

    if (S.phase === 'intro') { advance(); return; }
    if (S.phase === 'next') { advance(); return; }
    if (!S.ready) return;

    const q = S.queue[S.idx];
    let verdict = 'wrong';

    if (q.type === 'match') {
      verdict = S.answer && S.answer.matched ? (S.answer.missed ? 'accent' : 'exact') : 'wrong';
    } else if (q.options) {
      verdict = S.answer && S.answer.correct ? 'exact' : 'wrong';
      // On colorie les propositions.
      const opts = [...S.optionBox.querySelectorAll('.opt')];
      opts.forEach((b, i) => {
        b.disabled = true;
        b.classList.remove('is-picked');
        if (q.options[i].correct) b.classList.add('is-right');
        else if (q.options[i] === S.answer) b.classList.add('is-wrong');
      });
    } else {
      verdict = Ex.grade(S.answer || '', q.solution);
    }

    const ok = verdict !== 'wrong';
    showFeedback(verdict, q);

    if (ok) {
      S.correct++;
      Sfx.right();
    } else if (registerWrong(q)) {
      return; // plus de vies : la session s'arrête là
    }

    toNextPhase();
  }

  /**
   * Enregistre un échec : son, secousse, perte d'une vie, et remise de
   * l'exercice en fin de file pour une seconde chance. Passer un exercice
   * suit le même chemin — sinon le bouton « Passer » contournerait les vies —
   * mais sans remise en file : l'apprenant a dit ne pas savoir, on lui a
   * montré la réponse, le mot ira dans la liste « à revoir ».
   * @returns {boolean} vrai si la session s'arrête faute de vies
   */
  function registerWrong(q, requeue = true) {
    Sfx.wrong();
    S.mistakes.push(q);
    const body = $('#lesson-body');
    body.classList.add('shake');
    setTimeout(() => body.classList.remove('shake'), 380);
    if (requeue) S.queue.push(q);
    if (!S.review && !Store.settings.infinite) {
      const left = Store.loseHeart();
      updateHead();
      if (left <= 0) { setTimeout(noHearts, 900); return true; }
    }
    return false;
  }

  function toNextPhase() {
    S.phase = 'next';
    $('#btn-skip').hidden = true;
    const check = $('#btn-check');
    check.textContent = 'Continuer';
    check.disabled = false;
  }

  function showFeedback(verdict, q) {
    const foot = $('#lesson-foot');
    const head = $('#feedback-head');
    const bodyFb = $('#feedback-body');
    bodyFb.textContent = '';
    $('#feedback').hidden = false;

    const solution = q.solution || (q.item && q.item.w) || '';
    const pron = (q.item && q.item.p) || '';

    if (verdict === 'exact') {
      foot.classList.add('is-right');
      head.textContent = Ex.pick(['Baax na !', 'Waaw, parfait !', 'Bravo !', 'Rafet na !']);
      if (solution && q.type !== 'match') {
        const line = el('div');
        line.append(el('b', 'sol', solution));
        if (pron) line.append(el('span', 'fb-pron', '  [ ' + pron + ' ]'));
        bodyFb.append(line);
      }
    } else if (verdict === 'accent') {
      foot.classList.add('is-right');
      head.textContent = 'Presque ! Attention à l\'écriture';
      if (q.type === 'match') {
        bodyFb.append(document.createTextNode('Toutes les paires sont trouvées, mais il y a eu des essais.'));
      } else {
        const line = el('div');
        line.append(document.createTextNode('On écrit : '), el('b', 'sol', solution));
        if (pron) line.append(el('span', 'fb-pron', '  [ ' + pron + ' ]'));
        bodyFb.append(line);
      }
    } else {
      foot.classList.add('is-wrong');
      head.textContent = 'Pas tout à fait';
      const line = el('div');
      line.append(document.createTextNode('Réponse : '), el('b', 'sol', solution));
      if (pron) line.append(el('span', 'fb-pron', '  [ ' + pron + ' ]'));
      bodyFb.append(line);
      if (q.item && q.item.f && q.type !== 'mc-wf') {
        bodyFb.append(el('div', null, '→ ' + q.item.f));
      }
    }

    if (q.item && q.item.n) bodyFb.append(el('div', 'fb-pron', q.item.n));

    if (solution && Store.settings.autoplay) {
      setTimeout(() => Speech.speak(solution, { rate: Store.settings.rate }), 380);
    }
  }

  function advance() {
    S.idx++;
    renderCurrent();
  }

  /* -------------------------------------------------------- plus de vies */

  function noHearts() {
    show('lesson');
    S = S || { queue: [], idx: 0, correct: 0, mistakes: [] };
    S.phase = 'over';
    const body = $('#lesson-body');
    body.textContent = '';
    const box = el('div', 'done');
    box.append(el('div', 'd-emoji', '💔'));
    box.append(el('h2', null, 'Plus de vies'));
    const min = Math.ceil(Store.nextHeartIn() / 60000);
    box.append(el('p', null,
      (min > 0 ? `Une vie revient dans ${min} minute${min > 1 ? 's' : ''}. ` : '')
      + 'Tu peux aussi terminer une révision : elle ne coûte aucune vie et te les rend toutes.'));

    const actions = el('div', 'speak-row');
    actions.style.justifyContent = 'center';
    const b1 = el('button', 'btn btn-primary', 'Réviser pour regagner mes vies');
    b1.addEventListener('click', startReview);
    const b2 = el('button', 'btn btn-ghost', 'Retour à l\'accueil');
    b2.addEventListener('click', quitLesson);
    actions.append(b1, b2);
    box.append(actions);
    body.append(box);

    $('#feedback').hidden = true;
    $('#lesson-foot').classList.remove('is-right', 'is-wrong');
    $('#btn-skip').hidden = true;
    $('#btn-check').hidden = true;
    Sfx.fail();
  }

  /* ------------------------------------------------------------- fin de leçon */

  // Part de bonnes réponses exigée pour valider une leçon. Sans ce seuil, on
  // pourrait tout passer et décrocher la couronne malgré 10 % de réussite.
  const PASS = 60;

  function finish() {
    const total = S.correct + S.mistakes.length;
    const perfect = S.mistakes.length === 0;
    const pct = total ? Math.round((S.correct / total) * 100) : 100;
    const passed = pct >= PASS;

    const xp = S.correct * 2 + (passed ? (S.review ? 5 : 10) : 0) + (perfect ? 5 : 0);
    Store.addXp(xp);
    let crowns = 0;
    let refilled = false;
    if (S.review) {
      // Une révision réussie rend toutes les vies.
      if (passed) {
        refilled = Store.hearts < Store.MAX_HEARTS && !Store.settings.infinite;
        Store.refillHearts();
      }
    } else if (passed) {
      crowns = Store.completeLesson(S.lesson.id);
    }

    const body = $('#lesson-body');
    body.textContent = '';
    $('#lesson-progress').style.width = '100%';

    const box = el('div', 'done');
    box.append(el('div', 'd-emoji', !passed ? '🤔' : perfect ? '🏆' : '🎉'));
    box.append(el('h2', null,
      !passed ? 'Presque !' : perfect ? 'Leçon parfaite !' : 'Leçon terminée !'));
    box.append(el('p', null,
      !passed ? `Il faut ${PASS} % de bonnes réponses pour valider la leçon. Reprends-la, les mots ci-dessous d'abord.`
      : perfect ? 'Aucune erreur, jërëjëf lool !'
      : 'Les mots ratés reviendront dans tes révisions.'));

    const stats = el('div', 'done-stats');
    const mk = (v, l) => { const d = el('div', 'done-stat'); d.append(el('b', null, v), el('span', null, l)); return d; };
    stats.append(mk('+' + xp, 'XP'));
    stats.append(mk(pct + '%', 'Réussite'));
    if (!S.review) stats.append(mk('●'.repeat(crowns) || '—', 'Couronnes'));
    box.append(stats);
    if (refilled) box.append(el('p', null, '❤️ Tes vies sont revenues au complet.'));

    if (S.mistakes.length) {
      box.append(el('h3', 'sec-title', 'À revoir'));
      const seen = new Set();
      S.mistakes.forEach(q => {
        const it = q.item;
        if (!it || seen.has(it.w)) return;
        seen.add(it.w);
        const row = el('button', 'lex-item');
        const main = el('div', 'li-main');
        main.append(el('div', 'li-w', it.w), el('div', 'li-p', it.p), el('div', 'li-f', it.f));
        row.append(main, el('span', 'li-play', '🔊'));
        row.addEventListener('click', () => Speech.speak(it.w, { rate: Store.settings.rate }));
        box.append(row);
      });
    }

    const actions = el('div', 'speak-row');
    actions.style.justifyContent = 'center';
    actions.style.marginTop = '20px';
    const again = el('button', passed ? 'btn btn-blue' : 'btn btn-primary', 'Refaire');
    again.addEventListener('click', () => {
      if (S.review) startReview();
      else startLesson(S.lesson, S.unit);
    });
    const home = el('button', passed ? 'btn btn-primary' : 'btn btn-ghost', 'Continuer');
    home.addEventListener('click', quitLesson);
    actions.append(again, home);
    box.append(actions);

    body.append(box);
    $('#feedback').hidden = true;
    $('#lesson-foot').classList.remove('is-right', 'is-wrong');
    $('#btn-skip').hidden = true;
    $('#btn-check').hidden = true;

    if (passed) {
      Sfx.win();
      Confetti.fire(perfect ? 150 : 90);
    } else {
      Sfx.fail();
    }
  }

  function quitLesson() {
    Confetti.stop();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    S = null;
    $('#btn-check').hidden = false;
    renderStats();
    renderPath();
    renderProfile();
    show('home');
  }

  /* ═══════════════════════════════════ liaisons ═════════════════════════ */

  function bind() {
    document.querySelectorAll('.nav-btn').forEach(b =>
      b.addEventListener('click', () => {
        const name = b.dataset.screen;
        if (name === 'home') { renderStats(); renderPath(); }
        if (name === 'profile') { renderProfile(); applySettings(); }
        show(name);
      }));

    $('#btn-check').addEventListener('click', onCheck);

    $('#btn-skip').addEventListener('click', () => {
      if (!S || S.phase !== 'answer') return;
      const q = S.queue[S.idx];
      showFeedback('wrong', q);
      if (registerWrong(q, false)) return;
      toNextPhase();
    });

    $('#btn-quit').addEventListener('click', () => {
      if (!S || S.phase === 'over' || S.idx >= S.queue.length) { quitLesson(); return; }
      if (confirm('Quitter la leçon ? Ta progression dans cette leçon sera perdue.')) quitLesson();
    });

    $('#btn-quick').addEventListener('click', startReview);

    $('#lex-search').addEventListener('input', e => renderLexicon(e.target.value));

    // Raccourcis clavier : 1-4 pour choisir, Entrée pour valider.
    document.addEventListener('keydown', e => {
      if (!$('#screen-lesson').classList.contains('is-active')) return;
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
      if (e.key === 'Enter') { e.preventDefault(); onCheck(); return; }
      if (/^[1-4]$/.test(e.key) && S && S.optionBox && S.phase === 'answer') {
        const btn = S.optionBox.querySelectorAll('.opt')[Number(e.key) - 1];
        if (btn) btn.click();
      }
    });

    // Réglages
    const on = (id, fn) => $(id).addEventListener('change', fn);
    on('#set-sound', e => { Store.setSetting('sound', e.target.checked); Sfx.setEnabled(e.target.checked); });
    on('#set-autoplay', e => Store.setSetting('autoplay', e.target.checked));
    on('#set-infinite', e => { Store.setSetting('infinite', e.target.checked); renderStats(); });
    $('#set-rate').addEventListener('input', e => {
      Store.setSetting('rate', Number(e.target.value));
      $('#rate-val').textContent = e.target.value.replace('.', ',');
    });
    $('#set-target').addEventListener('input', e => {
      Store.setSetting('target', Number(e.target.value));
      $('#target-val').textContent = e.target.value;
      renderStats();
    });

    $('#btn-reset').addEventListener('click', () => {
      if (!confirm('Effacer toute ta progression ? Cette action est définitive.')) return;
      Store.reset();
      applySettings();
      renderStats(); renderPath(); renderProfile(); renderLexicon($('#lex-search').value);
      toast('Progression effacée.');
    });

    // La lecture vocale a besoin d'une première interaction sur certains navigateurs.
    window.addEventListener('pointerdown', function warm() {
      if ('speechSynthesis' in window) speechSynthesis.getVoices();
      window.removeEventListener('pointerdown', warm);
    }, { once: true });
  }

  /* ═══════════════════════════════════ démarrage ════════════════════════ */

  function init() {
    Store.init();
    applySettings();
    renderStats();
    renderPath();
    renderLexicon();
    renderGuide();
    renderProfile();
    bind();
    if (!Speech.supported) {
      toast('Ton navigateur ne propose pas de lecture vocale : appuie-toi sur la prononciation écrite.');
    }
  }

  // `current` expose l'exercice affiché : pratique pour inspecter l'état
  // depuis la console du navigateur.
  return { init, startReview, current: () => (S ? S.queue[S.idx] : null) };
})();

document.addEventListener('DOMContentLoaded', App.init);
