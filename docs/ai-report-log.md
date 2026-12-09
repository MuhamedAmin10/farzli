# Journal d'utilisation de l'IA (FARZLI)

Ce document présente l'utilisation de l'intelligence artificielle pendant les différentes étapes du développement du projet FARZLI. Il décrit les outils utilisés, les tâches réalisées avec leur assistance, les décisions prises et les vérifications effectuées personnellement.

## Outils utilisés

| Outil | Utilisation |
|---|---|
| Claude (Anthropic), version gratuite | Analyse du sujet, rédaction des spécifications, conception UI/UX, génération et amélioration du code et de la documentation. |
| ChatGPT (OpenAI) | Accompagnement, explications techniques, vérification du code, aide au débogage et préparation des tests. |

## Journal des activités

### Entrée 1 — Phase 1 : Analyse du projet

- **Date :** [À compléter]
- **Tâche :** analyser le sujet, définir le problème, les objectifs et le périmètre du projet.
- **Utilisation de l'IA :** aide à la compréhension du sujet, à la définition du MVP et à l'organisation des fonctionnalités principales.
- **Décisions :** création de FARZLI, un prototype académique de plateforme web consacré au tri et au recyclage des déchets ménagers en Tunisie, avec une première zone pilote à Sfax.
- **Validation personnelle :** le concept, les objectifs et le périmètre général ont été examinés et retenus pour la suite du projet.

### Entrée 2 — Phase 2 : Cahier des charges

- **Date :** [05/12/2026]
- **Tâche :** définir les fonctionnalités, les pages, l'architecture et les contraintes techniques.
- **Utilisation de l'IA :** assistance à la rédaction des spécifications fonctionnelles et techniques et à l'organisation du contenu du cahier des charges.
- **Décisions :** cinq pages principales ; données fictives clairement signalées ; HTML, CSS et JavaScript natifs ; stockage local des propositions avec LocalStorage. Aucun framework ni backend n'est prévu.
- **Validation personnelle :** les fonctionnalités et les limites du prototype ont été examinées et validées avant le développement.

### Entrée 3 — Phase 3 : Conception UI/UX

- **Date :** [À compléter]
- **Tâche :** définir l'identité visuelle, les composants et les dispositions des pages pour mobile et ordinateur.
- **Utilisation de l'IA :** propositions de palette de couleurs, typographie, composants d'interface et organisation des différentes pages.
- **Décisions :** adoption d'une interface responsive, d'une palette principalement verte et de deux thèmes : clair et sombre.
- **Validation personnelle :** les propositions de conception ont été examinées et approuvées avant leur mise en œuvre. Les aspects d'accessibilité ont ensuite été pris en compte pendant le développement et les vérifications.

### Entrée 4 — Phase 4 : Organisation du dépôt GitHub

- **Date :** [À compléter]
- **Tâche :** organiser le dépôt GitHub, les branches, les fichiers et la documentation du projet.
- **Utilisation de l'IA :** accompagnement pour comprendre les commandes Git, organiser la structure du projet et suivre les étapes de développement.
- **Décisions :** poursuite du développement en individuel après le changement d'organisation initialement prévu en groupe. Utilisation de branches Git pour organiser les modifications.
- **Validation personnelle :** les commandes Git et l'état du dépôt ont été vérifiés dans le terminal avant de poursuivre le développement.

### Entrée 5 — Méthode de développement avec l'IA

- **Date :** [À compléter]
- **Organisation :** Claude est utilisé pour proposer et produire du code et de la documentation. ChatGPT accompagne la compréhension, la vérification et le débogage.
- **Mon rôle :** examiner les propositions, appliquer les modifications dans VS Code, exécuter le projet, tester les fonctionnalités, signaler les erreurs et comprendre progressivement le code.
- **Règles de travail :**
  - Examiner les fichiers existants avant de les modifier.
  - Respecter les décisions validées pendant les phases précédentes.
  - Vérifier les modifications avant de les conserver.
  - Ne pas déclarer un test réussi sans l'avoir réellement effectué.
  - Conserver les données fictives clairement identifiées comme telles.
- **Validation :** les modifications ont été vérifiées progressivement à l'aide du navigateur, du terminal et des validateurs HTML et CSS.

## Suggestions modifiées ou rejetées

| Suggestion | Décision | Justification |
|---|---|---|
| Utiliser de vrais points de collecte | Non retenue pour le prototype | Utilisation de données fictives clairement signalées afin de présenter le fonctionnement de la plateforme sans diffuser de fausses informations officielles. |
| Ajouter une carte interactive | Reportée | Priorité donnée aux fonctionnalités essentielles du MVP. |
| Ajouter des comptes utilisateurs | Reportée | Fonctionnalité hors du périmètre initial du projet. |

## Ce que j'ai appris et vérifié personnellement

Pendant le développement de FARZLI, j'ai approfondi mes connaissances en HTML5, CSS3, JavaScript natif et JSON.

J'ai notamment appris à :

- Organiser un projet frontend en plusieurs pages et modules JavaScript.
- Utiliser les modules ES pour séparer les fonctionnalités du code.
- Structurer les pages avec des éléments HTML sémantiques.
- Créer une interface responsive avec Flexbox, Grid et les media queries.
- Utiliser les variables CSS, les couches `@layer` et les conventions BEM.
- Manipuler des données JSON et afficher des informations dynamiques.
- Mettre en place une recherche et des filtres selon plusieurs critères.
- Utiliser LocalStorage pour enregistrer des propositions directement dans le navigateur.
- Ajouter un mode clair et un mode sombre.
- Vérifier la syntaxe JavaScript et la validité des fichiers HTML et CSS.

### Vérifications réalisées

Les vérifications suivantes ont été effectuées pendant le développement :

- Ouverture et vérification manuelle des cinq pages dans le navigateur.
- Test du mode clair et du mode sombre.
- Test de la recherche et des filtres par ville et par matière.
- Vérification de l'affichage des détails d'un point de collecte.
- Test des liens du guide de tri.
- Test du formulaire et de son message de confirmation après enregistrement local.
- Vérification de l'affichage sur une largeur mobile de 320 pixels avec les outils de développement du navigateur.
- Vérification de la syntaxe des fichiers JavaScript avec `node --check`.
- Vérification de la validité du fichier JSON avec `JSON.parse`.
- Vérification des pages HTML et des fichiers CSS avec les validateurs W3C.

### Limites des vérifications

Certaines vérifications complémentaires n'ont pas été réalisées dans le cadre de ce projet, notamment les tests sur des appareils mobiles physiques, les tests avec un lecteur d'écran et les tests complets sur d'autres navigateurs comme Firefox et Safari.

Les fonctionnalités de FARZLI restent celles d'un prototype académique. Les points de collecte présentés sont fictifs et les propositions enregistrées dans le formulaire restent uniquement dans le navigateur de l'utilisateur. Elles ne sont transmises à aucune organisation.