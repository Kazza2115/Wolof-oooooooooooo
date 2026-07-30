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
    items: [
      { wo: "Naka nga tudd ?", fr: "Comment t'appelles-tu ?", phon: "na-ka nga toudd", tts: "naka nga toude", alt: ["Noo tudd ?"] },
      { wo: "Maa ngi tudd Awa", fr: "Je m'appelle Awa", phon: "maa-ngui toudd A-wa", tts: "mangui toude awa" },
      { wo: "Fan nga dëkk ?", fr: "Où habites-tu ?", phon: "fan nga deukk", tts: "fane nga deuk" },
      { wo: "Dakar laa dëkk", fr: "J'habite à Dakar", phon: "da-kar laa deukk", tts: "dakar la deuk" },
      { wo: "Fan nga joge ?", fr: "D'où viens-tu ?", phon: "fan nga djo-gé", tts: "fane nga djogué" },
      { wo: "Senegaal laa joge", fr: "Je viens du Sénégal", phon: "sé-né-gaal laa djo-gé", tts: "sénégal la djogué" },
      { wo: "Dégg nga wolof ?", fr: "Comprends-tu le wolof ?", phon: "dégg nga wo-lof", tts: "dègue nga wolof" },
      { wo: "Tuuti rekk", fr: "Un petit peu seulement", phon: "tou-ti rèkk", tts: "touti rèk" },
      { wo: "Xarit", fr: "Ami / Amie", phon: "kha-rit (kh guttural)", tts: "rarite" }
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
