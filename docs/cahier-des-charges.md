# Cahier des charges : FARZLI

**Version :** 1.0  
**Statut :** Projet académique en cours de développement  
**Zone pilote :** Sfax, Tunisie

## 1. Présentation du projet

FARZLI est un prototype académique de plateforme web consacré au tri et au recyclage des déchets ménagers en Tunisie.

Le projet vise à aider les citoyens à comprendre les consignes de tri, à découvrir des exemples de points de collecte et à proposer de nouveaux points.

Les informations affichées sont fictives et servent uniquement à la démonstration.

## 2. Problématique

Les citoyens peuvent rencontrer des difficultés pour savoir quels déchets trier, comment les trier et où les déposer.

FARZLI propose une interface simple qui rassemble des informations pédagogiques et des exemples de points de collecte.

## 3. Objectifs

- Sensibiliser les utilisateurs au tri des déchets ménagers.
- Présenter un guide simple des matières recyclables.
- Permettre la recherche et le filtrage de points de collecte fictifs.
- Afficher les détails d'un point de collecte.
- Permettre aux utilisateurs de proposer un point de collecte.
- Proposer une interface responsive et accessible.

## 4. Public cible

Le projet s'adresse principalement :
- Aux habitants de Sfax.
- Aux étudiants et aux jeunes.
- Aux personnes intéressées par le recyclage et la protection de l'environnement.

## 5. Périmètre fonctionnel

Le prototype comprend cinq pages principales.

| Page | Fonctionnalités |
|---|---|
| Accueil | Présentation du projet et accès aux fonctionnalités principales |
| Points de collecte | Liste des points, recherche et filtres |
| Détail d'un point | Informations détaillées sur un point sélectionné |
| Guide du tri | Informations pédagogiques sur les matières et le tri |
| Proposer un point | Formulaire de proposition avec enregistrement local |

### Fonctionnalités complémentaires

- Navigation responsive.
- Mode clair et mode sombre.
- Filtrage des points par ville et matière.
- Validation des formulaires.
- Enregistrement local des propositions avec LocalStorage.

## 6. Données de démonstration

Les points de collecte sont des données fictives générées avec l'aide d'une intelligence artificielle.

Les noms de quartiers peuvent correspondre à des lieux réels, mais les points, horaires et descriptions sont inventés.

Ces informations ne représentent pas des services officiels et ne doivent pas être utilisées comme indications réelles.

## 7. Technologies utilisées

- **HTML5 :** structure sémantique des pages.
- **CSS3 :** mise en page, responsive design et système de design.
- **JavaScript natif :** interactions et fonctionnalités dynamiques.
- **JSON :** stockage des données de démonstration.
- **LocalStorage :** conservation locale des propositions.

Aucun framework, aucune bibliothèque JavaScript et aucun backend ne sont prévus.

## 8. Architecture du projet

L'organisation prévue est la suivante :

```text
farzli/
├── index.html
├── points.html
├── point-details.html
├── guide.html
├── suggest.html
├── css/
│   ├── tokens.css
│   ├── reset.css
│   ├── base.css
│   ├── layout.css
│   ├── utilities.css
│   └── components/
├── js/
│   ├── main.js
│   ├── modules/
│   └── utils/
├── data/
│   └── points.json
├── assets/
│   ├── images/
│   └── icons/
└── docs/
    ├── ai-report-log.md
    ├── cahier-des-charges.md
    ├── wireframes/
    └── screenshots/
```

## 9. Système de design et CSS

Le projet prévoit :
- Des variables CSS organisées en deux niveaux de tokens.
- Une organisation des styles avec `@layer`.
- Une convention de nommage BEM.
- Le CSS nesting.
- Des composants réutilisables.
- Des micro-interactions.
- Une organisation claire des fichiers CSS.

## 10. Responsive design

L'interface sera développée selon une approche mobile-first.

Les techniques prévues comprennent :
- Flexbox et CSS Grid.
- Unités fluides.
- Media queries.
- Container queries.
- Adaptation aux écrans mobiles, tablettes et ordinateurs.

## 11. JavaScript et interactions

JavaScript natif sera utilisé pour :
- Gérer la navigation mobile.
- Activer le thème clair ou sombre.
- Rechercher et filtrer les points de collecte.
- Afficher les détails d'un point.
- Valider les formulaires.
- Enregistrer les propositions dans LocalStorage.

Les pages essentielles devront conserver un contenu utile même lorsque JavaScript n'est pas disponible.

## 12. Accessibilité et qualité

Le projet vise à respecter les recommandations WCAG 2.2 niveau AA.

Les points de contrôle prévus :
- Navigation au clavier.
- Contrastes suffisants.
- Labels et messages d'erreur accessibles.
- Focus visible.
- Structure HTML sémantique.
- Tailles de zones interactives adaptées.
- Respect de la préférence de réduction des animations.

## 13. Médias et performances

Le projet prévoit :
- Des images optimisées au format WebP lorsque possible.
- L'utilisation de `picture` et `srcset` pour les images responsives.
- Le chargement différé des images non prioritaires.
- Des icônes SVG.
- Un maximum de deux familles de polices.

## 14. Organisation du travail et Git

Le développement est poursuivi individuellement.

Le dépôt GitHub est utilisé pour conserver l'historique du projet.

La méthode prévue comprend :
- Des branches courtes pour les tâches.
- Des commits avec des messages explicites.
- Des Pull Requests pour intégrer les modifications.
- Une documentation de l'utilisation de l'intelligence artificielle.

Les modalités adaptées aux exigences de collaboration doivent être clarifiées avec l'enseignant.

## 15. Limites du prototype

Les fonctionnalités suivantes ne font pas partie du périmètre actuel :
- Comptes utilisateurs.
- Backend et base de données distante.
- Géolocalisation.
- Carte interactive intégrée.
- Gestion administrative.
- Publication réelle des propositions.
- Vérification officielle des points de collecte.

## 16. Planning prévisionnel

| Période | Travail prévu |
|---|---|
| Jours 1–2 | Analyse et spécifications |
| Jours 3–4 | Conception et organisation du dépôt |
| Jours 5–7 | Structure HTML et données |
| Jours 8–10 | Développement CSS |
| Jours 11–12 | Fonctionnalités JavaScript |
| Jour 13 | Tests et corrections |
| Jours 14–15 | Documentation et préparation de la présentation |

## 17. Conclusion

FARZLI est un prototype académique destiné à démontrer la conception et le développement d'une interface web responsive, accessible et interactive autour du tri des déchets ménagers en Tunisie.