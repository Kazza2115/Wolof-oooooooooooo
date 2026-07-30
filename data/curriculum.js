/* =========================================================================
   Jàng Wolof — Programme d'apprentissage
   -------------------------------------------------------------------------
   Chaque entrée de vocabulaire :
     w : le mot / la phrase en wolof (orthographe officielle du Sénégal)
     f : la traduction française
     p : la prononciation approchée, à lire « à la française »
     n : (optionnel) une note de culture ou de grammaire
   ========================================================================= */

const CURRICULUM = [
  /* ------------------------------------------------------------------ 1 */
  {
    id: 'u1',
    title: 'Nuyoo',
    subtitle: 'Saluer',
    icon: '👋',
    color: '#58cc02',
    lessons: [
      {
        id: 'u1l1',
        title: 'Bonjour !',
        words: [
          { w: 'Salaam alekum', f: 'Bonjour', p: 'sa-lâm a-lé-koum', n: 'La salutation la plus courante : « que la paix soit sur toi ». On répond toujours Malekum salaam.' },
          { w: 'Malekum salaam', f: 'Bonjour (en réponse)', p: 'ma-lé-koum sa-lâm' },
          { w: 'Waaw', f: 'Oui', p: 'wâw', n: 'Les voyelles doublées se prononcent longues : aa = a tenu.' },
          { w: 'Déedéet', f: 'Non', p: 'dé-dét' },
          { w: 'Jërëjëf', f: 'Merci', p: 'djeu-reu-djeuf', n: 'j se prononce « dj », ë se prononce « eu ».' },
          { w: 'Baax', f: 'Bien, bon', p: 'bâkh', n: 'x se prononce comme la jota espagnole ou le ch allemand.' },
        ],
        phrases: [
          { w: 'Na nga def?', f: 'Comment vas-tu ?', p: 'na nga déf' },
          { w: 'Maa ngi fi', f: 'Je vais bien', p: 'mâ-ngui fi', n: 'Littéralement « je suis ici ». C\'est la réponse habituelle.' },
          { w: 'Maa ngi fi rekk', f: 'Je vais bien, tout simplement', p: 'mâ-ngui fi rèkk' },
          { w: 'Jërëjëf lool', f: 'Merci beaucoup', p: 'djeu-reu-djeuf lôl' },
        ],
      },
      {
        id: 'u1l2',
        title: 'Au revoir',
        words: [
          { w: 'Ba beneen', f: 'Au revoir', p: 'ba bè-nèn', n: 'Littéralement « jusqu\'à une autre fois ».' },
          { w: 'Ba suba', f: 'À demain matin', p: 'ba sou-ba' },
          { w: 'Baal ma', f: 'Excuse-moi', p: 'bâl ma' },
          { w: 'Noo ko bokk', f: 'Je t\'en prie', p: 'nô ko bokk', n: 'Réponse à jërëjëf : « nous le partageons ».' },
          { w: 'Jamm rekk', f: 'La paix seulement', p: 'djamm rèkk', n: 'Formule très fréquente pour dire que tout va bien.' },
          { w: 'Su la neexee', f: 'S\'il te plaît', p: 'sou la nè-khè', n: 'Littéralement « si cela te plaît ».' },
        ],
        phrases: [
          { w: 'Ba beneen yoon', f: 'À la prochaine fois', p: 'ba bè-nèn yôn' },
          { w: 'Baal ma, dégguma', f: 'Excuse-moi, je ne comprends pas', p: 'bâl ma, dég-gou-ma' },
          { w: 'Jërëjëf, ba beneen', f: 'Merci, au revoir', p: 'djeu-reu-djeuf, ba bè-nèn' },
        ],
      },
      {
        id: 'u1l3',
        title: 'Des nouvelles',
        words: [
          { w: 'Ana', f: 'Où est... ?', p: 'a-na' },
          { w: 'Sa', f: 'Ton, ta', p: 'sa' },
          { w: 'Kër', f: 'Maison, foyer', p: 'kèr' },
          { w: 'Tey', f: 'Aujourd\'hui', p: 'tèy' },
          { w: 'Ëllëg', f: 'Demain', p: 'eul-leug' },
          { w: 'Démb', f: 'Hier', p: 'démb' },
          { w: 'Guddi', f: 'La nuit', p: 'goud-di' },
        ],
        phrases: [
          { w: 'Ana sa kër?', f: 'Où est ta maison ?', p: 'a-na sa kèr' },
          { w: 'Naka waa kër ga?', f: 'Comment va la famille ?', p: 'na-ka wâ kèr ga', n: 'waa kër ga = « les gens de la maison ».' },
          { w: 'Ñu ngi fi', f: 'Ils vont bien', p: 'gnou-ngui fi', n: 'ñ se prononce « gn » comme dans agneau.' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    id: 'u2',
    title: 'Sama tur',
    subtitle: 'Se présenter',
    icon: '🙋',
    color: '#1cb0f6',
    lessons: [
      {
        id: 'u2l1',
        title: 'Ton nom',
        words: [
          { w: 'Tur', f: 'Le nom', p: 'tour' },
          { w: 'Man', f: 'Moi', p: 'man' },
          { w: 'Yow', f: 'Toi', p: 'yow' },
          { w: 'Moom', f: 'Lui, elle', p: 'môm' },
          { w: 'Xale', f: 'Enfant, jeune', p: 'kha-lè' },
          { w: 'Tudd', f: 'S\'appeler', p: 'toudd' },
        ],
        phrases: [
          { w: 'Naka nga tudd?', f: 'Comment t\'appelles-tu ?', p: 'na-ka nga toudd' },
          { w: 'Maa ngi tudd Awa', f: 'Je m\'appelle Awa', p: 'mâ-ngui toudd A-wa' },
          { w: 'Yow, naka nga tudd?', f: 'Et toi, comment t\'appelles-tu ?', p: 'yow, na-ka nga toudd' },
        ],
      },
      {
        id: 'u2l2',
        title: 'D\'où viens-tu ?',
        words: [
          { w: 'Fan', f: 'Où', p: 'fan' },
          { w: 'Dëkk', f: 'Habiter, ville', p: 'deukk' },
          { w: 'Réew', f: 'Le pays', p: 'réw' },
          { w: 'Senegaal', f: 'Le Sénégal', p: 'sé-né-gâl' },
          { w: 'Ndakaaru', f: 'Dakar', p: 'nda-kâ-rou' },
          { w: 'Faraas', f: 'La France', p: 'fa-râss' },
        ],
        phrases: [
          { w: 'Fan nga dëkk?', f: 'Où habites-tu ?', p: 'fan nga deukk' },
          { w: 'Maa ngi dëkk Ndakaaru', f: 'J\'habite à Dakar', p: 'mâ-ngui deukk nda-kâ-rou' },
          { w: 'Waa Senegaal laa', f: 'Je suis Sénégalais', p: 'wâ sé-né-gâl lâ' },
          { w: 'Fan nga jóge?', f: 'D\'où viens-tu ?', p: 'fan nga djo-guè' },
        ],
      },
      {
        id: 'u2l3',
        title: 'Apprendre le wolof',
        words: [
          { w: 'Jàng', f: 'Apprendre, étudier', p: 'djàng' },
          { w: 'Wax', f: 'Parler, dire', p: 'wakh' },
          { w: 'Xam', f: 'Savoir, connaître', p: 'kham' },
          { w: 'Tuuti', f: 'Un peu', p: 'tou-ti' },
          { w: 'Lool', f: 'Beaucoup, très', p: 'lôl' },
          { w: 'Dégg', f: 'Entendre, comprendre', p: 'dégg' },
          { w: 'Ndànk', f: 'Lentement, doucement', p: 'ndànk' },
        ],
        phrases: [
          { w: 'Wolof laa jàng', f: 'J\'apprends le wolof', p: 'wo-lof lâ djàng' },
          { w: 'Xam naa Wolof tuuti', f: 'Je connais un peu le wolof', p: 'kham nâ wo-lof tou-ti' },
          { w: 'Dégg naa la', f: 'Je te comprends', p: 'dégg nâ la' },
          { w: 'Waxal ndànk', f: 'Parle lentement', p: 'wa-khal ndànk' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    id: 'u3',
    title: 'Limu',
    subtitle: 'Les nombres',
    icon: '🔢',
    color: '#ce82ff',
    lessons: [
      {
        id: 'u3l1',
        title: 'De 1 à 5',
        words: [
          { w: 'Benn', f: 'Un (1)', p: 'bènn' },
          { w: 'Ñaar', f: 'Deux (2)', p: 'gnâr' },
          { w: 'Ñett', f: 'Trois (3)', p: 'gnètt' },
          { w: 'Ñeent', f: 'Quatre (4)', p: 'gnènt' },
          { w: 'Juróom', f: 'Cinq (5)', p: 'djou-rôm', n: 'Le wolof compte en base 5 : la main entière.' },
        ],
        phrases: [
          { w: 'Ñaata la?', f: 'Combien ça coûte ?', p: 'gnâ-ta la' },
          { w: 'Am naa ñaar doom', f: 'J\'ai deux enfants', p: 'am nâ gnâr dôm' },
        ],
      },
      {
        id: 'u3l2',
        title: 'De 6 à 10',
        words: [
          { w: 'Juróom-benn', f: 'Six (6)', p: 'djou-rôm-bènn', n: '5 + 1 : la logique reste la même jusqu\'à 9.' },
          { w: 'Juróom-ñaar', f: 'Sept (7)', p: 'djou-rôm-gnâr' },
          { w: 'Juróom-ñett', f: 'Huit (8)', p: 'djou-rôm-gnètt' },
          { w: 'Juróom-ñeent', f: 'Neuf (9)', p: 'djou-rôm-gnènt' },
          { w: 'Fukk', f: 'Dix (10)', p: 'foukk' },
          { w: 'Dara', f: 'Rien', p: 'da-ra' },
        ],
        phrases: [
          { w: 'Juróom-ñaar la', f: 'C\'est sept', p: 'djou-rôm-gnâr la' },
          { w: 'Amul dara', f: 'Il n\'y a rien', p: 'a-moul da-ra' },
        ],
      },
      {
        id: 'u3l3',
        title: 'Au-delà de dix',
        words: [
          { w: 'Fukk ak benn', f: 'Onze (11)', p: 'foukk ak bènn', n: 'ak = « et ». Dix et un.' },
          { w: 'Fukk ak juróom', f: 'Quinze (15)', p: 'foukk ak djou-rôm' },
          { w: 'Ñaar fukk', f: 'Vingt (20)', p: 'gnâr foukk' },
          { w: 'Ñett fukk', f: 'Trente (30)', p: 'gnètt foukk' },
          { w: 'Téeméer', f: 'Cent (100)', p: 'té-mér' },
          { w: 'Junni', f: 'Mille (1000)', p: 'djoun-ni' },
        ],
        phrases: [
          { w: 'Téeméer ak fukk', f: 'Cent dix', p: 'té-mér ak foukk' },
          { w: 'Ñaata at nga am?', f: 'Quel âge as-tu ?', p: 'gnâ-ta at nga am', n: 'at = « année ».' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    id: 'u4',
    title: 'Njaboot',
    subtitle: 'La famille',
    icon: '👨‍👩‍👧',
    color: '#ff9600',
    lessons: [
      {
        id: 'u4l1',
        title: 'Les parents',
        words: [
          { w: 'Baay', f: 'Le père', p: 'bâï' },
          { w: 'Yaay', f: 'La mère', p: 'yâï' },
          { w: 'Doom', f: 'L\'enfant', p: 'dôm' },
          { w: 'Njaboot', f: 'La famille, le foyer', p: 'ndja-bôt' },
          { w: 'Maam', f: 'Le grand-parent', p: 'mâm' },
          { w: 'Sama', f: 'Mon, ma', p: 'sa-ma' },
        ],
        phrases: [
          { w: 'Sama baay la', f: 'C\'est mon père', p: 'sa-ma bâï la' },
          { w: 'Ana sa yaay?', f: 'Où est ta mère ?', p: 'a-na sa yâï' },
          { w: 'Sama njaboot la', f: 'C\'est ma famille', p: 'sa-ma ndja-bôt la' },
        ],
      },
      {
        id: 'u4l2',
        title: 'Frères et amis',
        words: [
          { w: 'Rakk', f: 'Frère ou sœur cadet', p: 'rakk' },
          { w: 'Mag', f: 'Frère ou sœur aîné', p: 'mag', n: 'mag veut aussi dire « grand, âgé ». L\'âge structure les relations.' },
          { w: 'Xarit', f: 'L\'ami', p: 'kha-rit' },
          { w: 'Jabar', f: 'L\'épouse', p: 'dja-bar' },
          { w: 'Jëkkër', f: 'Le mari', p: 'djeuk-keur' },
          { w: 'Am', f: 'Avoir', p: 'am' },
        ],
        phrases: [
          { w: 'Sama xarit la', f: 'C\'est mon ami', p: 'sa-ma kha-rit la' },
          { w: 'Am naa ñett rakk', f: 'J\'ai trois cadets', p: 'am nâ gnètt rakk' },
          { w: 'Sama mag la', f: 'C\'est mon aîné', p: 'sa-ma mag la' },
        ],
      },
      {
        id: 'u4l3',
        title: 'Parler de soi',
        words: [
          { w: 'At', f: 'L\'année', p: 'at' },
          { w: 'Nijaay', f: 'L\'oncle maternel', p: 'ni-djâï' },
          { w: 'Bàjjan', f: 'La tante paternelle', p: 'bàdj-djan' },
          { w: 'Gone', f: 'Le gamin', p: 'go-nè' },
          { w: 'Ndaw', f: 'Jeune', p: 'ndaw' },
        ],
        phrases: [
          { w: 'Am naa ñaar fukk at', f: 'J\'ai vingt ans', p: 'am nâ gnâr foukk at' },
          { w: 'Sama nijaay la', f: 'C\'est mon oncle', p: 'sa-ma ni-djâï la' },
          { w: 'Ndaw laa', f: 'Je suis jeune', p: 'ndaw lâ' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    id: 'u5',
    title: 'Lekk',
    subtitle: 'Manger et boire',
    icon: '🍚',
    color: '#ff4b4b',
    lessons: [
      {
        id: 'u5l1',
        title: 'À table',
        words: [
          { w: 'Lekk', f: 'Manger', p: 'lèkk' },
          { w: 'Naan', f: 'Boire', p: 'nân' },
          { w: 'Ndox', f: 'L\'eau', p: 'ndokh' },
          { w: 'Ceeb', f: 'Le riz', p: 'tchèb', n: 'c se prononce toujours « tch ».' },
          { w: 'Jën', f: 'Le poisson', p: 'djeun' },
          { w: 'Mburu', f: 'Le pain', p: 'mbou-rou' },
          { w: 'Bëgg', f: 'Vouloir, aimer', p: 'beugg' },
        ],
        phrases: [
          { w: 'Bëgg naa ndox', f: 'Je veux de l\'eau', p: 'beugg nâ ndokh' },
          { w: 'Damay lekk ceebu jën', f: 'Je mange du riz au poisson', p: 'da-maï lèkk tchè-bou djeun', n: 'Le ceebu jën est le plat national sénégalais.' },
          { w: 'Neex na!', f: 'C\'est délicieux !', p: 'nèkh na' },
        ],
      },
      {
        id: 'u5l2',
        title: 'Au petit-déjeuner',
        words: [
          { w: 'Meew', f: 'Le lait', p: 'mèw' },
          { w: 'Suukar', f: 'Le sucre', p: 'sou-kar' },
          { w: 'Attaya', f: 'Le thé', p: 'at-ta-ya', n: 'Le thé à la menthe se partage en trois tournées.' },
          { w: 'Kafe', f: 'Le café', p: 'ka-fè' },
          { w: 'Nen', f: 'L\'œuf', p: 'nèn' },
          { w: 'Yapp', f: 'La viande', p: 'yapp' },
          { w: 'Soow', f: 'Le lait caillé', p: 'sôw' },
        ],
        phrases: [
          { w: 'Bëgg naa attaya', f: 'Je veux du thé', p: 'beugg nâ at-ta-ya' },
          { w: 'Naan naa kafe', f: 'J\'ai bu du café', p: 'nân nâ ka-fè' },
          { w: 'Amul suukar', f: 'Il n\'y a pas de sucre', p: 'a-moul sou-kar' },
        ],
      },
      {
        id: 'u5l3',
        title: 'Faim et soif',
        words: [
          { w: 'Xiif', f: 'Avoir faim', p: 'khîf' },
          { w: 'Mar', f: 'Avoir soif', p: 'mar' },
          { w: 'Ndékki', f: 'Le petit-déjeuner', p: 'ndék-ki' },
          { w: 'Añ', f: 'Le déjeuner', p: 'agn' },
          { w: 'Reer', f: 'Le dîner', p: 'rèr' },
          { w: 'Neex', f: 'Être bon, délicieux', p: 'nèkh' },
        ],
        phrases: [
          { w: 'Xiif naa', f: 'J\'ai faim', p: 'khîf nâ' },
          { w: 'Mar naa lool', f: 'J\'ai très soif', p: 'mar nâ lôl' },
          { w: 'Lekk nga?', f: 'As-tu mangé ?', p: 'lèkk nga' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 6 */
  {
    id: 'u6',
    title: 'Marse',
    subtitle: 'Au marché',
    icon: '🧺',
    color: '#2ec4b6',
    lessons: [
      {
        id: 'u6l1',
        title: 'Acheter',
        words: [
          { w: 'Marse', f: 'Le marché', p: 'mar-sè' },
          { w: 'Jënd', f: 'Acheter', p: 'djeund' },
          { w: 'Jaay', f: 'Vendre', p: 'djâï' },
          { w: 'Xaalis', f: 'L\'argent', p: 'khâ-liss' },
          { w: 'Seer', f: 'Être cher', p: 'sèr' },
          { w: 'Yomb', f: 'Être facile, bon marché', p: 'yomb' },
        ],
        phrases: [
          { w: 'Bëgg naa jënd jën', f: 'Je veux acheter du poisson', p: 'beugg nâ djeund djeun' },
          { w: 'Ñaata la?', f: 'Combien ça coûte ?', p: 'gnâ-ta la' },
          { w: 'Seer na lool', f: 'C\'est trop cher', p: 'sèr na lôl' },
        ],
      },
      {
        id: 'u6l2',
        title: 'Les produits',
        words: [
          { w: 'Tamaate', f: 'La tomate', p: 'ta-mâ-tè' },
          { w: 'Soble', f: 'L\'oignon', p: 'so-blè' },
          { w: 'Xorom', f: 'Le sel', p: 'kho-rom' },
          { w: 'Diw', f: 'L\'huile', p: 'diw' },
          { w: 'Gerte', f: 'L\'arachide', p: 'guèr-tè', n: 'g reste toujours dur, comme dans gare.' },
          { w: 'Mango', f: 'La mangue', p: 'man-go' },
        ],
        phrases: [
          { w: 'Bëgg naa tamaate', f: 'Je veux des tomates', p: 'beugg nâ ta-mâ-tè' },
          { w: 'Amul xorom', f: 'Il n\'y a pas de sel', p: 'a-moul kho-rom' },
          { w: 'Jënd naa mango', f: 'J\'ai acheté des mangues', p: 'djeund nâ man-go' },
        ],
      },
      {
        id: 'u6l3',
        title: 'Marchander',
        words: [
          { w: 'Wàññi', f: 'Baisser le prix', p: 'wàgn-gni' },
          { w: 'Waxaale', f: 'Marchander', p: 'wa-khâ-lè', n: 'Marchander fait partie du jeu au marché.' },
          { w: 'Jox', f: 'Donner', p: 'djokh' },
          { w: 'Yépp', f: 'Tout', p: 'yépp' },
          { w: 'Beneen', f: 'Un autre', p: 'bè-nèn' },
        ],
        phrases: [
          { w: 'Wàññil ma', f: 'Baisse-moi le prix', p: 'wàgn-gnil ma' },
          { w: 'Joxal ma benn', f: 'Donne-m\'en un', p: 'djo-khal ma bènn' },
          { w: 'Bëgg naa beneen', f: 'J\'en veux un autre', p: 'beugg nâ bè-nèn' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 7 */
  {
    id: 'u7',
    title: 'Dem',
    subtitle: 'Se déplacer',
    icon: '🚌',
    color: '#f4a261',
    lessons: [
      {
        id: 'u7l1',
        title: 'Aller et venir',
        words: [
          { w: 'Dem', f: 'Aller, partir', p: 'dèm' },
          { w: 'Ñëw', f: 'Venir', p: 'gneuw' },
          { w: 'Taxaw', f: 'S\'arrêter, se lever', p: 'ta-khaw' },
          { w: 'Toog', f: 'S\'asseoir', p: 'tôg' },
          { w: 'Yoon', f: 'Le chemin, la route', p: 'yôn' },
          { w: 'Kaar', f: 'Le car, le bus', p: 'kâr' },
        ],
        phrases: [
          { w: 'Maa ngi dem marse', f: 'Je vais au marché', p: 'mâ-ngui dèm mar-sè' },
          { w: 'Ñëwal fii', f: 'Viens ici', p: 'gneu-wal fî' },
          { w: 'Taxawal fii', f: 'Arrête-toi ici', p: 'ta-kha-wal fî' },
        ],
      },
      {
        id: 'u7l2',
        title: 'Les lieux',
        words: [
          { w: 'Lekool', f: 'L\'école', p: 'lè-kôl' },
          { w: 'Lopitaal', f: 'L\'hôpital', p: 'lo-pi-tâl' },
          { w: 'Butik', f: 'La boutique', p: 'bou-tik' },
          { w: 'Jumaa', f: 'La mosquée', p: 'djou-mâ' },
          { w: 'Tefes', f: 'La plage', p: 'tè-fèss' },
          { w: 'Néeg', f: 'La chambre', p: 'nég' },
        ],
        phrases: [
          { w: 'Fan la lekool bi?', f: 'Où est l\'école ?', p: 'fan la lè-kôl bi' },
          { w: 'Maa ngi dem kër', f: 'Je rentre à la maison', p: 'mâ-ngui dèm kèr' },
          { w: 'Bëgg naa dem tefes', f: 'Je veux aller à la plage', p: 'beugg nâ dèm tè-fèss' },
        ],
      },
      {
        id: 'u7l3',
        title: 'Loin ou près',
        words: [
          { w: 'Fii', f: 'Ici', p: 'fî' },
          { w: 'Fale', f: 'Là-bas', p: 'fa-lè' },
          { w: 'Sori', f: 'Être loin', p: 'so-ri' },
          { w: 'Jege', f: 'Être proche', p: 'djè-guè' },
          { w: 'Gaaw', f: 'Être rapide', p: 'gâw' },
          { w: 'Suba', f: 'Le matin', p: 'sou-ba' },
        ],
        phrases: [
          { w: 'Sori na?', f: 'Est-ce loin ?', p: 'so-ri na' },
          { w: 'Jege na fii', f: 'C\'est près d\'ici', p: 'djè-guè na fî' },
          { w: 'Ci suba', f: 'Le matin', p: 'tchi sou-ba' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 8 */
  {
    id: 'u8',
    title: 'Bés bu nekk',
    subtitle: 'La vie quotidienne',
    icon: '🎨',
    color: '#e76f51',
    lessons: [
      {
        id: 'u8l1',
        title: 'Les couleurs',
        words: [
          { w: 'Weex', f: 'Blanc', p: 'wèkh' },
          { w: 'Ñuul', f: 'Noir', p: 'gnoul' },
          { w: 'Xonq', f: 'Rouge', p: 'khonk', n: 'q est un k prononcé plus au fond de la gorge.' },
          { w: 'Wert', f: 'Vert', p: 'wèrt' },
          { w: 'Bulo', f: 'Bleu', p: 'bou-lo' },
          { w: 'Melo', f: 'La couleur', p: 'mè-lo' },
        ],
        phrases: [
          { w: 'Xonq na', f: 'C\'est rouge', p: 'khonk na' },
          { w: 'Sama mbubb bu weex', f: 'Mon boubou blanc', p: 'sa-ma mboubb bou wèkh' },
          { w: 'Bëgg naa bulo', f: 'J\'aime le bleu', p: 'beugg nâ bou-lo' },
        ],
      },
      {
        id: 'u8l2',
        title: 'Les actions',
        words: [
          { w: 'Liggéey', f: 'Travailler', p: 'lig-guéï' },
          { w: 'Nelaw', f: 'Dormir', p: 'nè-law' },
          { w: 'Fecc', f: 'Danser', p: 'fètch' },
          { w: 'Woy', f: 'Chanter', p: 'woï' },
          { w: 'Fo', f: 'Jouer', p: 'fo' },
          { w: 'Gis', f: 'Voir', p: 'guiss' },
        ],
        phrases: [
          { w: 'Damay liggéey', f: 'Je travaille', p: 'da-maï lig-guéï' },
          { w: 'Bëgg naa fecc', f: 'J\'aime danser', p: 'beugg nâ fètch' },
          { w: 'Nelaw naa bu baax', f: 'J\'ai bien dormi', p: 'nè-law nâ bou bâkh' },
        ],
      },
      {
        id: 'u8l3',
        title: 'Dire ce qu\'on pense',
        words: [
          { w: 'Rafet', f: 'Être beau', p: 'ra-fèt' },
          { w: 'Jafe', f: 'Être difficile', p: 'dja-fè' },
          { w: 'Bare', f: 'Être nombreux', p: 'ba-rè' },
          { w: 'Tàng', f: 'Être chaud', p: 'tàng' },
          { w: 'Sedd', f: 'Être froid', p: 'sèdd' },
          { w: 'Metti', f: 'Être douloureux', p: 'mèt-ti' },
        ],
        phrases: [
          { w: 'Rafet na!', f: 'C\'est beau !', p: 'ra-fèt na' },
          { w: 'Wolof yomb na', f: 'Le wolof est facile', p: 'wo-lof yomb na' },
          { w: 'Jafe na tuuti', f: 'C\'est un peu difficile', p: 'dja-fè na tou-ti' },
          { w: 'Tàng na lool', f: 'Il fait très chaud', p: 'tàng na lôl' },
        ],
      },
    ],
  },
];

/* =========================================================================
   Guide de prononciation — l'alphabet wolof officiel
   ========================================================================= */

const ALPHABET = [
  { l: 'a', s: 'a de patte', ex: 'baax (bien)' },
  { l: 'à', s: 'a suivi d\'une consonne double', ex: 'jàng (apprendre)' },
  { l: 'aa', s: 'a long, tenu', ex: 'waaw (oui)' },
  { l: 'b', s: 'b de bon', ex: 'baay (père)' },
  { l: 'c', s: 'tch de tchèque', ex: 'ceeb (riz)' },
  { l: 'd', s: 'd de dos', ex: 'dem (aller)' },
  { l: 'e', s: 'è de père', ex: 'nen (œuf)' },
  { l: 'é', s: 'é de blé', ex: 'téeméer (cent)' },
  { l: 'ë', s: 'eu de peur', ex: 'jërëjëf (merci)' },
  { l: 'f', s: 'f de feu', ex: 'fan (où)' },
  { l: 'g', s: 'g toujours dur, de gare', ex: 'gerte (arachide)' },
  { l: 'i', s: 'i de lit', ex: 'fii (ici)' },
  { l: 'j', s: 'dj de djembé', ex: 'jën (poisson)' },
  { l: 'k', s: 'k de kilo', ex: 'kër (maison)' },
  { l: 'l', s: 'l de lune', ex: 'lekk (manger)' },
  { l: 'm', s: 'm de main', ex: 'mag (aîné)' },
  { l: 'n', s: 'n de nid', ex: 'naan (boire)' },
  { l: 'ñ', s: 'gn d\'agneau', ex: 'ñaar (deux)' },
  { l: 'ŋ', s: 'ng de parking', ex: 'ŋaam (mâchoire)' },
  { l: 'o', s: 'o ouvert de porte', ex: 'toog (s\'asseoir)' },
  { l: 'ó', s: 'o fermé de dos', ex: 'juróom (cinq)' },
  { l: 'p', s: 'p de porte', ex: 'yapp (viande)' },
  { l: 'q', s: 'k venu du fond de la gorge', ex: 'xonq (rouge)' },
  { l: 'r', s: 'r roulé', ex: 'rafet (beau)' },
  { l: 's', s: 's toujours sourd, de sac', ex: 'sama (mon)' },
  { l: 't', s: 't de table', ex: 'tur (nom)' },
  { l: 'u', s: 'ou de four', ex: 'tuuti (un peu)' },
  { l: 'w', s: 'w de watt', ex: 'wax (parler)' },
  { l: 'x', s: 'kh raclé, comme la jota espagnole', ex: 'xam (savoir)' },
  { l: 'y', s: 'y de yeux', ex: 'yow (toi)' },
];

const PRON_RULES = [
  {
    t: 'Les voyelles doublées sont longues',
    d: 'waaw (« wâw ») dure deux fois plus longtemps que waw. La longueur change le sens du mot, ce n\'est pas un détail.',
  },
  {
    t: 'Les consonnes doublées se prononcent fort',
    d: 'Dans lekk ou yapp, on appuie sur la consonne finale et on marque une brève tension avant de la relâcher.',
  },
  {
    t: 'x et q viennent de la gorge',
    d: 'x est un raclement (xam = « kham »). q est un k articulé encore plus au fond. Ce sont les deux sons les plus étrangers au français.',
  },
  {
    t: 'Trois lettres à ne pas confondre',
    d: 'e = è, é = é, ë = eu. Une seule différence d\'accent et le mot change : ils s\'écrivent tous les trois différemment.',
  },
  {
    t: 'L\'accent tonique tombe sur la première syllabe',
    d: 'On dit JË-rë-jëf, pas jë-rë-JËF. Cela suffit souvent à rendre une phrase compréhensible.',
  },
];
