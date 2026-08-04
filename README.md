# 🦁 Jàng Wolof — Apprends le wolof en t'amusant

Une application web ludique, inspirée de Duolingo, pour apprendre le **wolof** (langue du Sénégal, de la Gambie et de la Mauritanie) depuis le français.

🌐 **Site en ligne : <https://kazza2115.github.io/Wolof-oooooooooooo/>** — fonctionne sur téléphone comme sur ordinateur.

🌍 **Trois cours dans la même application** : sur l'écran d'accueil, choisis 🦁 **Wolof** (depuis le français), 🦜 **Português brésilien** (depuis le français) ou 🗼 **Français** (depuis le portugais brésilien — l'interface entière passe en portugais pour ce cours, prononciation par les vraies voix françaises du navigateur). Un seul compte, une progression séparée par cours. Le moteur `js/app.js` est partagé et traduisible : chaque cours est un paquet de données (`js/data.js`, `js/data-br.js`, `js/data-fr.js`) avec son éventuel dictionnaire d'interface (`config.ui`).

## ⚔️ Comptes et rangs (façon Solo Leveling)

- **Comptes de chasseurs avec connexion** : crée ton profil (nom + avatar + **mot de passe**) ; le mot de passe est haché (SHA-256 salé, jamais stocké en clair) et demandé à la connexion. La session reste ouverte jusqu'à la déconnexion (fenêtre de statut → Se déconnecter). Plusieurs comptes peuvent coexister sur le même appareil, chacun protégé.
- **Multi-appareils** : les données restent dans le navigateur (le site n'a pas de serveur) ; le code de sauvegarde de la fenêtre de statut transfère tout le profil d'un appareil à l'autre. Pour une synchronisation automatique, il faudrait brancher un service gratuit type Supabase (voir le dépôt).
- **Points** : chaque bonne réponse rapporte des points, avec **bonus de combo** quand tu enchaînes les réponses justes (x3, x5, x10), un bonus de fin de leçon et un bonus « sans faute ».
- **Rangs** : E → D → C → B → A → S → 👑 Monarque du Wolof, avec animation de montée en rang.
- **Fenêtre de statut** : rang, progression vers le rang suivant, statistiques (bonnes réponses, meilleur combo, précision, série de jours) et classement des chasseurs de l'appareil.
- **Code de sauvegarde** : depuis la fenêtre de statut, copie un code et importe-le sur un autre appareil pour retrouver ta progression (le site n'a pas de serveur : les données sont stockées dans le navigateur).

## 🎮 Trois façons d'apprendre

- **📚 Parcours de leçons** : le mode principal, avec des **examens obligatoires** — pour débloquer une nouvelle unité, il faut réussir l'examen de l'unité précédente (12 questions difficiles, 3 erreurs maximum, pas de bouton « Passer »).
- **🔁 Apprentissage en chaîne** : chaque mot de l'unité doit être réussi plusieurs fois d'affilée pour être maîtrisé ; une seule erreur et son compteur repart à zéro. On répète jusqu'à ce que ça rentre totalement.
- **💬 Conversation** : des dialogues audio **générés aléatoirement** — interlocuteur, contexte, scènes, ordre et réponses tirés au sort à chaque partie, uniquement avec les mots des unités déjà apprises (plus tu progresses, plus les dialogues s'enrichissent). Deux niveaux : **🎲 normale** (répondre en QCM ou en construisant la phrase) et **🔥 difficile** (toutes les réponses s'écrivent au clavier). Se débloque en réussissant le premier examen.
- **Le hasard partout** : ordre et types d'exercices retirés au sort à chaque session (jamais deux exercices de suite sur le même mot), examens à tirage aléatoire, mode chaîne imprévisible — deux sessions ne se ressemblent jamais.
- **Leçons cohérentes** : chaque question est apprise avec sa réponse dans la même leçon (« Fan nga dëkk ? » et « Dakar laa dëkk » s'apprennent ensemble).

## ✨ Fonctionnalités

- **Parcours de leçons** : 7 unités thématiques (salutations, se présenter, nombres, famille, nourriture, verbes, phrases utiles), chacune découpée en 3 leçons qui se débloquent au fur et à mesure.
- **9 types d'exercices**, mélangés différemment d'une leçon à l'autre :
  - ✨ **Carte de découverte** : le mot, sa prononciation traditionnelle et les règles de lecture des lettres wolof qu'il contient ;
  - 🔤 **Traduction en QCM** dans les deux sens (wolof → français et français → wolof) ;
  - ✍️ **Choix de la bonne orthographe** parmi des variantes proches (pièges sur ë, ñ, à, doubles lettres…) ;
  - 🧩 **Construction de phrase** à partir d'une banque de mots (avec mots pièges) ;
  - ⌨️ **Écriture au clavier** avec boutons pour les lettres spéciales du wolof (à, é, ë, ó, ñ) et tolérance intelligente : une réponse juste mais mal accentuée est acceptée avec un rappel de la bonne orthographe ;
  - 🔊 **Écoute** : reconnaître la phrase entendue ;
  - 🕳️ **Phrase à trou** : retrouver le mot manquant d'une phrase ;
  - ⚖️ **Vrai ou faux** sur une traduction proposée ;
  - 🔗 **Association de paires** wolof ↔ français en fin de leçon.
- **Prononciation par des locuteurs natifs** : 41 des 67 entrées sont prononcées par de vrais locuteurs wolof (enregistrements libres de Wikimedia Commons et Lingua Libre, convertis en MP3 — crédits dans `audio/CREDITS.md`). Pour les autres, la synthèse vocale prend le relais avec un texte réglé mot par mot pour s'approcher du wolof réel. Le guide phonétique écrit reste fidèle au wolof parlé (voyelles longues étirées, consonnes doublées appuyées, « x » guttural comme la jota, « j » = dj, « c » = tch, « ñ » = gn) et les règles de lecture s'affichent sur les cartes de découverte.
- **Anti-triche** : les exercices où l'on écrit soi-même le wolof (clavier, construction de phrase) n'affichent ni la phonétique ni l'audio, qui révéleraient la réponse.
- **Gamification** : XP, série de jours (🔥), 5 cœurs par leçon, couronnes sur les leçons terminées, écran de victoire avec précision.
- **Répétition intelligente** : un exercice raté est automatiquement reposé en fin de leçon.
- **Progression sauvegardée** dans le navigateur (localStorage) — aucun compte nécessaire.
- **Raccourcis clavier** : touches 1–4 pour choisir une réponse, Entrée pour valider/continuer.

## 🚀 Lancer l'application

Aucune installation ni dépendance : c'est du HTML/CSS/JavaScript pur.

```bash
# Option 1 : ouvrir directement
open index.html          # macOS
xdg-open index.html      # Linux

# Option 2 : petit serveur local
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## 🔊 À propos de la prononciation

Aucune voix wolof n'existe dans les navigateurs. L'application lit donc le **guide phonétique** (écrit à la française, ex. « djeu-reu-djeuf » pour *jërëjëf*) avec une voix française : c'est une approximation utile pour démarrer. Le guide phonétique écrit reste affiché partout, même sans synthèse vocale.

## 📁 Structure du projet

```
index.html      # Les 3 écrans (accueil, leçon, résultats)
css/style.css   # Style type Duolingo (vert, boutons 3D, bulles de leçon)
js/data.js      # Contenu pédagogique : unités, vocabulaire, phonétique
js/app.js       # Moteur : génération d'exercices, correction, gamification
```

## ➕ Ajouter du contenu

Ajoute simplement une entrée dans `js/data.js` :

```js
{ wo: "Teranga", fr: "Hospitalité", phon: "té-ran-ga" }
```

Les exercices (QCM, orthographe, écoute, écriture…) sont générés automatiquement à partir de chaque entrée. Tu peux aussi ajouter une unité complète en suivant le modèle existant.

*Ndank ndank mooy jàpp golo ci ñaay* — petit à petit, on attrape le singe dans la brousse. 🐒
