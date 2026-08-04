/* ===== Aprenda Francês — curso de francês para brasileiros =====
 * Cours de FRANÇAIS destiné aux lusophones (portugais du Brésil) :
 *   wo   — la phrase française à apprendre (langue cible)
 *   fr   — sa traduction en portugais brésilien (langue du père !)
 *   phon — guide de prononciation du français écrit « à la brésilienne »
 * L'interface complète est traduite en portugais via config.ui.
 * La prononciation utilise les vraies voix françaises du navigateur.
 */

const LANG_FR = (() => {
const LANG_ID = "fr";
const AUDIO = undefined; // voix fr-FR natives du navigateur

const APP_CONFIG = {
  langName: "francês",
  brandName: "Aprenda Francês",
  mascot: "🗼",
  chipLabel: "🗼 Français",
  pageTitle: "Aprenda Francês — do português ao francês",
  heroTitle: "Bonjour ! 🥖",
  heroSub: "Aprenda francês passo a passo: pronúncia, escrita e tradução, uma lição de cada vez.",
  authSub: "Aprenda francês, ganhe pontos, suba de rank.",
  ttsSpeakTarget: true, // les navigateurs ont de vraies voix françaises
  ttsLang: "fr-FR",
  specialChars: ["à", "â", "ç", "é", "è", "ê", "ë", "î", "ô", "û"],
  praise: ["Muito bem !", "Excelente !", "Isso mesmo !", "Bravo !"],
  /* Interface en portugais brésilien */
  ui: {
    check: "Verificar", skip: "Pular", continue: "Continuar",
    modeDrill: "Aprendizado em corrente", modeDrillSub: "Repita até dominar totalmente",
    modeConvo: "Conversação", modeConvoSub: "Aprenda a responder de verdade",
    drillTitle: "🔁 Aprendizado em corrente",
    drillSub: "Escolha uma unidade: cada palavra precisa ser acertada várias vezes seguidas. Um erro, e o contador volta a zero!",
    convoTitle: "💬 Conversações",
    convoSub: "Pratique o que você aprendeu em diálogos gerados ao acaso.",
    systemWord: "⚔ SISTEMA",
    authWelcome: "Bem-vindo, Caçador",
    newHunter: "Novo caçador",
    phName: "Seu nome de caçador…",
    phPass: "Escolha uma senha (mín. 6 caracteres)…",
    phEmail: "E-mail (opcional — para entrar em qualquer aparelho)",
    phYourPass: "Sua senha…",
    phCloudEmail: "Seu e-mail…",
    createAccount: "Criar minha conta", logIn: "Entrar", cancel: "Cancelar",
    cloudLoginBtn: "☁️ Entrar com minha conta online",
    wrongPass: "Senha incorreta",
    authNote: "Com um e-mail, sua conta sincroniza online: entre de qualquer aparelho e recupere todo o seu progresso.",
    rankupLabel: "⚔ O SISTEMA FALOU", rankupTitle: "SUBIDA DE RANK", arise: "LEVANTE-SE",
    resume: "Continuar um jogo",
    pronLabel: "🗣 pronúncia",
    whatMeans: "O que significa esta frase?",
    howSay: "Como se diz em {lang}…?",
    chooseSpelling: "Escolha a grafia correta",
    listenH: "Escute e escolha o que você ouviu",
    listenFallbackH: "Qual frase corresponde a esta pronúncia?",
    writeSentence: "Escreva esta frase em {lang}",
    writeWord: "Escreva em {lang}",
    typePh: "Escreva sua resposta em {lang}…",
    typeHint: "Dica: use os botões acima para as letras especiais do {lang}.",
    newWord: "✨ Palavra nova",
    pairsH: "Associe os pares",
    trueFalseH: "Verdadeiro ou falso?",
    means: "significa",
    true: "Verdadeiro ✅", false: "Falso ❌", trueWord: "Verdadeiro", falseWord: "Falso",
    fillGapH: "Complete a frase",
    translation: "Tradução",
    notQuite: "Não foi dessa vez…",
    goodAnswer: "Resposta certa",
    skipped: "Exercício pulado — nenhum coração perdido.",
    chainBreak: "💥 A corrente quebrou: esta palavra volta a zero!",
    mastered: "🔗 « {w} » dominada!",
    masteryProgress: "🔗 Domínio de « {w} »: {m}/{t}",
    comboPts: "⚡ +{p} pts — COMBO x{c}!",
    plusPts: "⚡ +{p} pts",
    almostAccents: "Quase perfeito! Atenção aos acentos:",
    retryLesson: "Tentar a lição de novo", retryExam: "Tentar o exame de novo",
    examFailed: "❌ Exame reprovado…", reviseRetry: "Revise a unidade e tente de novo!",
    lessonDone: "Lição concluída!", examPassed: "Exame aprovado!",
    chainDone: "Corrente completa!", convoDone: "Conversa concluída!",
    noMistakes: "SEM ERROS", noChainBreak: "SEM QUEBRAR A CORRENTE",
    examUnlock: "+{n} pts — próxima unidade desbloqueada!", examAlready: "já aprovado",
    chainWords: "as {n} palavras entraram!",
    lesson: "Lição", exam: "Exame",
    ptsEarned: "Pontos ganhos", bestCombo: "Melhor combo", precision: "Precisão",
    streakB: "Sequência", daysShort: "d", firstTry: "De primeira", convosDone: "Diálogos concluídos",
    anotherConvo: "🎲 Mais um diálogo",
    drillRow: "{n} palavras × {t} acertos cada",
    convoRandom: "Conversa aleatória",
    convoRandomSub: "Um diálogo sorteado com as palavras que você já aprendeu — nunca é o mesmo. {p} cenas disponíveis ({l} unidade(s) aprendida(s)).",
    convoHard: "Modo difícil",
    convoHardSub: "O mesmo diálogo aleatório, mas todas as respostas são digitadas, sem alternativas.",
    convoLocked: "Passe no exame « {u} » para desbloquear as conversas",
    tapForTranslation: "toque para ver a tradução",
    send: "Enviar", tryAgain: "💡 Não foi dessa vez… tente de novo!",
    expectedAnswer: "💡 A resposta esperada: {a} — copie para continuar.",
    statusTitle: "⚔ JANELA DE STATUS", rankWord: "RANK",
    nextRankLabel: "próximo rank", maxRank: "rank máximo alcançado 👑",
    goodAnswers: "Respostas certas", lessonsDone: "Lições concluídas",
    convosOk: "Conversas concluídas", dayStreak: "Sequência de dias",
    sync: "Sincronização", cloudAcct: "☁️ Conta online", notLinked: "não vinculada",
    board: "Ranking deste aparelho",
    copyCode: "Copiar meu código de salvamento", importCode: "Importar um código",
    back: "← Voltar", changePass: "Trocar a senha", setPass: "Definir uma senha",
    linkCloud: "☁️ Vincular a uma conta online",
    logout: "Sair", deleteAcct: "Excluir esta conta"
  }
};

/* Erreurs de graphie typiques pour un lusophone qui écrit le français. */
const SPELLING_SWAPS = [
  [/ç/g, "ss"], [/ç/g, "c"], [/é/g, "e"], [/è/g, "e"], [/ê/g, "e"],
  [/à/g, "a"], [/â/g, "a"], [/ô/g, "o"], [/î/g, "i"], [/û/g, "u"],
  [/ou/g, "u"], [/oi/g, "ua"], [/ai/g, "é"], [/au/g, "o"], [/eau/g, "o"],
  [/qu/g, "k"], [/j/g, "g"], [/ll/g, "l"], [/ss/g, "s"], [/mm/g, "m"],
  [/nn/g, "n"], [/tt/g, "t"], [/h/g, ""], [/x\b/g, "s"], [/ent\b/g, "an"]
];

const UNITS = [
  {
    id: "salutations",
    title: "Saudações",
    subtitle: "Dizer bom dia e puxar conversa",
    emoji: "👋",
    color: "#58cc02",
    items: [
      { wo: "Bonjour", fr: "Bom dia / Olá", phon: "bon-jur" },
      { wo: "Salut !", fr: "Oi! / Tchau! (informal)", phon: "ssa-lü" },
      { wo: "Bonsoir", fr: "Boa noite (ao chegar)", phon: "bon-suar" },
      { wo: "Ça va ?", fr: "Tudo bem?", phon: "ssa-vá" },
      { wo: "Ça va bien !", fr: "Tudo bem!", phon: "ssa-vá bi-ẽn" },
      { wo: "Merci", fr: "Obrigado / Obrigada", phon: "mêrr-ssi" },
      { wo: "Oui", fr: "Sim", phon: "u-í" },
      { wo: "Non", fr: "Não", phon: "nõn" },
      { wo: "Au revoir", fr: "Até logo / Tchau", phon: "ô-rre-vuar" },
      { wo: "À bientôt", fr: "Até breve", phon: "a bi-ẽn-tô" }
    ]
  },
  {
    id: "presentation",
    title: "Apresentar-se",
    subtitle: "Nome, origem e encontros",
    emoji: "🙋",
    color: "#1cb0f6",
    /* Cada pergunta é aprendida JUNTO com a sua resposta. */
    split: [3, 4, 2],
    items: [
      { wo: "Comment tu t'appelles ?", fr: "Como você se chama?", phon: "co-mã tü ta-pél" },
      { wo: "Je m'appelle Ana", fr: "Meu nome é Ana", phon: "je ma-pél a-ná" },
      { wo: "Ami", fr: "Amigo (amiga: amie)", phon: "a-mí", alt: ["Amie"] },
      { wo: "Où habites-tu ?", fr: "Onde você mora?", phon: "u a-bit tü" },
      { wo: "J'habite à Paris", fr: "Moro em Paris", phon: "ja-bit a pa-rrí" },
      { wo: "Tu parles français ?", fr: "Você fala francês?", phon: "tü parl frãn-ssé" },
      { wo: "Un petit peu", fr: "Um pouquinho", phon: "ãn pe-tí pe" },
      { wo: "D'où viens-tu ?", fr: "De onde você vem?", phon: "du vi-ẽn tü" },
      { wo: "Je viens du Brésil", fr: "Venho do Brasil", phon: "je vi-ẽn dü bre-zíl" }
    ]
  },
  {
    id: "nombres",
    title: "Os números",
    subtitle: "Contar de 1 a 10",
    emoji: "🔢",
    color: "#ce82ff",
    items: [
      { wo: "Un", fr: "Um (1)", phon: "ãn" },
      { wo: "Deux", fr: "Dois (2)", phon: "dê (bico)" },
      { wo: "Trois", fr: "Três (3)", phon: "trruá" },
      { wo: "Quatre", fr: "Quatro (4)", phon: "cátrr" },
      { wo: "Cinq", fr: "Cinco (5)", phon: "ssãnk" },
      { wo: "Six", fr: "Seis (6)", phon: "ssiss" },
      { wo: "Sept", fr: "Sete (7)", phon: "sét" },
      { wo: "Huit", fr: "Oito (8)", phon: "üit" },
      { wo: "Neuf", fr: "Nove (9)", phon: "nêf" },
      { wo: "Dix", fr: "Dez (10)", phon: "diss" }
    ]
  },
  {
    id: "famille",
    title: "A família",
    subtitle: "Falar dos seus",
    emoji: "👪",
    color: "#ff9600",
    items: [
      { wo: "Papa", fr: "Papai / Pai", phon: "pa-pá" },
      { wo: "Maman", fr: "Mamãe / Mãe", phon: "ma-mãn" },
      { wo: "Frère", fr: "Irmão", phon: "frrér" },
      { wo: "Sœur", fr: "Irmã", phon: "ssêrr" },
      { wo: "Fils", fr: "Filho", phon: "fiss" },
      { wo: "Fille", fr: "Filha / Menina", phon: "fi-ye" },
      { wo: "Grand-père", fr: "Avô", phon: "grrãn-pérr" },
      { wo: "Grand-mère", fr: "Avó", phon: "grrãn-mérr" },
      { wo: "Ma famille", fr: "Minha família", phon: "ma fa-mi-ye" }
    ]
  },
  {
    id: "nourriture",
    title: "A comida",
    subtitle: "Comer e beber",
    emoji: "🥐",
    color: "#ff4b4b",
    items: [
      { wo: "L'eau", fr: "A água", phon: "lô" },
      { wo: "Le pain", fr: "O pão", phon: "le pãn" },
      { wo: "Le fromage", fr: "O queijo", phon: "le frro-máj" },
      { wo: "Le café", fr: "O café", phon: "le ca-fê" },
      { wo: "Le lait", fr: "O leite", phon: "le lé" },
      { wo: "Le poisson", fr: "O peixe", phon: "le pua-ssõn" },
      { wo: "Le riz", fr: "O arroz", phon: "le rri" },
      { wo: "J'ai faim", fr: "Estou com fome", phon: "jê fãn" },
      { wo: "J'ai soif", fr: "Estou com sede", phon: "jê suáf" },
      { wo: "C'est délicieux !", fr: "Está uma delícia!", phon: "ssé de-li-ssiê" }
    ]
  },
  {
    id: "verbes",
    title: "Verbos do dia a dia",
    subtitle: "Agir e se deslocar",
    emoji: "🏃",
    color: "#2b70c9",
    items: [
      { wo: "Aller", fr: "Ir", phon: "a-lê" },
      { wo: "Venir", fr: "Vir", phon: "ve-nirr" },
      { wo: "Manger", fr: "Comer", phon: "mãn-jê" },
      { wo: "Boire", fr: "Beber", phon: "buárr" },
      { wo: "Dormir", fr: "Dormir", phon: "dorr-mirr" },
      { wo: "Travailler", fr: "Trabalhar", phon: "trra-va-yê" },
      { wo: "Apprendre", fr: "Aprender", phon: "a-prrãndrr" },
      { wo: "Parler", fr: "Falar", phon: "parr-lê" },
      { wo: "Vouloir", fr: "Querer", phon: "vu-luárr" },
      { wo: "Je m'en vais", fr: "Estou indo embora", phon: "je mãn vé" }
    ]
  },
  {
    id: "phrases",
    title: "Frases úteis",
    subtitle: "Se virar em qualquer lugar",
    emoji: "💬",
    color: "#00cd9c",
    items: [
      { wo: "C'est combien ?", fr: "Quanto custa?", phon: "ssé con-bi-ẽn" },
      { wo: "C'est cher !", fr: "Está caro!", phon: "ssé chér" },
      { wo: "Où sont les toilettes ?", fr: "Onde fica o banheiro?", phon: "u sõn lê tua-lét" },
      { wo: "Qu'est-ce que c'est ?", fr: "O que é isso?", phon: "késs-ke-ssé" },
      { wo: "De rien", fr: "De nada", phon: "de rri-ẽn" },
      { wo: "Doucement", fr: "Devagar", phon: "du-sse-mãn" },
      { wo: "C'est vrai", fr: "É verdade", phon: "ssé vrré" },
      { wo: "Je ne sais pas", fr: "Não sei", phon: "je ne ssé pá" },
      { wo: "Pardon", fr: "Desculpa / Com licença", phon: "parr-dõn" },
      { wo: "S'il vous plaît", fr: "Por favor", phon: "ssil-vu-plé" }
    ]
  }
];

/* Regras de leitura do francês, explicadas para brasileiros. */
const LETTER_NOTES = [
  [/ou/, "« ou » se pronuncia « u » (como em « tudo »)"],
  [/u(?!$)|û|ü/, "o « u » francês não existe em português: faça bico de « u » e diga « i »"],
  [/oi/, "« oi » se pronuncia « uá » (trois = truá)"],
  [/(on|om)\b|on[bcdfgjklpqstv]/, "« on » é nasal, como o « om » de « bom »"],
  [/(an|en)[bcdfgjklpqstv]|(an|en)\b/, "« an » e « en » são nasais, como o « an » de « manhã »"],
  [/(ai|è|ê|é)/, "« ai », « è », « é » soam como « é » ou « ê » do português"],
  [/eau|au/, "« eau » e « au » se pronunciam « ô »"],
  [/j|ge/, "o « j » francês soa como o « j » de « já » (nunca « dj »)"],
  [/ç/, "o « ç » se pronuncia « ss », como em português"],
  [/r/, "o « r » francês é gutural, na garganta (como o carioca « rr »)"],
  [/e\b/, "o « e » final é mudo: não se pronuncia"],
  [/ill|ille/, "« ille » se pronuncia « i-ye » (famille = fami-ye)"],
  [/qu/, "« qu » se pronuncia « k »"],
  [/h/, "o « h » é sempre mudo em francês"]
];

/* Palavras-armadilha para os bancos de palavras. */
const DISTRACTOR_WORDS = [
  "maison", "chat", "chien", "rue", "ville", "plage", "soleil", "mer",
  "jour", "nuit", "amour", "joli", "grand", "petit", "bon", "belle"
];

const RANKS = [
  { key: "E",  name: "Caçador Rank E", min: 0,     color: "#9ca3af" },
  { key: "D",  name: "Caçador Rank D", min: 400,   color: "#4ade80" },
  { key: "C",  name: "Caçador Rank C", min: 1200,  color: "#38bdf8" },
  { key: "B",  name: "Caçador Rank B", min: 2800,  color: "#a78bfa" },
  { key: "A",  name: "Caçador Rank A", min: 5500,  color: "#f472b6" },
  { key: "S",  name: "Caçador Rank S", min: 10000, color: "#facc15" },
  { key: "SS", name: "Monarca da França", min: 18000, color: "#f97316" }
];

const NPC_NAMES = ["Pierre", "Marie", "Jean", "Sophie", "Louis", "Camille", "Antoine", "Juliette"];
const CONVO_INTROS = [
  "Você cruza com {name} numa rua de Paris.",
  "{name} puxa assunto na padaria.",
  "{name} te liga no telefone.",
  "Você encontra {name} num café.",
  "{name} te recebe na casa da família em Lyon.",
  "Na fila do museu, {name} vem falar com você."
];

const CONVO_BLOCKS = [
  { req: "salutations", tag: "greet", turns: [
    { npc: { wo: "Bonjour ! Ça va ?", fr: "Bom dia! Tudo bem?" },
      replies: [{ wo: "Ça va bien !", fr: "Tudo bem!", task: "Responda que está tudo bem" }] }
  ]},
  { req: "salutations", tag: "greet", turns: [
    { npc: { wo: "Bonsoir !", fr: "Boa noite!" },
      replies: [{ wo: "Bonsoir ! Ça va ?", fr: "Boa noite! Tudo bem?", task: "Cumprimente e pergunte se está tudo bem" }] }
  ]},
  { req: "salutations", tag: "bye", turns: [
    { npc: { wo: "Au revoir ! À bientôt !", fr: "Tchau! Até breve!" },
      replies: [{ wo: "À bientôt !", fr: "Até breve!", task: "Diga até breve" }] }
  ]},
  { req: "salutations", tag: "bye", turns: [
    { npc: { wo: "Merci ! Au revoir !", fr: "Obrigado! Tchau!" },
      replies: [{ wo: "De rien ! Au revoir !", fr: "De nada! Tchau!", task: "Responda de nada e se despeça" }] }
  ]},
  { req: "presentation", turns: [
    { npc: { wo: "Comment tu t'appelles ?", fr: "Como você se chama?" },
      replies: [{ wo: "Je m'appelle Ana", fr: "Meu nome é Ana", task: "Diga que seu nome é Ana" }] }
  ]},
  { req: "presentation", turns: [
    { npc: { wo: "Où habites-tu ?", fr: "Onde você mora?" },
      replies: [{ wo: "J'habite à Paris", fr: "Moro em Paris", task: "Responda que mora em Paris" }] }
  ]},
  { req: "presentation", turns: [
    { npc: { wo: "D'où viens-tu ?", fr: "De onde você vem?" },
      replies: [{ wo: "Je viens du Brésil", fr: "Venho do Brasil", task: "Responda que vem do Brasil" }] }
  ]},
  { req: "presentation", turns: [
    { npc: { wo: "Tu parles français ?", fr: "Você fala francês?" },
      replies: [
        { wo: "Un petit peu", fr: "Um pouquinho", task: "Responda: um pouquinho" },
        { wo: "Oui", fr: "Sim", task: "Responda simplesmente sim" }
      ] }
  ]},
  { req: "famille", turns: [
    { npc: { wo: "Qui est-ce ?", fr: "Quem é?" },
      replies: [
        { wo: "C'est mon papa", fr: "É meu pai", task: "Responda: é seu pai" },
        { wo: "C'est ma maman", fr: "É minha mãe", task: "Responda: é sua mãe" },
        { wo: "C'est mon frère", fr: "É meu irmão", task: "Responda: é seu irmão" },
        { wo: "C'est mon ami", fr: "É meu amigo", task: "Responda: é seu amigo" }
      ] }
  ]},
  { req: "nourriture", turns: [
    { npc: { wo: "Tu veux du café ?", fr: "Você quer café?" },
      replies: [
        { wo: "Oui, merci !", fr: "Sim, obrigado!", task: "Responda sim e agradeça" },
        { wo: "Non, merci", fr: "Não, obrigado", task: "Responda não e agradeça" }
      ] }
  ]},
  { req: "nourriture", turns: [
    { npc: { wo: "C'est bon ?", fr: "Está gostoso?" },
      replies: [{ wo: "C'est délicieux !", fr: "Está uma delícia!", task: "Responda que está uma delícia" }] }
  ]},
  { req: "verbes", turns: [
    { npc: { wo: "Qu'est-ce que tu veux ?", fr: "O que você quer?" },
      replies: [
        { wo: "Je veux manger", fr: "Quero comer", task: "Diga que quer comer" },
        { wo: "Je veux boire", fr: "Quero beber", task: "Diga que quer beber" },
        { wo: "Je veux dormir", fr: "Quero dormir", task: "Diga que quer dormir" }
      ] }
  ]},
  { req: "phrases", turns: [
    { npc: { wo: "Qu'est-ce que c'est ?", fr: "O que é isso?" },
      replies: [
        { wo: "C'est le pain", fr: "É o pão", task: "Responda: é o pão" },
        { wo: "C'est le fromage", fr: "É o queijo", task: "Responda: é o queijo" },
        { wo: "C'est l'eau", fr: "É a água", task: "Responda: é a água" }
      ] }
  ]},
  { req: "phrases", turns: [
    { npc: { wo: "C'est combien ?", fr: "Quanto custa?" },
      replies: [{ wo: "C'est cher !", fr: "Está caro!", task: "Responda que está caro" }] }
  ]},
  { req: "phrases", turns: [
    { npc: { wo: "Merci beaucoup !", fr: "Muito obrigado!" },
      replies: [{ wo: "De rien", fr: "De nada", task: "Responda: de nada" }] }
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
