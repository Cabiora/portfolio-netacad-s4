/**
 * Point d'entrée principal de l'application Node.js.
 * Son seul rôle est de démarrer le serveur HTTP sur le port configuré.
 */
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Serveur du portfolio démarré sur http://localhost:${PORT}`);
});
