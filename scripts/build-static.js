/**
 * Script de génération statique pour GitHub Pages (dossier docs/).
 * Utilise exactement les mêmes vues EJS et les mêmes données que le serveur Express
 * afin de produire une version HTML/CSS/JS prête à être hébergée sur GitHub Pages.
 */
const fs = require('fs');
const path = require('path');
const ejs = require('ejs');
const portfolioData = require('../src/data/portfolioData');

const ROOT_DIR = path.join(__dirname, '..');
const VIEWS_DIR = path.join(ROOT_DIR, 'views', 'pages');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DOCS_DIR = path.join(ROOT_DIR, 'docs');

async function buildStaticSite() {
  // Repart d'un dossier docs/ propre
  fs.rmSync(DOCS_DIR, { recursive: true, force: true });
  fs.mkdirSync(DOCS_DIR, { recursive: true });

  // Copie des fichiers statiques (CSS, JS client, photo)
  fs.cpSync(PUBLIC_DIR, DOCS_DIR, { recursive: true });

  // Génération de docs/index.html à partir de la vue EJS principale
  const indexHtml = await ejs.renderFile(path.join(VIEWS_DIR, 'index.ejs'), {
    pageTitle: `${portfolioData.profile.fullName} — Portfolio`,
    data: portfolioData,
    assetPrefix: './',
    homeHref: './',
  });
  fs.writeFileSync(path.join(DOCS_DIR, 'index.html'), indexHtml, 'utf8');

  // Génération de docs/404.html pour GitHub Pages
  const notFoundHtml = await ejs.renderFile(path.join(VIEWS_DIR, '404.ejs'), {
    pageTitle: 'Page introuvable (404)',
    data: portfolioData,
    assetPrefix: './',
    homeHref: './',
  });
  fs.writeFileSync(path.join(DOCS_DIR, '404.html'), notFoundHtml, 'utf8');

  // Export des données JSON (équivalent statique de /api/portfolio)
  const apiDir = path.join(DOCS_DIR, 'api');
  fs.mkdirSync(apiDir, { recursive: true });
  fs.writeFileSync(
    path.join(apiDir, 'portfolio.json'),
    JSON.stringify(portfolioData, null, 2),
    'utf8'
  );

  // Désactive le traitement Jekyll sur GitHub Pages
  fs.writeFileSync(path.join(DOCS_DIR, '.nojekyll'), '', 'utf8');

  console.log('Version statique générée avec succès dans docs/ pour GitHub Pages.');
}

buildStaticSite().catch((err) => {
  console.error('Erreur lors de la génération statique :', err);
  process.exit(1);
});
