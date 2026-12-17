/**
 * Configuration centrale de l'application Express.
 * Relie le moteur de vues (EJS), les fichiers statiques et les routes.
 */
const path = require('path');
const express = require('express');
const portfolioRoutes = require('./routes/portfolioRoutes');
const portfolioController = require('./controllers/portfolioController');

const app = express();

// Configuration du moteur de templates EJS et du dossier des vues
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Exposition du dossier public (CSS, JS client, images)
app.use(express.static(path.join(__dirname, '..', 'public')));

// Montage des routes principales du portfolio
app.use('/', portfolioRoutes);

// Gestion des routes inconnues (erreur 404)
app.use(portfolioController.renderNotFound);

module.exports = app;
