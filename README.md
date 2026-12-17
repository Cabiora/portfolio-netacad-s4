# Portfolio Personnel — Parcours Cisco Networking Academy (NetAcad)

Portfolio personnel développé en **Node.js**, **Express** et **EJS** dans le cadre de l'examen d'informatique (Secondaire 4 — Collège Catts Pressoir, Prof. David Bélony).

**Auteure :** Louissaint Anne Cora ([@Cabiora](https://github.com/Cabiora))  
**Cours NetAcad :** Introduction à la cybersécurité (100 % complété — 5 modules sur 5)  
**Palette visuelle :** Wine Red (`#7F011F`) & Light Sand (`#F5EBD0`)

---

## Architecture du projet (MVC simplifiée)

```text
.
├── server.js                        # Point d'entrée : démarre le serveur HTTP (port 3000)
├── src/
│   ├── app.js                       # Configuration d'Express (EJS, fichiers statiques, routes, 404)
│   ├── routes/
│   │   └── portfolioRoutes.js       # Routes GET / et GET /api/portfolio
│   ├── controllers/
│   │   └── portfolioController.js   # Logique entre les données et les vues
│   └── data/
│       └── portfolioData.js         # Source unique des données (profil, compétences, modules, projets)
├── views/
│   ├── partials/                    # Éléments réutilisables (head, header, footer)
│   └── pages/                       # Vues principales (index.ejs, 404.ejs)
├── public/
│   ├── css/style.css                # Feuille de style responsive (variables CSS)
│   ├── js/main.js                   # Script client (navigation active au défilement)
│   └── images/anne-cora.jpg         # Photo de profil
├── scripts/
│   └── build-static.js              # Génère la version statique dans docs/ pour GitHub Pages
└── docs/                            # Version statique prête pour GitHub Pages
```

## Lancer le projet en local (serveur Node.js)

1. Installer les dépendances :
   ```bash
   npm install
   ```
2. Démarrer le serveur :
   ```bash
   npm start
   ```
   *(Ou `npm run dev` pour recharger automatiquement lors des modifications avec Node 22.)*
3. Ouvrir `http://localhost:3000` dans le navigateur (et `http://localhost:3000/api/portfolio` pour la version JSON).

## Publication sur GitHub Pages

1. Mettre à jour le dossier `docs/` après toute modification :
   ```bash
   npm run build
   ```
2. Pousser le dépôt sur GitHub (branche `main`).
3. Dans le dépôt GitHub, ouvrir **Settings → Pages → Build and deployment → Source : Deploy from a branch**, choisir **`main`** et le dossier **`/docs`**, puis cliquer sur **Save**.
