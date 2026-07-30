/* ===== Jàng Wolof — contenu pédagogique =====
 * Chaque entrée : wo (wolof), fr (français), phon (guide de prononciation),
 * alt (autres réponses acceptées à l'écrit, facultatif).
 */

const UNITS = [
  {
    id: "salutations",
    title: "Salutations",
    subtitle: "Dire bonjour et prendre des nouvelles",
    emoji: "👋",
    color: "#58cc02",
    items: [
      { wo: "Salaam aleekum", fr: "Bonjour (que la paix soit sur toi)", phon: "sa-laam a-lé-koum", alt: ["Salam aleikum"] },
      { wo: "Na nga def ?", fr: "Comment vas-tu ?", phon: "na n-ga def", alt: ["Nanga def ?"] },
      { wo: "Maa ngi fi rekk", fr: "Je vais bien", phon: "maan-gui fi rek", alt: ["Mangi fi rekk"] },
      { wo: "Jërëjëf", fr: "Merci", phon: "djeu-reu-djeuf" },
      { wo: "Ba beneen yoon", fr: "Au revoir (à la prochaine fois)", phon: "ba be-nène yone" },
      { wo: "Jàmm nga fanaane", fr: "Bonne nuit (as-tu passé la nuit en paix)", phon: "diam n-ga fa-naa-né" },
      { wo: "Waaw", fr: "Oui", phon: "waaw" },
      { wo: "Déedéet", fr: "Non", phon: "dé-dèt" },
      { wo: "Baal ma", fr: "Pardon / Excuse-moi", phon: "baal ma" }
    ]
  },
  {
    id: "presentation",
    title: "Se présenter",
    subtitle: "Nom, origine et rencontres",
    emoji: "🙋",
    color: "#1cb0f6",
    items: [
      { wo: "Naka nga tudd ?", fr: "Comment t'appelles-tu ?", phon: "na-ka n-ga toud", alt: ["Noo tudd ?"] },
      { wo: "Maa ngi tudd Awa", fr: "Je m'appelle Awa", phon: "maan-gui toud a-wa" },
      { wo: "Fan nga dëkk ?", fr: "Où habites-tu ?", phon: "fane n-ga deuk" },
      { wo: "Dakar laa dëkk", fr: "J'habite à Dakar", phon: "da-kar laa deuk" },
      { wo: "Fan nga joge ?", fr: "D'où viens-tu ?", phon: "fane n-ga djo-gué" },
      { wo: "Senegaal laa joge", fr: "Je viens du Sénégal", phon: "sé-né-gaal laa djo-gué" },
      { wo: "Dégg nga wolof ?", fr: "Comprends-tu le wolof ?", phon: "deug n-ga wo-lof" },
      { wo: "Tuuti rekk", fr: "Un petit peu seulement", phon: "tou-ti rek" },
      { wo: "Xarit", fr: "Ami / Amie", phon: "khar-it" }
    ]
  },
  {
    id: "nombres",
    title: "Les nombres",
    subtitle: "Compter de 1 à 10",
    emoji: "🔢",
    color: "#ce82ff",
    items: [
      { wo: "Benn", fr: "Un (1)", phon: "bène" },
      { wo: "Ñaar", fr: "Deux (2)", phon: "gnaar" },
      { wo: "Ñett", fr: "Trois (3)", phon: "gnètt" },
      { wo: "Ñeent", fr: "Quatre (4)", phon: "gnènte" },
      { wo: "Juróom", fr: "Cinq (5)", phon: "djou-rome" },
      { wo: "Juróom benn", fr: "Six (6)", phon: "djou-rome bène" },
      { wo: "Juróom ñaar", fr: "Sept (7)", phon: "djou-rome gnaar" },
      { wo: "Juróom ñett", fr: "Huit (8)", phon: "djou-rome gnètt" },
      { wo: "Juróom ñeent", fr: "Neuf (9)", phon: "djou-rome gnènte" },
      { wo: "Fukk", fr: "Dix (10)", phon: "fouk" }
    ]
  },
  {
    id: "famille",
    title: "La famille",
    subtitle: "Parler des siens",
    emoji: "👪",
    color: "#ff9600",
    items: [
      { wo: "Baay", fr: "Papa / Père", phon: "baay" },
      { wo: "Yaay", fr: "Maman / Mère", phon: "yaay" },
      { wo: "Mag", fr: "Grand frère ou grande sœur (aîné)", phon: "mag" },
      { wo: "Rakk", fr: "Petit frère ou petite sœur (cadet)", phon: "rak" },
      { wo: "Doom", fr: "Enfant (fils ou fille)", phon: "dome" },
      { wo: "Maam", fr: "Grand-père ou grand-mère", phon: "maam" },
      { wo: "Jabar", fr: "Épouse", phon: "dja-bar" },
      { wo: "Jëkkër", fr: "Mari", phon: "djeuk-keur" },
      { wo: "Sama waa kër", fr: "Ma famille (les gens de ma maison)", phon: "sa-ma waa keur" }
    ]
  },
  {
    id: "nourriture",
    title: "La nourriture",
    subtitle: "Manger et boire",
    emoji: "🍚",
    color: "#ff4b4b",
    items: [
      { wo: "Ndox", fr: "Eau", phon: "n-dokh" },
      { wo: "Ceeb", fr: "Riz", phon: "tchèb" },
      { wo: "Ceebu jën", fr: "Riz au poisson (plat national)", phon: "tchè-bou djène" },
      { wo: "Jën", fr: "Poisson", phon: "djène" },
      { wo: "Mburu", fr: "Pain", phon: "m-bou-rou" },
      { wo: "Meew", fr: "Lait", phon: "méw" },
      { wo: "Attaaya", fr: "Thé (à la menthe)", phon: "at-taa-ya" },
      { wo: "Dama xiif", fr: "J'ai faim", phon: "da-ma khiif" },
      { wo: "Dama mar", fr: "J'ai soif", phon: "da-ma mar" },
      { wo: "Neex na !", fr: "C'est délicieux !", phon: "nèkh na" }
    ]
  },
  {
    id: "verbes",
    title: "Verbes du quotidien",
    subtitle: "Agir et se déplacer",
    emoji: "🏃",
    color: "#2b70c9",
    items: [
      { wo: "Dem", fr: "Aller / Partir", phon: "dème" },
      { wo: "Ñëw", fr: "Venir", phon: "gneuw" },
      { wo: "Lekk", fr: "Manger", phon: "lèk" },
      { wo: "Naan", fr: "Boire", phon: "naan" },
      { wo: "Nelaw", fr: "Dormir", phon: "né-law" },
      { wo: "Liggéey", fr: "Travailler", phon: "lig-guèy" },
      { wo: "Jàng", fr: "Apprendre / Étudier", phon: "diang" },
      { wo: "Wax", fr: "Parler / Dire", phon: "wakh" },
      { wo: "Bëgg", fr: "Vouloir / Aimer", phon: "beug" },
      { wo: "Maa ngi dem", fr: "Je m'en vais", phon: "maan-gui dème" }
    ]
  },
  {
    id: "phrases",
    title: "Phrases utiles",
    subtitle: "Se débrouiller partout",
    emoji: "💬",
    color: "#00cd9c",
    items: [
      { wo: "Ñaata la ?", fr: "C'est combien ?", phon: "gnaa-ta la" },
      { wo: "Dafa seer !", fr: "C'est cher !", phon: "da-fa sèr" },
      { wo: "Wàññi ko tuuti", fr: "Baisse un peu le prix", phon: "wagn-gni ko tou-ti" },
      { wo: "Fan la ... nekk ?", fr: "Où se trouve ... ?", phon: "fane la ... nèk" },
      { wo: "Loolu lan la ?", fr: "Qu'est-ce que c'est ?", phon: "loo-lou lane la" },
      { wo: "Amul solo", fr: "De rien / Pas de problème", phon: "a-moul so-lo" },
      { wo: "Ndank ndank", fr: "Doucement / Petit à petit", phon: "n-dank n-dank" },
      { wo: "Dëgg la", fr: "C'est vrai", phon: "deug la" },
      { wo: "Xamuma", fr: "Je ne sais pas", phon: "kha-mou-ma" },
      { wo: "Jàmm rekk", fr: "La paix seulement (tout va bien)", phon: "diam rek" }
    ]
  }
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
