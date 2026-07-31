/* ===== Jàng Wolof — contenu pédagogique =====
 * Chaque entrée :
 *   wo   — écriture wolof officielle (orthographe CLAD)
 *   fr   — traduction française
 *   phon — guide de prononciation traditionnelle, lisible « à la française »
 *          (voyelles doublées = longues ; kh = guttural comme la jota)
 *   tts  — texte optimisé pour la synthèse vocale, pour que la voix
 *          s'approche au mieux de la prononciation wolof réelle
 *   alt  — autres réponses acceptées à l'écrit (facultatif)
 */

/* Configuration de la langue cible (le moteur js/app.js est partagé
 * entre les versions wolof et brésilienne). */
const APP_CONFIG = {
  storageKey: "jang-wolof-v2",
  legacyKey: "jang-wolof-progress",
  langName: "wolof",
  ttsSpeakTarget: false, // pas de voix wolof : on lit le guide tts avec une voix française
  ttsLang: "fr-FR",
  specialChars: ["à", "é", "ë", "ó", "ñ", "Ñ"],
  praise: ["Baax na ! (C'est bien !)", "Excellent !", "Waaw, c'est ça !", "Bravo !"]
};

/* Fausses orthographes : transformations qui fabriquent les pièges
 * de l'exercice « Choisis la bonne orthographe ». */
const SPELLING_SWAPS = [
  [/ë/g, "e"], [/é/g, "e"], [/à/g, "a"], [/ó/g, "o"],
  [/ñ/g, "gn"], [/ñ/g, "n"], [/x/g, "kh"], [/j/g, "dj"],
  [/aa/g, "a"], [/ee/g, "e"], [/oo/g, "o"], [/uu/g, "u"],
  [/kk/g, "k"], [/tt/g, "t"], [/nn/g, "n"], [/gg/g, "g"], [/mm/g, "m"],
  [/w/g, "ou"], [/u/g, "ou"], [/c/g, "tch"]
];

