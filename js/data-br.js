const LANG_BR = (() => {
const LANG_ID = "br";
const AUDIO = undefined; // le pt-BR utilise les voix natives du navigateur
/* ===== Fala Brasil — contenu pédagogique (portugais brésilien) =====
 * Même structure que la version wolof : le champ `wo` contient la langue
 * cible (ici le portugais du Brésil), `fr` la traduction, `phon` un guide
 * de prononciation « à la française ». La synthèse vocale utilise les
 * vraies voix pt-BR du navigateur : prononciation native garantie.
 */

const APP_CONFIG = {
  langName: "portugais",
  brandName: "Fala Brasil",
  mascot: "🦜",
  chipLabel: "🦜 Português",
  pageTitle: "Fala Brasil — Apprends le portugais brésilien en t'amusant",
  heroTitle: "E aí, tudo bem? 👋",
  heroSub: "Apprends le portugais brésilien pas à pas : prononciation, orthographe et traduction, une leçon à la fois.",
  authSub: "Fala Brasil — apprends le portugais brésilien, gagne des points, monte en rang.",
  ttsSpeakTarget: true, // les navigateurs ont de vraies voix brésiliennes
  ttsLang: "pt-BR",
  specialChars: ["á", "â", "ã", "ç", "é", "ê", "í", "ó", "ô", "õ", "ú"],
  praise: ["Muito bem !", "Excellent !", "Isso, c'est ça !", "Bravo !"]
};

/* Fausses orthographes : pièges typiques du portugais brésilien. */
const SPELLING_SWAPS = [
  [/ã/g, "a"], [/õ/g, "o"], [/ç/g, "c"], [/ç/g, "ss"],
  [/á/g, "a"], [/é/g, "e"], [/ê/g, "e"], [/í/g, "i"], [/ó/g, "o"], [/ô/g, "o"], [/ú/g, "u"],
  [/lh/g, "li"], [/nh/g, "ni"], [/x/g, "ch"], [/ch/g, "x"],
  [/ss/g, "s"], [/rr/g, "r"], [/s\b/g, "z"], [/z/g, "s"],
  [/o\b/g, "u"], [/e\b/g, "i"], [/qu/g, "k"], [/j/g, "g"]
];

const UNITS = [
  {
    id: "salutations",
    title: "Salutations",
    subtitle: "Dire bonjour et prendre des nouvelles",
    emoji: "👋",
    color: "#58cc02",
    items: [
      { wo: "Oi !", fr: "Salut !", phon: "ô-ï" },
      { wo: "Bom dia", fr: "Bonjour (le matin)", phon: "bon dji-a" },
      { wo: "Boa tarde", fr: "Bon après-midi", phon: "bo-a tar-dji" },
      { wo: "Tudo bem ?", fr: "Ça va ? (tout va bien ?)", phon: "tou-dou bèïn" },
      { wo: "Tudo ótimo !", fr: "Tout va très bien !", phon: "tou-dou o-tchi-mou" },
      { wo: "Obrigado", fr: "Merci (un homme dit obrigado, une femme obrigada)", phon: "o-bri-ga-dou", alt: ["Obrigada"] },
      { wo: "Boa noite", fr: "Bonsoir / Bonne nuit", phon: "bo-a noï-tchi" },
      { wo: "Sim", fr: "Oui", phon: "sin (nasal)" },
      { wo: "Não", fr: "Non", phon: "nan-ou (nasal)" },
      { wo: "Tchau !", fr: "Au revoir / Salut !", phon: "tcha-ou" },
      { wo: "Até logo", fr: "À bientôt", phon: "a-tè lo-gou" }
    ]
  },
  {
    id: "presentation",
    title: "Se présenter",
    subtitle: "Nom, origine et rencontres",
    emoji: "🙋",
    color: "#1cb0f6",
    /* Chaque question apprise avec sa réponse dans la même leçon. */
    split: [3, 4, 2],
    items: [
      { wo: "Qual é o seu nome ?", fr: "Comment t'appelles-tu ?", phon: "kwa-ou è ou sé-ou no-mi" },
      { wo: "Meu nome é Ana", fr: "Je m'appelle Ana", phon: "mé-ou no-mi è a-na" },
      { wo: "Amigo", fr: "Ami (amie : amiga)", phon: "a-mi-gou", alt: ["Amiga"] },
      { wo: "Onde você mora ?", fr: "Où habites-tu ?", phon: "on-dji vo-cé mo-ra" },
      { wo: "Moro no Rio", fr: "J'habite à Rio", phon: "mo-rou nou hi-ou" },
      { wo: "Você fala português ?", fr: "Parles-tu portugais ?", phon: "vo-cé fa-la por-tou-guèïss" },
      { wo: "Só um pouquinho", fr: "Juste un petit peu", phon: "so oun po-ki-gnou" },
      { wo: "De onde você é ?", fr: "D'où viens-tu ?", phon: "dji on-dji vo-cé è" },
      { wo: "Sou da França", fr: "Je viens de France", phon: "so-ou da fran-ssa" }
    ]
  },
  {
    id: "nombres",
    title: "Les nombres",
    subtitle: "Compter de 1 à 10",
    emoji: "🔢",
    color: "#ce82ff",
    items: [
      { wo: "Um", fr: "Un (1)", phon: "oun" },
      { wo: "Dois", fr: "Deux (2)", phon: "doïss" },
      { wo: "Três", fr: "Trois (3)", phon: "tréïss" },
      { wo: "Quatro", fr: "Quatre (4)", phon: "kwa-trou" },
      { wo: "Cinco", fr: "Cinq (5)", phon: "sin-kou" },
      { wo: "Seis", fr: "Six (6)", phon: "sé-ïss" },
      { wo: "Sete", fr: "Sept (7)", phon: "sè-tchi" },
      { wo: "Oito", fr: "Huit (8)", phon: "oï-tou" },
      { wo: "Nove", fr: "Neuf (9)", phon: "no-vi" },
      { wo: "Dez", fr: "Dix (10)", phon: "dèïss" }
    ]
  },
  {
    id: "famille",
    title: "La famille",
    subtitle: "Parler des siens",
    emoji: "👪",
    color: "#ff9600",
    items: [
      { wo: "Pai", fr: "Papa / Père", phon: "païe" },
      { wo: "Mãe", fr: "Maman / Mère", phon: "man-ïn (nasal)" },
      { wo: "Irmão", fr: "Frère", phon: "ir-man-ou (nasal)" },
      { wo: "Irmã", fr: "Sœur", phon: "ir-man (nasal)" },
      { wo: "Filho", fr: "Fils / Enfant", phon: "fi-liou", alt: ["Filha"] },
      { wo: "Avô", fr: "Grand-père", phon: "a-vô (o fermé)" },
      { wo: "Avó", fr: "Grand-mère", phon: "a-vo (o ouvert)" },
      { wo: "Esposa", fr: "Épouse", phon: "iss-pô-za" },
      { wo: "Minha família", fr: "Ma famille", phon: "mi-gna fa-mi-lia" }
    ]
  },
  {
    id: "nourriture",
    title: "La nourriture",
    subtitle: "Manger et boire",
    emoji: "🍚",
    color: "#ff4b4b",
    items: [
      { wo: "Água", fr: "Eau", phon: "a-gwa" },
      { wo: "Arroz", fr: "Riz", phon: "a-hôss" },
      { wo: "Feijão", fr: "Haricots noirs (plat national)", phon: "féï-jan-ou (nasal)" },
      { wo: "Peixe", fr: "Poisson", phon: "péï-chi" },
      { wo: "Pão", fr: "Pain", phon: "pan-ou (nasal)" },
      { wo: "Leite", fr: "Lait", phon: "léï-tchi" },
      { wo: "Café", fr: "Café", phon: "ka-fè" },
      { wo: "Estou com fome", fr: "J'ai faim", phon: "iss-tô kon fo-mi" },
      { wo: "Estou com sede", fr: "J'ai soif", phon: "iss-tô kon sé-dji" },
      { wo: "Que delícia !", fr: "C'est délicieux !", phon: "ki dé-li-ssia" }
    ]
  },
  {
    id: "verbes",
    title: "Verbes du quotidien",
    subtitle: "Agir et se déplacer",
    emoji: "🏃",
    color: "#2b70c9",
    items: [
      { wo: "Ir", fr: "Aller", phon: "ir" },
      { wo: "Vir", fr: "Venir", phon: "vir" },
      { wo: "Comer", fr: "Manger", phon: "ko-mér" },
      { wo: "Beber", fr: "Boire", phon: "bé-bér" },
      { wo: "Dormir", fr: "Dormir", phon: "dor-mir" },
      { wo: "Trabalhar", fr: "Travailler", phon: "tra-ba-liar" },
      { wo: "Aprender", fr: "Apprendre", phon: "a-prén-dér" },
      { wo: "Falar", fr: "Parler", phon: "fa-lar" },
      { wo: "Querer", fr: "Vouloir", phon: "ké-rér" },
      { wo: "Estou indo embora", fr: "Je m'en vais", phon: "iss-tô in-dou èm-bo-ra" }
    ]
  },
  {
    id: "phrases",
    title: "Phrases utiles",
    subtitle: "Se débrouiller partout",
    emoji: "💬",
    color: "#00cd9c",
    items: [
      { wo: "Quanto custa ?", fr: "C'est combien ?", phon: "kwan-tou kouss-ta" },
      { wo: "Está caro !", fr: "C'est cher !", phon: "iss-ta ka-rou" },
      { wo: "Faz um desconto ?", fr: "Tu fais une réduction ?", phon: "fass oun djiss-kon-tou" },
      { wo: "Onde fica ... ?", fr: "Où se trouve ... ?", phon: "on-dji fi-ka" },
      { wo: "O que é isso ?", fr: "Qu'est-ce que c'est ?", phon: "ou ki è i-ssou" },
      { wo: "De nada", fr: "De rien", phon: "dji na-da" },
      { wo: "Devagar", fr: "Doucement", phon: "dji-va-gar" },
      { wo: "É verdade", fr: "C'est vrai", phon: "è vér-da-dji" },
      { wo: "Não sei", fr: "Je ne sais pas", phon: "nan-ou (nasal) sèï" },
      { wo: "Desculpa", fr: "Pardon / Excuse-moi", phon: "djiss-koul-pa" }
    ]
  }
];

/* Règles de lecture du portugais brésilien, affichées sur les cartes
 * de découverte quand la lettre apparaît dans le mot. */
const LETTER_NOTES = [
  [/[ãõ]|ão/, "le « ã » et le « õ » sont nasals, comme « an » / « on » en français"],
  [/ç/, "le « ç » se prononce « ss »"],
  [/lh/, "le « lh » se prononce « li » mouillé (comme « million »)"],
  [/nh/, "le « nh » se prononce « gn », comme dans « montagne »"],
  [/\br|rr/, "le « r » initial et le « rr » se prononcent comme un « h » soufflé"],
  [/(di|de\b)/, "au Brésil, « di » et « de » final se prononcent « dji »"],
  [/(ti|te\b)/, "au Brésil, « ti » et « te » final se prononcent « tchi »"],
  [/o\b/, "le « o » en fin de mot se prononce « ou » léger"],
  [/e\b/, "le « e » en fin de mot se prononce « i » léger"]
];

/* Mots pièges dans les banques de mots. */
const DISTRACTOR_WORDS = [
  "praia", "festa", "samba", "sol", "mar", "cidade", "casa", "rua",
  "bola", "música", "gato", "cachorro", "dia", "noite", "amor", "bonito"
];






const RANKS = [
  { key: "E",  name: "Chasseur de rang E", min: 0,     color: "#9ca3af" },
  { key: "D",  name: "Chasseur de rang D", min: 400,   color: "#4ade80" },
  { key: "C",  name: "Chasseur de rang C", min: 1200,  color: "#38bdf8" },
  { key: "B",  name: "Chasseur de rang B", min: 2800,  color: "#a78bfa" },
  { key: "A",  name: "Chasseur de rang A", min: 5500,  color: "#f472b6" },
  { key: "S",  name: "Chasseur de rang S", min: 10000, color: "#facc15" },
  { key: "SS", name: "Monarque du Brésil", min: 18000, color: "#f97316" }
];





const NPC_NAMES = ["João", "Maria", "Pedro", "Ana", "Lucas", "Camila", "Rafael", "Beatriz"];
const CONVO_INTROS = [
  "Tu croises {name} sur la plage de Copacabana.",
  "{name} t'aborde au marché de Rio.",
  "{name} t'appelle au téléphone.",
  "Tu retrouves {name} dans une churrascaria.",
  "{name} t'accueille chez sa famille à Salvador.",
  "Pendant le carnaval, {name} vient te parler."
];

/* Briques de dialogue tirées au sort (voir version wolof pour le format). */
const CONVO_BLOCKS = [
  { req: "salutations", tag: "greet", turns: [
    { npc: { wo: "Oi ! Tudo bem ?", fr: "Salut ! Ça va ?" },
      replies: [
        { wo: "Tudo bem !", fr: "Ça va !", task: "Réponds que ça va" },
        { wo: "Tudo ótimo !", fr: "Tout va très bien !", task: "Réponds que tout va très bien" }
      ] }
  ]},
  { req: "salutations", tag: "greet", turns: [
    { npc: { wo: "Bom dia !", fr: "Bonjour !" },
      replies: [{ wo: "Bom dia ! Tudo bem ?", fr: "Bonjour ! Ça va ?", task: "Salue et demande si ça va" }] }
  ]},
  { req: "salutations", tag: "greet", turns: [
    { npc: { wo: "Boa noite !", fr: "Bonsoir !" },
      replies: [{ wo: "Boa noite ! Tudo bem ?", fr: "Bonsoir ! Ça va ?", task: "Salue et demande si ça va" }] }
  ]},
  { req: "salutations", tag: "bye", turns: [
    { npc: { wo: "Tchau ! Até logo !", fr: "Salut ! À bientôt !" },
      replies: [{ wo: "Até logo !", fr: "À bientôt !", task: "Dis à bientôt" }] }
  ]},
  { req: "salutations", tag: "bye", turns: [
    { npc: { wo: "Obrigado ! Tchau !", fr: "Merci ! Au revoir !" },
      replies: [{ wo: "De nada ! Tchau !", fr: "De rien ! Au revoir !", task: "Réponds de rien et dis au revoir" }] }
  ]},
  { req: "presentation", turns: [
    { npc: { wo: "Qual é o seu nome ?", fr: "Comment t'appelles-tu ?" },
      replies: [{ wo: "Meu nome é Ana", fr: "Je m'appelle Ana", task: "Dis que tu t'appelles Ana" }] }
  ]},
  { req: "presentation", turns: [
    { npc: { wo: "Onde você mora ?", fr: "Où habites-tu ?" },
      replies: [{ wo: "Moro no Rio", fr: "J'habite à Rio", task: "Réponds que tu habites à Rio" }] }
  ]},
  { req: "presentation", turns: [
    { npc: { wo: "De onde você é ?", fr: "D'où viens-tu ?" },
      replies: [{ wo: "Sou da França", fr: "Je viens de France", task: "Réponds que tu viens de France" }] }
  ]},
  { req: "presentation", turns: [
    { npc: { wo: "Você fala português ?", fr: "Parles-tu portugais ?" },
      replies: [{ wo: "Só um pouquinho", fr: "Juste un petit peu", task: "Réponds : juste un petit peu" }] }
  ]},
  { req: "famille", turns: [
    { npc: { wo: "Quem é ?", fr: "Qui est-ce ?" },
      replies: [
        { wo: "É meu pai", fr: "C'est mon père", task: "Réponds : c'est ton père" },
        { wo: "É minha mãe", fr: "C'est ma mère", task: "Réponds : c'est ta mère" },
        { wo: "É meu irmão", fr: "C'est mon frère", task: "Réponds : c'est ton frère" },
        { wo: "É meu amigo", fr: "C'est mon ami", task: "Réponds : c'est ton ami" }
      ] }
  ]},
  { req: "famille", turns: [
    { npc: { wo: "Você tem filhos ?", fr: "As-tu des enfants ?" },
      replies: [
        { wo: "Sim", fr: "Oui", task: "Réponds oui" },
        { wo: "Não", fr: "Non", task: "Réponds non" }
      ] }
  ]},
  { req: "nourriture", turns: [
    { npc: { wo: "Vem comer !", fr: "Viens manger !" },
      replies: [{ wo: "Obrigado, estou com fome !", fr: "Merci, j'ai faim !", task: "Remercie et dis que tu as faim" }] },
    { npc: { wo: "O arroz está bom ?", fr: "Le riz est bon ?" },
      replies: [{ wo: "Que delícia !", fr: "C'est délicieux !", task: "Réponds que c'est délicieux" }] }
  ]},
  { req: "nourriture", turns: [
    { npc: { wo: "Quer água ?", fr: "Veux-tu de l'eau ?" },
      replies: [{ wo: "Sim, estou com sede", fr: "Oui, j'ai soif", task: "Réponds que oui, tu as soif" }] }
  ]},
  { req: "verbes", turns: [
    { npc: { wo: "O que você quer ?", fr: "Que veux-tu ?" },
      replies: [
        { wo: "Quero comer", fr: "Je veux manger", task: "Dis que tu veux manger" },
        { wo: "Quero beber", fr: "Je veux boire", task: "Dis que tu veux boire" },
        { wo: "Quero dormir", fr: "Je veux dormir", task: "Dis que tu veux dormir" }
      ] }
  ]},
  { req: "phrases", turns: [
    { npc: { wo: "O que você quer ?", fr: "Que veux-tu ?" },
      replies: [{ wo: "Quero arroz e feijão", fr: "Je veux du riz et des haricots", task: "Dis que tu veux du riz et des haricots" }] },
    { npc: { wo: "Tem sim !", fr: "J'en ai, oui !" },
      replies: [{ wo: "Quanto custa ?", fr: "C'est combien ?", task: "Demande le prix" }] },
    { npc: { wo: "Seis reais", fr: "Six réaux" },
      replies: [{ wo: "Está caro ! Faz um desconto ?", fr: "C'est cher ! Tu fais une réduction ?", task: "Dis que c'est cher et demande une réduction" }] },
    { npc: { wo: "Tá bom, leva !", fr: "D'accord, prends-le !" },
      replies: [{ wo: "Obrigado ! Tchau !", fr: "Merci ! Au revoir !", task: "Remercie et dis au revoir" }] }
  ]},
  { req: "phrases", turns: [
    { npc: { wo: "O que é isso ?", fr: "Qu'est-ce que c'est ?" },
      replies: [
        { wo: "É arroz", fr: "C'est du riz", task: "Réponds : c'est du riz" },
        { wo: "É água", fr: "C'est de l'eau", task: "Réponds : c'est de l'eau" },
        { wo: "É pão", fr: "C'est du pain", task: "Réponds : c'est du pain" }
      ] }
  ]},
  { req: "phrases", turns: [
    { npc: { wo: "Desculpa !", fr: "Pardon !" },
      replies: [{ wo: "Tudo bem !", fr: "Ce n'est rien !", task: "Réponds que ce n'est rien" }] }
  ]}
];

return {
  id: LANG_ID,
  config: APP_CONFIG,
  spellingSwaps: SPELLING_SWAPS,
  units: UNITS,
  letterNotes: LETTER_NOTES,
  distractors: DISTRACTOR_WORDS,
  ranks: RANKS,
  npcNames: NPC_NAMES,
  convoIntros: CONVO_INTROS,
  convoBlocks: CONVO_BLOCKS,
  audio: (typeof AUDIO !== "undefined" ? AUDIO : {})
};
})();
