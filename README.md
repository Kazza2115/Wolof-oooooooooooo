# 🦜 Jàng Wolof

Une application d'apprentissage du wolof pour francophones, dans l'esprit de
Duolingo : des leçons courtes, des exercices variés, et une progression qui
donne envie de revenir le lendemain.

L'accent est mis sur les trois points demandés :

- **la prononciation** — chaque mot porte une transcription à lire « à la
  française » (`Jërëjëf` → `djeu-reu-djeuf`) et un bouton d'écoute, avec une
  version ralentie ;
- **la bonne écriture** — exercices de saisie au clavier et de reconstitution
  du mot lettre par lettre, avec les touches `ñ ŋ à é ë ó` à portée de doigt ;
- **la traduction** — dans les deux sens, en choix multiples comme en
  construction de phrase à partir de propositions de mots.

## Démarrer

Aucune installation, aucune dépendance, aucun serveur.

```
ouvrir index.html dans un navigateur
```

Pour la publier, n'importe quel hébergement de fichiers statiques suffit
(GitHub Pages, Netlify…) : il n'y a rien à compiler.

## Le contenu

8 unités, 24 leçons, 145 mots et 73 phrases, en orthographe officielle du
Sénégal.

| Unité | Thème | |
|---|---|---|
| Nuyoo | Saluer | 👋 |
| Sama tur | Se présenter | 🙋 |
| Limu | Les nombres | 🔢 |
| Njaboot | La famille | 👨‍👩‍👧 |
| Lekk | Manger et boire | 🍚 |
| Marse | Au marché | 🧺 |
| Dem | Se déplacer | 🚌 |
| Bés bu nekk | La vie quotidienne | 🎨 |

Un écran **Lexique** rassemble tout le vocabulaire, avec recherche insensible
aux accents (chercher `jerejef` trouve `Jërëjëf`). Un écran **Sons** présente
l'alphabet wolof lettre à lettre et les cinq règles qui changent tout.

## Les exercices

Sept formats, tirés au sort et mélangés à chaque leçon :

| Format | Ce qu'il travaille |
|---|---|
| Fiche « nouveau mot » | découverte : mot, prononciation, sens, note de culture |
| Wolof → français | compréhension |
| Français → wolof | production |
| Écoute | reconnaissance à l'oreille |
| Construction de phrase | ordre des mots |
| Saisie au clavier | orthographe exacte |
| Lettres à replacer | orthographe, lettre à lettre |
| Association de paires | mémorisation rapide |

**Tolérance à l'écriture.** Une réponse juste aux accents près est acceptée,
mais signalée : « Presque ! Attention à l'écriture », avec la forme correcte
affichée. La ponctuation et les espaces en trop sont ignorés.

## La progression

- **XP** : 2 par bonne réponse, 10 pour une leçon validée, 5 de plus si elle
  est parfaite.
- **Couronnes** : jusqu'à 5 par leçon, en la refaisant. Une leçon se valide à
  partir de 60 % de bonnes réponses, et débloque la suivante.
- **Série** : le nombre de jours consécutifs de pratique.
- **Vies** : 5 par défaut, une perdue par erreur — ou par exercice passé. Elles
  reviennent d'elles-mêmes avec le temps, ou d'un coup en terminant une
  révision, qui elle n'en coûte aucune. Le réglage *vies illimitées* les
  désactive.
- **Objectif quotidien** réglable de 10 à 100 XP.

La révision puise en priorité dans les mots déjà rencontrés, en insistant sur
ceux qui ont été ratés.

Toute la progression est enregistrée dans le navigateur (`localStorage`). Rien
n'est envoyé sur Internet, et le bouton *Effacer ma progression* remet tout à
zéro.

## Un mot sur la voix

Aucun moteur de synthèse vocale grand public ne parle wolof. L'application
transcrit donc chaque mot vers une graphie que la voix **française** de
l'appareil sait lire — `x` → `kh`, `ñ` → `gn`, `c` → `tch`, `u` → `ou`, et une
douzaine d'autres règles (voir `js/speech.js`).

Le résultat est une approximation utile, pas un modèle. **La transcription
écrite affichée sous chaque mot reste la référence**, et rien ne remplace
l'oreille d'un locuteur natif. C'est dit aussi dans l'application, sur l'écran
d'accueil.

Si le navigateur ne propose aucune voix, tout reste jouable : les exercices
d'écoute affichent alors la réponse en clair.

## Organisation du code

```
index.html            structure des cinq écrans
css/styles.css        thème clair et sombre, mise en page mobile d'abord
data/curriculum.js    tout le contenu pédagogique + alphabet + règles
js/speech.js          wolof → voix française, effets sonores, confettis
js/store.js           XP, série, vies, couronnes, réglages (localStorage)
js/exercises.js       fabrique des exercices et correction des réponses
js/app.js             écrans, parcours, déroulement d'une leçon
```

Le contenu est entièrement séparé du moteur : ajouter une unité, c'est ajouter
un objet dans `data/curriculum.js`, sans toucher au reste.

## Contribuer au contenu

Le vocabulaire a été rassemblé avec soin, mais le wolof connaît des variantes
régionales et des usages que seule la pratique tranche. Les corrections de
locuteurs sont très bienvenues : chaque entrée est un objet lisible
(`{ w, f, p, n }`) dans un seul fichier.

## Accessibilité

Navigation clavier pendant les leçons (`1`–`4` pour choisir, `Entrée` pour
valider), libellés `aria-label` sur les boutons d'icône, contrastes tenus en
thème clair comme sombre, et animations désactivées si le système demande
`prefers-reduced-motion`.
