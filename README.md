# farzli
FARZLI – Prototype académique de plateforme de tri et de recyclage (Sfax, Tunisie). Données fictives
# FARZLI

FARZLI – Prototype académique de plateforme de tri et de recyclage (Sfax, Tunisie). Données fictives

## Avertissement

FARZLI est un **prototype académique**. Il n'est lié à aucune municipalité, association ni service de recyclage officiel.

Tous les points de collecte affichés sont des **données fictives de démonstration**, générées avec l'aide d'une IA. Les noms de quartiers sont réels, mais les points, horaires et descriptions sont inventés. Ne vous en servez pas pour décider où déposer vos déchets.

## Objectif

- Expliquer simplement le tri des déchets ménagers.
- Permettre de chercher un point de collecte (démo) par ville et par matière.
- Permettre de proposer un nouveau point, enregistré **uniquement dans le navigateur**.

## Pages

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Points de collecte | `points.html` |
| Détail d'un point | `point-details.html?id=...` |
| Guide du tri | `guide.html` |
| Proposer un point | `suggest.html` |

## Technologies prévues

HTML5, CSS3 (variables à deux niveaux, `@layer`, BEM, nesting, container queries), JavaScript natif (modules ES), JSON, LocalStorage.

Aucun framework, aucune bibliothèque, aucun backend.

## Lancer le projet en local

Les modules ES et `fetch` ne fonctionnent pas en ouvrant le fichier directement (`file://`). Il faut un serveur local :

1. Ouvrir le dossier dans Visual Studio Code.
2. Installer l'extension **Live Server**.
3. Clic droit sur `index.html`, puis **Open with Live Server**.

## Structure du projet

- `index.html`, `points.html`, `point-details.html`, `guide.html`, `suggest.html`
- `css/` : styles, tokens et composants
- `js/` : JavaScript, modules et utilitaires
- `data/` : données fictives (`points.json`)
- `assets/` : images et icônes
- `docs/` : documentation, journal IA, wireframes et captures

## Confidentialité

Les propositions de points sont enregistrées dans le LocalStorage de votre navigateur. Elles ne sont envoyées à aucune organisation.

## Méthode de travail

- Branches courtes (`feature/...`, `chore/...`) fusionnées par Pull Request.
- Messages de commit explicites.
- Code généré avec l'aide d'une IA, puis relu, testé et compris par l'auteur. L'utilisation de l'IA est documentée dans `docs/ai-report-log.md`.

## Auteur

[À compléter]

## Avancement

En développement. Aucun test n'a encore été consigné. Voir les Pull Requests pour le détail.