const UNITS = [
  {
    id: "salutations",
    title: "Salutations",
    subtitle: "Dire bonjour et prendre des nouvelles",
    emoji: "👋",
    color: "#58cc02",
    items: [
      { wo: "Salaam aleekum", fr: "Bonjour (que la paix soit sur toi)", phon: "sa-laam a-léé-koum", tts: "salam alékoum", alt: ["Salam aleikum"] },
      { wo: "Na nga def ?", fr: "Comment vas-tu ?", phon: "na-nga def", tts: "nanga def", alt: ["Nanga def ?"] },
      { wo: "Maa ngi fi rekk", fr: "Je vais bien", phon: "maa-ngui fi rèkk", tts: "mangui fi rèk", alt: ["Mangi fi rekk"] },
      { wo: "Jërëjëf", fr: "Merci", phon: "djeu-reu-djeuf", tts: "djeureudjeuf" },
      { wo: "Ba beneen", fr: "Au revoir (à la prochaine fois)", phon: "ba bé-néén", tts: "ba bénène", alt: ["Ba beneen yoon"] },
      { wo: "Jàmm nga fanaane", fr: "Bonne nuit (as-tu passé la nuit en paix)", phon: "djamm nga fa-naa-né", tts: "djame nga fanané" },
      { wo: "Waaw", fr: "Oui", phon: "waaw", tts: "ouaou" },
      { wo: "Déedéet", fr: "Non", phon: "déé-déét", tts: "dédéte" },
      { wo: "Baal ma", fr: "Pardon / Excuse-moi", phon: "baal ma", tts: "bal ma" }
    ]
  },
  {
    id: "presentation",
    title: "Se présenter",
    subtitle: "Nom, origine et rencontres",
    emoji: "🙋",
    color: "#1cb0f6",
    /* Découpage des leçons pensé pour que chaque question soit apprise
     * AVEC sa réponse dans la même leçon. */
    split: [3, 4, 2],
    items: [
      { wo: "Naka nga tudd ?", fr: "Comment t'appelles-tu ?", phon: "na-ka nga toudd", tts: "naka nga toude", alt: ["Noo tudd ?"] },
      { wo: "Maa ngi tudd Awa", fr: "Je m'appelle Awa", phon: "maa-ngui toudd A-wa", tts: "mangui toude awa" },
      { wo: "Xarit", fr: "Ami / Amie", phon: "kha-rit (kh guttural)", tts: "rarite" },
      { wo: "Fan nga dëkk ?", fr: "Où habites-tu ?", phon: "fan nga deukk", tts: "fane nga deuk" },
      { wo: "Dakar laa dëkk", fr: "J'habite à Dakar", phon: "da-kar laa deukk", tts: "dakar la deuk" },
      { wo: "Dégg nga wolof ?", fr: "Comprends-tu le wolof ?", phon: "dégg nga wo-lof", tts: "dègue nga wolof" },
      { wo: "Tuuti rekk", fr: "Un petit peu seulement", phon: "tou-ti rèkk", tts: "touti rèk" },
      { wo: "Fan nga joge ?", fr: "D'où viens-tu ?", phon: "fan nga djo-gé", tts: "fane nga djogué" },
      { wo: "Senegaal laa joge", fr: "Je viens du Sénégal", phon: "sé-né-gaal laa djo-gé", tts: "sénégal la djogué" }
    ]
  },
  {
    id: "nombres",
    title: "Les nombres",
    subtitle: "Compter de 1 à 10",
    emoji: "🔢",
    color: "#ce82ff",
    items: [
      { wo: "Benn", fr: "Un (1)", phon: "bènn", tts: "bène" },
      { wo: "Ñaar", fr: "Deux (2)", phon: "gnaar", tts: "gnare" },
      { wo: "Ñett", fr: "Trois (3)", phon: "gnètt", tts: "gnète" },
      { wo: "Ñeent", fr: "Quatre (4)", phon: "gnéént", tts: "gnènte" },
      { wo: "Juróom", fr: "Cinq (5)", phon: "djou-róom", tts: "djourome" },
      { wo: "Juróom benn", fr: "Six (6)", phon: "djou-róom bènn", tts: "djourome bène" },
      { wo: "Juróom ñaar", fr: "Sept (7)", phon: "djou-róom gnaar", tts: "djourome gnare" },
      { wo: "Juróom ñett", fr: "Huit (8)", phon: "djou-róom gnètt", tts: "djourome gnète" },
      { wo: "Juróom ñeent", fr: "Neuf (9)", phon: "djou-róom gnéént", tts: "djourome gnènte" },
      { wo: "Fukk", fr: "Dix (10)", phon: "foukk", tts: "fouke" }
    ]
  },
  {
    id: "famille",
    title: "La famille",
    subtitle: "Parler des siens",
    emoji: "👪",
    color: "#ff9600",
    items: [
      { wo: "Baay", fr: "Papa / Père", phon: "baay", tts: "baille" },
      { wo: "Yaay", fr: "Maman / Mère", phon: "yaay", tts: "yaille" },
      { wo: "Mag", fr: "Grand frère ou grande sœur (aîné)", phon: "mag", tts: "mague" },
      { wo: "Rakk", fr: "Petit frère ou petite sœur (cadet)", phon: "rakk", tts: "rake" },
      { wo: "Doom", fr: "Enfant (fils ou fille)", phon: "dóom", tts: "dome" },
      { wo: "Maam", fr: "Grand-père ou grand-mère", phon: "maam", tts: "mame" },
      { wo: "Jabar", fr: "Épouse", phon: "dja-bar", tts: "djabar" },
      { wo: "Jëkkër", fr: "Mari", phon: "djeu-kkeur", tts: "djeukeur" },
      { wo: "Sama waa kër", fr: "Ma famille (les gens de ma maison)", phon: "sa-ma waa keur", tts: "sama oua keur" }
    ]
  },
  {
    id: "nourriture",
    title: "La nourriture",
    subtitle: "Manger et boire",
    emoji: "🍚",
    color: "#ff4b4b",
    items: [
      { wo: "Ndox", fr: "Eau", phon: "n-dokh (kh guttural)", tts: "ndor" },
      { wo: "Ceeb", fr: "Riz", phon: "tchééb", tts: "tchèbe" },
      { wo: "Ceebu jën", fr: "Riz au poisson (plat national)", phon: "tchéé-bou djeun", tts: "tchèbou djeune" },
      { wo: "Jën", fr: "Poisson", phon: "djeun", tts: "djeune" },
      { wo: "Mburu", fr: "Pain", phon: "m-bou-rou", tts: "mbourou" },
      { wo: "Meew", fr: "Lait", phon: "mééw", tts: "méou" },
      { wo: "Attaaya", fr: "Thé (à la menthe)", phon: "at-taa-ya", tts: "attaya" },
      { wo: "Dama xiif", fr: "J'ai faim", phon: "da-ma khiif (kh guttural)", tts: "dama riif" },
      { wo: "Dama mar", fr: "J'ai soif", phon: "da-ma mar", tts: "dama mar" },
      { wo: "Neex na !", fr: "C'est délicieux !", phon: "néékh na (kh guttural)", tts: "nér na" }
    ]
  },
  {
    id: "verbes",
    title: "Verbes du quotidien",
    subtitle: "Agir et se déplacer",
    emoji: "🏃",
    color: "#2b70c9",
    items: [
      { wo: "Dem", fr: "Aller / Partir", phon: "dèm", tts: "dème" },
      { wo: "Ñëw", fr: "Venir", phon: "gneuw", tts: "gneou" },
      { wo: "Lekk", fr: "Manger", phon: "lèkk", tts: "lèke" },
      { wo: "Naan", fr: "Boire", phon: "naan", tts: "nane" },
      { wo: "Nelaw", fr: "Dormir", phon: "né-law", tts: "nélaou" },
      { wo: "Liggéey", fr: "Travailler", phon: "lig-guééy", tts: "liguèye" },
      { wo: "Jàng", fr: "Apprendre / Étudier", phon: "djang", tts: "djangue" },
      { wo: "Wax", fr: "Parler / Dire", phon: "wakh (kh guttural)", tts: "ouar" },
      { wo: "Bëgg", fr: "Vouloir / Aimer", phon: "beugg", tts: "beugue" },
      { wo: "Maa ngi dem", fr: "Je m'en vais", phon: "maa-ngui dèm", tts: "mangui dème" }
    ]
  },
  {
    id: "phrases",
    title: "Phrases utiles",
    subtitle: "Se débrouiller partout",
    emoji: "💬",
    color: "#00cd9c",
    items: [
      { wo: "Ñaata la ?", fr: "C'est combien ?", phon: "gnaa-ta la", tts: "gnata la" },
      { wo: "Dafa seer !", fr: "C'est cher !", phon: "da-fa séér", tts: "dafa sère" },
      { wo: "Wàññi ko tuuti", fr: "Baisse un peu le prix", phon: "wa-gni ko tou-ti", tts: "ouagni ko touti" },
      { wo: "Fan la ... nekk ?", fr: "Où se trouve ... ?", phon: "fan la ... nèkk", tts: "fane la nèk" },
      { wo: "Loolu lan la ?", fr: "Qu'est-ce que c'est ?", phon: "lóo-lou lan la", tts: "loolou lane la" },
      { wo: "Amul solo", fr: "De rien / Pas de problème", phon: "a-moul so-lo", tts: "amoul solo" },
      { wo: "Ndank ndank", fr: "Doucement / Petit à petit", phon: "n-dank n-dank", tts: "ndanke ndanke" },
      { wo: "Dëgg la", fr: "C'est vrai", phon: "deugg la", tts: "deugue la" },
      { wo: "Xamuma", fr: "Je ne sais pas", phon: "kha-mou-ma (kh guttural)", tts: "ramouma" },
      { wo: "Jàmm rekk", fr: "La paix seulement (tout va bien)", phon: "djamm rèkk", tts: "djame rèk" }
    ]
  }
];

