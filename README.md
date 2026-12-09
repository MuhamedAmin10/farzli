# FARZLI

**FARZLI** est un prototype académique de plateforme web consacré au tri et au recyclage des déchets ménagers en Tunisie, avec une zone pilote à Sfax.

**Auteurs :** Mohamed Amin Mahjoub et Abdelmalek Chouat
**Année :** 2026

## Avertissement

FARZLI est un **prototype académique**. Il n'est lié à aucune municipalité, association ni service de recyclage officiel.

Tous les points de collecte affichés sont des **données fictives de démonstration**, générées avec l'aide d'une IA. Les noms de quartiers sont réels, mais les points, horaires et descriptions sont inventés. Ne vous en servez pas pour décider où déposer vos déchets.

## Objectifs

- Expliquer simplement le tri des déchets ménagers.
- Permettre de rechercher des points de collecte de démonstration par ville et par matière.
- Présenter les informations détaillées de chaque point.
- Permettre de proposer un nouveau point, enregistré uniquement dans le navigateur.

## Pages du projet

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Points de collecte | `points.html` |
| Détail d'un point | `point-details.html?id=...` |
| Guide du tri | `guide.html` |
| Proposer un point | `suggest.html` |

## Technologies utilisées

- HTML5 sémantique
- CSS3 : variables, `@layer`, BEM, nesting et container queries
- JavaScript natif avec modules ES
- JSON pour les données de démonstration
- LocalStorage pour l'enregistrement local des propositions
- Flexbox et CSS Grid pour la mise en page responsive
- Images WebP/JPG et polices locales

Aucun framework, aucune bibliothèque JavaScript et aucun backend ne sont utilisés.

## Lancer le projet en local

Les modules ES et `fetch` nécessitent un serveur local. L'ouverture directe des fichiers avec `file://` ne suffit pas.

1. Ouvrir le dossier du projet dans Visual Studio Code.
2. Installer l'extension **Live Server** si elle n'est pas déjà installée.
3. Faire un clic droit sur `index.html`.
4. Sélectionner **Open with Live Server**.

## Structure du projet

- `index.html`, `points.html`, `point-details.html`, `guide.html`, `suggest.html` : pages du site.
- `css/` : styles, tokens, composants et typographie.
- `js/` : point d'entrée JavaScript et modules.
- `data/` : données fictives des points de collecte (`points.json`).
- `assets/` : images, icônes et polices.
- `docs/` : cahier des charges et journal d'utilisation de l'IA.

## Fonctionnalités principales

- Navigation entre les cinq pages.
- Thème clair et thème sombre.
- Recherche et filtres par ville et matière.
- Consultation des détails d'un point.
- Guide de tri avec sections accessibles par liens.
- Formulaire de proposition avec validation.
- Enregistrement des propositions dans le LocalStorage du navigateur.

**Confidentialité :** les propositions restent dans le navigateur utilisé. Elles ne sont envoyées à aucune organisation.

## Vérifications effectuées

Les vérifications suivantes ont été réalisées pendant le développement :

- Vérification manuelle de l'affichage et de la navigation sur les cinq pages.
- Vérification du thème clair et du thème sombre.
- Vérification de la recherche et des filtres.
- Vérification de l'affichage des détails et du guide.
- Vérification de la soumission du formulaire et du message de confirmation du stockage local.
- Vérification de l'affichage responsive avec les outils de développement de Chrome, notamment à 320 px.
- Vérification syntaxique des fichiers JavaScript avec `node --check`.
- Vérification de la validité du fichier JSON avec `JSON.parse`.
- Vérification des fichiers HTML avec le validateur W3C.
- Vérification des fichiers CSS avec le validateur W3C.

Les tests sur appareils physiques, avec lecteurs d'écran et sur Firefox/Safari n'ont pas été réalisés. La conformité complète WCAG 2.2 AA et les performances Lighthouse restent à vérifier.

## Méthode de travail et utilisation de l'IA

Le projet a été développé avec l'aide d'outils d'intelligence artificielle, notamment Claude et ChatGPT.

Les propositions de code ont été intégrées, examinées et testées progressivement pendant le développement. Les décisions, suggestions modifiées et limites de l'utilisation de l'IA sont documentées dans `docs/ai-report-log.md`.

Le dépôt GitHub conserve l'historique du projet et les modifications apportées.

## Limites du prototype

Les fonctionnalités suivantes ne font pas partie de la version actuelle :

- Comptes utilisateurs.
- Backend et base de données distante.
- Géolocalisation.
- Carte interactive intégrée.
- Gestion administrative.
- Publication réelle des propositions.
- Vérification officielle des points de collecte.

## État du projet

Le prototype frontend est implémenté et les principales fonctionnalités ont été vérifiées. La documentation et les vérifications complémentaires restent à finaliser.

Consulter `docs/cahier-des-charges.md` pour les spécifications et `docs/ai-report-log.md` pour le suivi de l'utilisation de l'IA.