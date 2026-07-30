/* ==========================================================================
   speech.js — lecture vocale du wolof, effets sonores, confettis
   --------------------------------------------------------------------------
   Aucune voix de synthèse ne parle wolof. On transcrit donc le wolof vers une
   graphie que la voix française de l'appareil sait lire, ce qui donne une
   approximation utilisable. La prononciation écrite (champ `p` du programme)
   reste la référence pour l'apprenant.
   ========================================================================== */

const Speech = (() => {
  let voice = null;
  let ready = false;

  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const all = speechSynthesis.getVoices();
    if (!all.length) return;
    // On privilégie une voix française : sa phonétique est la plus proche du wolof.
    voice =
      all.find(v => /^fr[-_]FR/i.test(v.lang)) ||
      all.find(v => /^fr/i.test(v.lang)) ||
      all.find(v => /^(sn|wo)/i.test(v.lang)) ||
      all[0] || null;
    ready = true;
  }

  if ('speechSynthesis' in window) {
    pickVoice();
    speechSynthesis.addEventListener('voiceschanged', pickVoice);
  }

  /* ------------------------------------------------- wolof → graphie « fr »
     Les voyelles propres au wolof (é, ó, à, ë) sont d'abord mises à l'abri
     sous forme de chiffres : aucune règle intermédiaire ne touche aux
     chiffres, on leur rend leur forme française à la toute fin. Sans cela,
     le « eu » issu de ë serait repris par la règle e → è.                  */
  // Chaque voyelle traduite par un digraphe français est mise à l'abri : sans
  // cela le « ou » de u serait repris par oo → ô, et le « eu » de ë par e → è.
  // Les voyelles longues du wolof s'écrivent doublées et donnent le même
  // digraphe que les brèves, d'où le même code pour les deux.
  const SAFE = [['é', '1', 'é'], ['ó', '2', 'o'], ['à', '3', 'a'], ['ë', '4', 'eu'], ['u', '5', 'ou']];
  const V = 'a3âè1oô245'; // toutes les voyelles, mises à l'abri comprises

  function toFrench(text) {
    let s = text.toLowerCase();

    // 1. mise à l'abri des voyelles wolof, doublées puis simples
    for (const [from, code] of SAFE) s = s.split(from + from).join(code).split(from).join(code);

    // 2. voyelles accentuées longues : ée et óo ne valent qu'un son tenu
    s = s.replace(/1e/g, '1').replace(/2o/g, '2');

    // 3. consonnes propres au wolof. Géminée et simple sont traitées par une
    //    seule expression : en deux passes, le c de « tch » et le j de « dj »
    //    seraient repris par la passe suivante (cc → tchtch, jj → ddj).
    s = s.replace(/ññ|ñ/g, 'gn');
    s = s.replace(/ŋŋ|ŋ/g, 'ng');
    s = s.replace(/xx|x/g, 'kh');
    s = s.replace(/qq|q/g, 'k');
    s = s.replace(/cc|c/g, 'tch');
    s = s.replace(/jj|j/g, 'dj');

    // 4. voyelles — les longues d'abord, sinon elles seraient traitées deux fois
    s = s.replace(/uu/g, 'ou').replace(/u/g, 'ou');
    s = s.replace(/ee/g, 'è').replace(/e/g, 'è');
    s = s.replace(/oo/g, 'ô');
    s = s.replace(/aa/g, 'â').replace(/ii/g, 'i');

    // 5. y en fin de syllabe : la voix française le rend mieux avec « ï »
    s = s.replace(new RegExp(`([${V}])y(?![${V}])`, 'g'), '$1ï');

    // 6. g doit rester dur : on l'écrit « gu » devant è, i, é et ë.
    //    Cette étape suit celle des voyelles, sinon le u de « gu » serait
    //    lui-même transformé en « ou ».
    s = s.replace(/g(?=[èi14])/g, 'gu');

    // 7. en français un s entre deux voyelles se lit /z/ et se tait en fin de
    //    mot : on le double dans les deux cas
    s = s.replace(new RegExp(`([${V}])s(?=[${V}])`, 'g'), '$1ss');
    s = s.replace(/s(?=\s|$)/g, 'ss');

    // 8. on rend leur forme française aux voyelles mises à l'abri
    for (const [, code, fr] of SAFE) s = s.split(code).join(fr);
    return s.trim();
  }

  /* ------------------------------------------------------------- prononcer */
  function speak(text, opts = {}) {
    if (!('speechSynthesis' in window) || !text) return false;
    try {
      speechSynthesis.cancel();
      if (!ready) pickVoice();
      const u = new SpeechSynthesisUtterance(toFrench(text));
      if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = 'fr-FR'; }
      const base = opts.rate || 0.85;
      u.rate = opts.slow ? Math.max(0.4, base - 0.3) : base;
      u.pitch = 1;
      if (opts.onend) {
        u.addEventListener('end', opts.onend);
        u.addEventListener('error', opts.onend);
      }
      speechSynthesis.speak(u);
      return true;
    } catch (_) {
      return false;
    }
  }

  return { speak, toFrench, supported: 'speechSynthesis' in window };
})();


