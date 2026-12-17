/**
 * Contrôleur du portfolio (couche logique entre les données et les vues).
 */
const portfolioData = require('../data/portfolioData');

/**
 * Affiche la page principale avec les données du portfolio.
 */
function renderHome(req, res) {
  res.render('pages/index', {
    pageTitle: `${portfolioData.profile.fullName} — Portfolio`,
    data: portfolioData,
    assetPrefix: '/',
    homeHref: '/',
  });
}

/**
 * Retourne les données du portfolio au format JSON.
 */
function getPortfolioApi(req, res) {
  res.json(portfolioData);
}

/**
 * Affiche la page d'erreur 404 lorsqu'une URL n'existe pas.
 */
function renderNotFound(req, res) {
  res.status(404).render('pages/404', {
    pageTitle: 'Page introuvable (404)',
    data: portfolioData,
    assetPrefix: '/',
    homeHref: '/',
  });
}

module.exports = {
  renderHome,
  getPortfolioApi,
  renderNotFound,
};