/* Règles de lecture de l'orthographe wolof traditionnelle (CLAD), affichées
 * sur les cartes de découverte quand la lettre apparaît dans le mot. */
const LETTER_NOTES = [
  [/x/, "le « x » se prononce comme un « kh » guttural, au fond de la gorge (comme la jota espagnole)"],
  [/j/, "le « j » se prononce « dj », comme dans « Djolof »"],
  [/c/, "le « c » se prononce « tch »"],
  [/ñ/, "le « ñ » se prononce « gn », comme dans « igname »"],
  [/ë/, "le « ë » se prononce comme le « e » de « je »"],
  [/u/, "le « u » se prononce toujours « ou »"],
  [/(aa|ee|éé|óo|oo|uu)/, "les voyelles doublées se prononcent longues, en les étirant"],
  [/(kk|tt|pp|cc|gg|mm|nn|ww|ll|ññ)/, "les consonnes doublées se prononcent appuyées, avec force"]
];

/* Mots wolof supplémentaires servant de pièges dans les banques de mots. */
const DISTRACTOR_WORDS = [
  "teranga", "kaay", "leegi", "tey", "suba", "guddi", "bés", "réew",
  "kër", "muus", "fas", "nag", "xale", "góor", "jigéen", "loxo", "bët"
];

/* Nombre de leçons par unité (les mots de l'unité sont répartis entre elles). */
const LESSONS_PER_UNIT = 3;

