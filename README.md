# Auto Elite — Projet complet (Node.js + React)

Plateforme de concessionnaire automobile, générée à partir de la maquette
corrigée. Architecture full-stack : API Node.js/Express + frontend React (Vite).

## Structure

```
auto-elite/
├── backend/              API Node.js / Express
│   ├── data/vehicles.json
│   ├── routes/vehicles.js
│   ├── server.js
│   └── package.json
└── frontend/              React (Vite)
    ├── src/
    │   ├── components/    Header, Hero, SearchCard, VehicleGrid, VehicleCard, TrustStrip, Footer
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    └── package.json
```

## Lancer le projet en local

### 1. API (backend)

```bash
cd backend
npm install
npm run dev      # démarre sur http://localhost:5000
```

### 2. Frontend (React)

Dans un second terminal :

```bash
cd frontend
npm install
npm run dev       # démarre sur http://localhost:5173
```

Le frontend proxy automatiquement les appels `/api/*` vers le backend
(configuré dans `vite.config.js`).

Ouvrez ensuite http://localhost:5173

## API disponible

| Méthode | Route                | Description                                              |
|---------|-----------------------|------------------------------------------------------------|
| GET     | `/api/vehicles`       | Liste des véhicules. Filtres : `q`, `maxBudget`, `transmission`, `minYear` |
| GET     | `/api/vehicles/:id`   | Détail d'un véhicule                                       |
| GET     | `/api/health`         | Vérification du statut de l'API                            |

Exemple : `GET /api/vehicles?transmission=Automatique&maxBudget=15000000`

## Fonctionnalités

- Recherche et filtrage des véhicules en temps réel (texte, budget, transmission, année min.)
- Design fidèle à la maquette corrigée : devise unifiée FCFA, textes corrigés, badges "Vérifié"
- Responsive jusqu'au mobile
- Composants React modulaires et réutilisables

## Build pour production

```bash
cd frontend
npm run build      # génère frontend/dist
```

Servez ensuite `frontend/dist` avec un serveur statique, et déployez `backend/`
séparément (ou derrière un reverse proxy commun).