/* ==========================================================================
   Sfx — petits sons de synthèse, aucun fichier audio à télécharger
   ========================================================================== */

const Sfx = (() => {
  let ctx = null;
  let enabled = true;

  function ac() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type = 'sine', vol = 0.16) {
    const a = ac();
    if (!a) return;
    const osc = a.createOscillator();
    const gain = a.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    const t = a.currentTime + start;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(a.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  return {
    setEnabled(v) { enabled = v; },
    right() { if (!enabled) return; tone(660, 0, 0.13, 'triangle'); tone(880, 0.09, 0.2, 'triangle'); },
    wrong() { if (!enabled) return; tone(200, 0, 0.22, 'sawtooth', 0.1); tone(150, 0.1, 0.26, 'sawtooth', 0.1); },
    tap() { if (!enabled) return; tone(520, 0, 0.05, 'sine', 0.07); },
    win() { if (!enabled) return; [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.14)); },
    fail() { if (!enabled) return; [400, 330, 260].forEach((f, i) => tone(f, i * 0.14, 0.3, 'sawtooth', 0.1)); },
  };
})();


/* ==========================================================================
   Confetti — animation de fin de leçon
   ========================================================================== */

const Confetti = (() => {
  const cv = document.getElementById('confetti');
  const ctx = cv.getContext('2d');
  let parts = [];
  let raf = null;

  function resize() {
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;
  }

  function fire(n = 110) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    resize();
    cv.classList.add('is-on');
    const colors = ['#58cc02', '#1cb0f6', '#ffc800', '#ce82ff', '#ff4b4b', '#2ec4b6'];
    parts = Array.from({ length: n }, () => ({
      x: Math.random() * cv.width,
      y: -20 - Math.random() * cv.height * 0.4,
      w: 6 + Math.random() * 7,
      h: 9 + Math.random() * 9,
      vy: 2.2 + Math.random() * 3.4,
      vx: -1.4 + Math.random() * 2.8,
      rot: Math.random() * Math.PI,
      vr: -0.12 + Math.random() * 0.24,
      c: colors[(Math.random() * colors.length) | 0],
    }));
    if (raf) cancelAnimationFrame(raf);
    loop();
  }

  function loop() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    let alive = 0;
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      if (p.y < cv.height + 30) alive++;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (alive > 0) {
      raf = requestAnimationFrame(loop);
    } else {
      stop();
    }
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    parts = [];
    ctx.clearRect(0, 0, cv.width, cv.height);
    cv.classList.remove('is-on');
  }

  window.addEventListener('resize', () => { if (raf) resize(); });

  return { fire, stop };
})();