/* ===== Système de points et de rangs (façon Solo Leveling) ===== */

/* Points gagnés par bonne réponse, avant bonus de combo. */
const XP_PER_CORRECT = 10;

/* Bonus ajouté par niveau de combo : à x combos d'affilée, chaque bonne
 * réponse rapporte XP_PER_CORRECT + COMBO_BONUS(combo). */
function COMBO_BONUS(combo) {
  if (combo >= 10) return 20;
  if (combo >= 5) return 10;
  if (combo >= 3) return 5;
  return 0;
}

/* Bonus de fin de leçon. */
const LESSON_BONUS = 30;
const PERFECT_BONUS = 50; // leçon sans aucune faute

/* Rangs de chasseur, du plus bas au plus haut. */
const RANKS = [
  { key: "E",  name: "Chasseur de rang E", min: 0,     color: "#9ca3af" },
  { key: "D",  name: "Chasseur de rang D", min: 400,   color: "#4ade80" },
  { key: "C",  name: "Chasseur de rang C", min: 1200,  color: "#38bdf8" },
  { key: "B",  name: "Chasseur de rang B", min: 2800,  color: "#a78bfa" },
  { key: "A",  name: "Chasseur de rang A", min: 5500,  color: "#f472b6" },
  { key: "S",  name: "Chasseur de rang S", min: 10000, color: "#facc15" },
  { key: "SS", name: "Monarque du Wolof",  min: 18000, color: "#f97316" }
];

/* Avatars proposés à la création de compte. */
const AVATARS = ["🦁", "🐆", "🦅", "🐘", "🦂", "🐍", "🌊", "🔥", "🌙", "⚔️", "🛡️", "👑"];

/* ===== Mode apprentissage en chaîne ===== */

/* Nombre de bonnes réponses d'affilée nécessaires pour maîtriser un mot :
 * une erreur remet son compteur à zéro. */
const MASTERY_TARGET = 2;

/* ===== Examens de passage ===== */

const EXAM_QUESTIONS = 12; // questions par examen
const EXAM_HEARTS = 3;     // erreurs autorisées avant l'échec
const EXAM_BONUS = 60;     // points bonus en cas de réussite

/* ===== Mode conversation ===== */

const CONVO_BONUS = 40; // points bonus quand un dialogue est terminé

/* Prénoms et contextes tirés au sort pour chaque conversation. */
const NPC_NAMES = ["Moussa", "Awa", "Fatou", "Ibrahima", "Astou", "Cheikh", "Aminata", "Ousmane"];
const CONVO_INTROS = [
  "Tu croises {name} dans une rue de Dakar.",
  "{name} t'aborde au marché Sandaga.",
  "{name} t'appelle au téléphone.",
  "Tu retrouves {name} devant la boutique.",
  "{name} t'accueille chez sa famille.",
  "Sur la plage de Yoff, {name} vient te parler."
];

