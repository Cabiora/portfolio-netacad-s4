/**
 * Source unique des données du portfolio.
 * Ce fichier sépare le contenu de la mise en page : il suffit de modifier
 * ces valeurs pour mettre à jour tout le site sans toucher au HTML/CSS.
 */
const portfolioData = {
  school: {
    name: 'Collège Catts Pressoir',
    level: 'Secondaire 4',
    courseTitle: 'Examen d’informatique — 1er semestre',
    teacher: 'Prof. David Bélony',
    date: '17 décembre 2026',
  },

  // 1. À propos (Photo, Nom, GitHub & Présentation)
  profile: {
    fullName: 'Louissaint Anne Cora',
    photo: 'images/anne-cora.jpg',
    photoAlt: 'Portrait de Louissaint Anne Cora',
    status: 'Élève de Secondaire 4 – Collège Catts Pressoir',
    shortBio:
      'Élève de Secondaire 4 au Collège Catts Pressoir, j’ai officiellement terminé à 100 % le cours Introduction à la cybersécurité sur Cisco Networking Academy (NetAcad — 5 modules complétés), en parallèle de mes compétences en développement web (Node.js, Express, EJS, HTML5, CSS3 et JavaScript).',
    netacadCourse: 'Introduction à la cybersécurité',
    currentLevel: '100 % — 5 modules sur 5 terminés ✓',
    stack: 'Node.js / Express / EJS',
    githubHandle: '@Cabiora',
    githubUrl: 'https://github.com/Cabiora',
    certificate: {
      title: 'Certificat Cisco Networking Academy',
      course: 'Introduction à la cybersécurité',
      date: '17 décembre 2026',
      score: 'Examen final réussi (80 %) • Progression 100 %',
      image: 'images/certificat-netacad.jpg',
      imageAlt:
        'Certificat Cisco Networking Academy Introduction à la cybersécurité décerné à Anne cora Louissaint le 17 décembre 2026',
    },
  },

  // 2. Compétences informatiques (4 pôles actualisés)
  skills: [
    {
      category: 'Fondamentaux, Risques & Éthique',
      tag: 'Gouvernance & Éthique',
      items: [
        'Modèle du Cube de McCumber (Confidentialité, Intégrité, Disponibilité)',
        'Gestion des risques (rapport coût / valeur des actifs) et réduction d’impact',
        'Normes NIST (bonnes pratiques et phrases secrètes)',
        'Enjeux juridiques et éthiques (ISSA, Code de conduite Cisco)',
      ],
    },
    {
      category: 'Analyse des Menaces & Pentesting',
      tag: 'Menaces & Pentest',
      items: [
        'Malwares : rançongiciels, rootkits, vers, chevaux de Troie, spyware',
        'Ingénierie sociale : pretexting, talonnage, quiproquo',
        'Attaques réseau : DDoS / Botnets, Man-in-the-Middle, empoisonnement SEO',
        'Attaques de mots de passe (force brute, dictionnaire, arc-en-ciel) et failles matérielles (Rowhammer, Meltdown, Spectre)',
        'Méthodologie de test d’intrusion en 5 phases : Planifier, Analyser, Obtenir l’accès, Maintenir l’accès, Rapport',
      ],
    },
    {
      category: 'Technologies de Défense & Réponse aux incidents',
      tag: 'Défense & SOC',
      items: [
        'Pare-feux (NAT, applicatif, proxy, proxy inverse), balayage de ports et IDS/IPS',
        'NetFlow (analyse comportementale), SIEM (corrélation d’alertes) et DLP (au repos, en mouvement, en cours d’utilisation)',
        'Cisco ISE & TrustSec (contrôle d’accès par rôle), notion de CSIRT et Guide de sécurité',
        'Chiffrement EFS, VPN, Wi-Fi WPA2, authentification 2FA et OAuth',
      ],
    },
    {
      category: 'Développement Web',
      tag: 'Web & Node.js',
      items: [
        'Node.js & Express (architecture MVC, routes, contrôleurs, API JSON)',
        'Moteur de templates EJS et génération statique (build-static.js)',
        'HTML5 sémantique et structuration de contenu',
        'CSS3 (variables, grilles, mise en page responsive)',
        'JavaScript côté client & collaboration Git / GitHub',
      ],
    },
  ],

  // 3. Notions et projets réalisés (Progression NetAcad 100 % + Projets & Activités)
  timeline: [
    {
      module: 'Module 1',
      status: 'Terminé ✓',
      state: 'done',
      title: 'Introduction à la cybersécurité',
      description:
        'Identité en ligne, données, IoT et Big Data, Cube de McCumber, profils d’attaquants et étude de cas Stuxnet.',
    },
    {
      module: 'Module 2',
      status: 'Terminé ✓',
      state: 'done',
      title: 'Attaques, concepts et techniques',
      description:
        'Malwares et symptômes, ingénierie sociale, attaques réseau et sur les mots de passe, APT, cryptojacking, vulnérabilités matérielles et logicielles.',
    },
    {
      module: 'Module 3',
      status: 'Terminé ✓',
      state: 'done',
      title: 'Protection des données et confidentialité',
      description:
        'Sécurité des terminaux, Wi-Fi et VPN, phrases secrètes NIST, chiffrement EFS, sauvegardes, 2FA et OAuth.',
    },
    {
      module: 'Module 4',
      status: 'Terminé ✓',
      state: 'done',
      title: 'Équipements et technologies de cybersécurité',
      description:
        'Pare-feux, balayage de ports, IDS/IPS, détection temps réel / AMP Threat Grid, NetFlow, tests d’intrusion, gestion des risques, CSIRT, Guide de sécurité, SIEM, DLP, Cisco ISE & TrustSec.',
    },
    {
      module: 'Module 5',
      status: 'Terminé ✓',
      state: 'done',
      title: 'Carrières en cybersécurité',
      description:
        'Enjeux juridiques, dilemmes et codes d’éthique en entreprise, exploration des parcours professionnels avec CyberSeek.',
    },
  ],

  projects: [
    {
      title: 'SYGHH — Système de Gestion Hospitalière',
      context: 'Projet phare — Node.js | En développement depuis 2025',
      featured: true,
      description:
        'Application web de gestion hospitalière développée en Node.js depuis 2025. Ce projet de longue haleine illustre ma maîtrise du développement backend et renforce directement l’importance des bonnes pratiques de cybersécurité apprises sur Cisco NetAcad (confidentialité, intégrité et disponibilité des données).',
      technologies: ['Node.js', 'Backend', 'Gestion hospitalière', 'Cybersécurité (CIA)'],
    },
    {
      title: 'Validation NetAcad — Quiz & Évaluations (Modules 1 à 5)',
      context: 'Cisco Networking Academy | Cours terminé à 100 %',
      description:
        'Validation de l’ensemble des quiz, activités pratiques et évaluations finales des 5 modules du cours Introduction à la cybersécurité sur Cisco Networking Academy.',
      technologies: ['Cisco NetAcad', 'Quiz & Évaluations', '100 % complété'],
    },
    {
      title: 'Portfolio personnel interactif en Node.js',
      context: 'Projet d’examen — Secondaire 4',
      description:
        'Conception complète de ce portfolio en Node.js, Express et EJS selon une architecture MVC claire avec génération statique pour GitHub Pages.',
      technologies: ['Node.js', 'Express', 'EJS', 'HTML5', 'CSS3', 'JavaScript'],
    },
    {
      title: 'Number-games',
      context: 'Projet d’équipe — HTML, CSS, JavaScript | Licence MIT | 86 commits',
      role: 'Développeuse backend / logique applicative (@Cabiora) en équipe avec @Valkiree (Frontend) et @Nainah178 (Design).',
      description:
        'Jeu web interactif de devinette de nombre aléatoire avec 4 niveaux de difficulté (1–100 en 5 essais jusqu’à 1–10 000 en 1 essai) et système d’indices dynamiques (plus grand, plus petit, pair, impair).',
      repoUrl: 'https://github.com/Cabiora/Number-games',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Travail d’équipe', 'MIT'],
    },
    {
      title: 'Application Web de Bar scolaire',
      context: 'Collège Catts Pressoir',
      description:
        'Application web conçue pour le bar de mon école afin de faciliter la présentation et la gestion du service scolaire.',
      technologies: ['Web', 'Interface utilisateur', 'Gestion scolaire'],
    },
    {
      title: 'Application Web To-Do List dynamique',
      context: 'HTML, CSS, JavaScript',
      description:
        'Application web interactive de gestion de tâches permettant d’organiser ses activités au quotidien grâce à une interface dynamique en HTML, CSS et JavaScript.',
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
    },
    {
      title: 'Gold25',
      context: 'Projet collaboratif — GitHub | 7 contributeurs | 10 commits',
      description:
        'Dépôt collaboratif dédié au travail en équipe sur GitHub, au partage de ressources (Splaceproject.docx) et à l’expérimentation de feuilles de style CSS.',
      repoUrl: 'https://github.com/Cabiora/Gold25',
      technologies: ['GitHub', 'Collaboration', 'CSS3'],
    },
  ],

  // 4. Ce que je suis désormais capable de faire (4 points d'action concrets)
  capabilities: [
    {
      title: 'Sécuriser mes appareils et réseaux personnels',
      description:
        'Configurer et appliquer pare-feu, mises à jour système, chiffrement EFS, Wi-Fi WPA2, VPN, authentification 2FA et phrases secrètes NIST.',
    },
    {
      title: 'Identifier les cybermenaces',
      description:
        'Repérer les cybermenaces, reconnaître les symptômes de malwares et déjouer les tentatives d’ingénierie sociale.',
    },
    {
      title: 'Comprendre l’architecture défensive et la réponse aux incidents',
      description:
        'Expliquer l’architecture défensive d’une entreprise (NetFlow, SIEM, DLP, IDS/IPS, Cisco ISE, CSIRT, Guide de sécurité) ainsi que les 5 phases d’un test d’intrusion.',
    },
    {
      title: 'Évaluer les risques et agir avec éthique',
      description:
        'Évaluer les risques informatiques (coût/valeur des actifs) et agir avec éthique dans le strict respect du cadre légal de la cybersécurité.',
    },
  ],
};

module.exports = portfolioData;
