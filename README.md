# Quest Backoffice - Nuxt 4

Application backoffice pour la gestion des quêtes du jeu, développée avec **Nuxt 4**, **Vue 3**, **Pinia** et **TypeScript**.

## 🚀 Fonctionnalités

### Écran A - Liste des quêtes (SSR)
- **Route** : `/`
- Rendu SSR (Server-Side Rendering) pour un chargement optimisé
- Tableau avec : code, titre, type, statut, objectif, période
- Actions : Créer, Éditer, Activer/Désactiver, Supprimer
- Filtres : recherche par code/titre, afficher uniquement les quêtes actives

### Écran B - Création / Édition d'une quête
- **Routes** : `/quests/new` et `/quests/:id`
- Formulaire complet avec validation côté client
- Gestion des erreurs API (ex: code unique)
- Champs : code, titre, description, type, objectif, dates, récompense, statut

### Écran C - Détail joueur
- **Routes** : `/players` et `/players/:playerId/quests`
- Recherche d'un joueur par son identifiant (GUID)
- Liste des quêtes assignées avec statut, progression et date de mise à jour
- Barre de progression visuelle

## 🏗️ Architecture

```
nuxt-app/
├── app/
│   ├── assets/
│   │   └── css/
│   │       └── main.css          # Variables CSS globales
│   ├── components/
│   │   ├── AppHeader.vue         # Header de navigation
│   │   ├── AppFooter.vue         # Footer
│   │   ├── QuestTable.vue        # Tableau des quêtes
│   │   ├── QuestFilters.vue      # Filtres de recherche
│   │   ├── QuestForm.vue         # Formulaire création/édition
│   │   └── PlayerQuestList.vue   # Liste des quêtes d'un joueur
│   ├── composables/
│   │   └── useApi.ts             # Service API centralisé
│   ├── layouts/
│   │   └── default.vue           # Layout principal
│   ├── pages/
│   │   ├── index.vue             # Liste des quêtes
│   │   ├── quests/
│   │   │   ├── new.vue           # Création de quête
│   │   │   └── [id].vue          # Édition de quête
│   │   └── players/
│   │       ├── index.vue         # Recherche joueur
│   │       └── [playerId]/
│   │           └── quests.vue    # Quêtes du joueur
│   ├── stores/
│   │   ├── quests.ts             # Store Pinia des quêtes
│   │   └── playerQuests.ts       # Store Pinia des quêtes joueur
│   ├── types/
│   │   ├── index.ts              # Barrel export
│   │   ├── enums.ts              # DungeonType, QuestStatus
│   │   ├── quest.ts              # Quest, CreateQuestRequest, UpdateQuestRequest
│   │   └── player.ts             # PlayerQuest
│   └── app.vue                   # Point d'entrée Vue
├── nuxt.config.ts                # Configuration Nuxt
├── package.json
└── tsconfig.json
```

## 🔧 Technologies

| Technologie | Version | Usage |
|-------------|---------|-------|
| **Nuxt** | 4.x | Framework Vue SSR |
| **Vue** | 3.5 | Framework frontend |
| **Pinia** | - | State management (architecture Flux) |
| **TypeScript** | - | Typage statique |
| **CSS Scoped** | - | Styles par composant |

## 📦 Installation

```bash
# Installation des dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser le build
npm run preview
```