/* Briques de dialogue : le générateur en tire au sort pour composer une
 * conversation différente à chaque fois.
 *  - req : unité dont les leçons doivent être terminées (mots appris) ;
 *  - tag "greet"/"bye" : position imposée (début / fin de dialogue) ;
 *  - un bloc peut enchaîner plusieurs tours (mini-scène) ;
 *  - quand plusieurs réponses sont possibles, l'une est tirée au sort. */
const CONVO_BLOCKS = [
  { req: "salutations", tag: "greet", turns: [
    { npc: { wo: "Salaam aleekum !", fr: "Bonjour ! (que la paix soit sur toi)" },
      replies: [{ wo: "Maaleekum salaam", fr: "Et sur toi la paix", task: "Rends le salut" }] }
  ]},
  { req: "salutations", tag: "greet", turns: [
    { npc: { wo: "Jàmm nga fanaane", fr: "Bonne nuit passée ? (salut du matin)" },
      replies: [{ wo: "Jàmm rekk", fr: "La paix seulement", task: "Réponds : la paix seulement" }] }
  ]},
  { req: "salutations", turns: [
    { npc: { wo: "Na nga def ?", fr: "Comment vas-tu ?" },
      replies: [{ wo: "Maa ngi fi rekk", fr: "Je vais bien", task: "Réponds que tu vas bien" }] }
  ]},
  { req: "salutations", tag: "bye", turns: [
    { npc: { wo: "Jërëjëf. Ba beneen !", fr: "Merci. À la prochaine !" },
      replies: [{ wo: "Jàmm rekk. Ba beneen !", fr: "La paix seulement. À la prochaine !", task: "Souhaite la paix et dis au revoir" }] }
  ]},
  { req: "salutations", tag: "bye", turns: [
    { npc: { wo: "Ba beneen !", fr: "À la prochaine !" },
      replies: [{ wo: "Jàmm rekk", fr: "La paix seulement", task: "Réponds : la paix seulement" }] }
  ]},
  { req: "presentation", turns: [
    { npc: { wo: "Naka nga tudd ?", fr: "Comment t'appelles-tu ?" },
      replies: [{ wo: "Maa ngi tudd Moussa", fr: "Je m'appelle Moussa", task: "Dis que tu t'appelles Moussa" }] }
  ]},
  { req: "presentation", turns: [
    { npc: { wo: "Fan nga dëkk ?", fr: "Où habites-tu ?" },
      replies: [{ wo: "Dakar laa dëkk", fr: "J'habite à Dakar", task: "Réponds que tu habites à Dakar" }] }
  ]},
  { req: "presentation", turns: [
    { npc: { wo: "Fan nga joge ?", fr: "D'où viens-tu ?" },
      replies: [{ wo: "Senegaal laa joge", fr: "Je viens du Sénégal", task: "Réponds que tu viens du Sénégal" }] }
  ]},
  { req: "presentation", turns: [
    { npc: { wo: "Dégg nga wolof ?", fr: "Comprends-tu le wolof ?" },
      replies: [
        { wo: "Waaw, tuuti rekk", fr: "Oui, un petit peu seulement", task: "Réponds : oui, un petit peu seulement" },
        { wo: "Waaw", fr: "Oui", task: "Réponds simplement oui" }
      ] }
  ]},
  { req: "famille", turns: [
    { npc: { wo: "Kii kan la ?", fr: "Qui est-ce ?" },
      replies: [
        { wo: "Sama baay la", fr: "C'est mon père", task: "Réponds : c'est ton père" },
        { wo: "Sama yaay la", fr: "C'est ma mère", task: "Réponds : c'est ta mère" },
        { wo: "Sama rakk la", fr: "C'est mon petit frère", task: "Réponds : c'est ton petit frère" },
        { wo: "Sama xarit la", fr: "C'est mon ami", task: "Réponds : c'est ton ami" }
      ] }
  ]},
  { req: "famille", turns: [
    { npc: { wo: "Am nga doom ?", fr: "As-tu des enfants ?" },
      replies: [
        { wo: "Waaw", fr: "Oui", task: "Réponds oui" },
        { wo: "Déedéet", fr: "Non", task: "Réponds non" }
      ] }
  ]},
  { req: "nourriture", turns: [
    { npc: { wo: "Kaay lekk !", fr: "Viens manger !" },
      replies: [{ wo: "Jërëjëf, dama xiif !", fr: "Merci, j'ai faim !", task: "Remercie et dis que tu as faim" }] },
    { npc: { wo: "Ceeb bi neex na ?", fr: "Le riz est bon ?" },
      replies: [{ wo: "Waaw, neex na !", fr: "Oui, c'est délicieux !", task: "Réponds que oui, c'est délicieux" }] }
  ]},
  { req: "nourriture", turns: [
    { npc: { wo: "Bëgg nga ndox ?", fr: "Veux-tu de l'eau ?" },
      replies: [{ wo: "Waaw, dama mar", fr: "Oui, j'ai soif", task: "Réponds que oui, tu as soif" }] },
    { npc: { wo: "Am, naanal !", fr: "Tiens, bois !" },
      replies: [{ wo: "Jërëjëf !", fr: "Merci !", task: "Remercie" }] }
  ]},
  { req: "verbes", turns: [
    { npc: { wo: "Loo bëgg ?", fr: "Que veux-tu ?" },
      replies: [
        { wo: "Dama bëgg lekk", fr: "Je veux manger", task: "Dis que tu veux manger" },
        { wo: "Dama bëgg naan", fr: "Je veux boire", task: "Dis que tu veux boire" },
        { wo: "Dama bëgg nelaw", fr: "Je veux dormir", task: "Dis que tu veux dormir" }
      ] }
  ]},
  { req: "verbes", turns: [
    { npc: { wo: "Fan nga dem ?", fr: "Où vas-tu ?" },
      replies: [{ wo: "Dakar laa dem", fr: "Je vais à Dakar", task: "Réponds que tu vas à Dakar" }] }
  ]},
  { req: "phrases", turns: [
    { npc: { wo: "Loo bëgg ?", fr: "Que veux-tu ?" },
      replies: [{ wo: "Dama bëgg ceebu jën", fr: "Je veux du riz au poisson", task: "Dis que tu veux du riz au poisson" }] },
    { npc: { wo: "Am na !", fr: "J'en ai !" },
      replies: [{ wo: "Ñaata la ?", fr: "C'est combien ?", task: "Demande le prix" }] },
    { npc: { wo: "Juróom benn", fr: "Six (cents francs)" },
      replies: [{ wo: "Dafa seer ! Wàññi ko tuuti", fr: "C'est cher ! Baisse un peu le prix", task: "Dis que c'est cher et fais baisser le prix" }] },
    { npc: { wo: "Baax na, jël ko", fr: "D'accord, prends-le" },
      replies: [{ wo: "Jërëjëf ! Ba beneen", fr: "Merci ! À la prochaine", task: "Remercie et dis au revoir" }] }
  ]},
  { req: "phrases", turns: [
    { npc: { wo: "Loolu lan la ?", fr: "Qu'est-ce que c'est ?" },
      replies: [
        { wo: "Ceeb la", fr: "C'est du riz", task: "Réponds : c'est du riz" },
        { wo: "Ndox la", fr: "C'est de l'eau", task: "Réponds : c'est de l'eau" },
        { wo: "Mburu la", fr: "C'est du pain", task: "Réponds : c'est du pain" }
      ] }
  ]},
  { req: "phrases", turns: [
    { npc: { wo: "Baal ma !", fr: "Pardon !" },
      replies: [{ wo: "Amul solo", fr: "Pas de problème", task: "Réponds : pas de problème" }] }
  ]}
];
