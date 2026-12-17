/**
 * Définition des routes de l'application.
 * Chaque URL est associée à une méthode précise du contrôleur.
 */
const express = require('express');
const portfolioController = require('../controllers/portfolioController');

const router = express.Router();

// Page d'accueil du portfolio
router.get('/', portfolioController.renderHome);

// Route API JSON (permet de montrer que le serveur Node.js sert aussi des données structurées)
router.get('/api/portfolio', portfolioController.getPortfolioApi);

module.exports = router;
