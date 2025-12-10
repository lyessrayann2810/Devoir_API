# Port de Plaisance Russell - API REST

Ce projet implémente l'API REST demandée pour la gestion des catways, des réservations et des utilisateurs.

## Installation

```bash
npm install
cp .env.example .env
# adapter au besoin MONGODB_URI et JWT_SECRET
npm start
```

Par défaut, un utilisateur admin est créé :

- email : admin@port-russell.com
- mot de passe : admin123

## Lancement des tests

```bash
npm test
```

## Import des données

Exemple de commande `mongosh` :

```javascript
use port_russell;
db.catways.insertMany(JSON.parse(fs.readFileSync('data/catways.json')));
db.reservations.insertMany(JSON.parse(fs.readFileSync('data/reservations.json')));
```

## Endpoints principaux

- POST /login
- /catways
- /catways/:id
- /catways/:id/reservations
- /catways/:id/reservations/:idReservation
- /reservations
- /reservations/:id
- /users
- /users/:id

Voir `/documentation` pour le détail.
