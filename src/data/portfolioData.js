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

  // 1. À propos (Nom, Photo, GitHub & Présentation)
  profile: {
    fullName: 'Louissaint Anne Cora',
    photo: '/images/anne-cora.jpg',
    photoAlt: 'Portrait de Louissaint Anne Cora',
    status: 'Élève de Secondaire 4 – Collège Catts Pressoir',
    shortBio:
      'Apprenante en informatique sur Cisco Networking Academy (NetAcad), spécialisée dans le cours Introduction à la cybersécurité (actuellement au Module 4 sur 5), avec des bases solides en développement web (Node.js, Express, HTML5, CSS3 et JavaScript).',
    netacadCourse: 'Introduction à la cybersécurité',
    currentLevel: 'Module 4 sur 5 (Section 4.2)',
    stack: 'Node.js / Express / EJS',
    githubHandle: '@Cabiora',
    githubUrl: 'https://github.com/Cabiora',
  },

  // 2. Compétences informatiques (4 cartes visuelles)
  skills: [
    {
      category: 'Fondamentaux & Gouvernance',
      tag: 'Gouvernance',
      items: [
        'Modèle du Cube de McCumber (Confidentialité, Intégrité, Disponibilité)',
        'Protection des données au repos, en transit et en traitement',
        'Normes NIST (bonnes pratiques et phrases secrètes)',
        'Gestion de l’identité en ligne',
      ],
    },
    {
      category: 'Analyse des Menaces',
      tag: 'Menaces',
      items: [
        'Malwares : rançongiciels, chevaux de Troie, virus, vers, rootkits, spyware, backdoors',
        'Ingénierie sociale : pretexting, talonnage, quiproquo',
        'Attaques réseau : DDoS / Botnets, Man-in-the-Middle, empoisonnement SEO',
        'Attaques de mots de passe : force brute, dictionnaire, tables arc-en-ciel',
        'Vulnérabilités matérielles (Rowhammer, Meltdown, Spectre) et logicielles (dépassement de tampon)',
      ],
    },
    {
      category: 'Défense & Technologies Réseau',
      tag: 'Défense',
      items: [
        'Pare-feux (NAT, applicatif, proxy, proxy inverse)',
        'Balayage de ports et systèmes IDS / IPS',
        'Détection en temps réel et protection zero-day',
        'Chiffrement (EFS), VPN, sécurisation Wi-Fi (WPA2)',
        'Authentification 2FA et protocole OAuth',
      ],
    },
    {
      category: 'Développement Web',
      tag: 'Web & Serveur',
      items: [
        'Node.js & Express (architecture MVC, routes, contrôleurs, API JSON)',
        'Moteur de templates EJS et séparation données / vues',
        'HTML5 sémantique et structuration de contenu',
        'CSS3 (variables, grilles, mise en page responsive)',
        'JavaScript côté client & collaboration Git / GitHub',
      ],
    },
  ],

  // 3. Notions et projets réalisés (Chronologie NetAcad + Projets réalisés)
  timeline: [
    {
      module: 'Module 1',
      status: 'Terminé',
      state: 'done',
      title: 'Introduction à la cybersécurité',
      description:
        'Données personnelles et organisationnelles, IoT et Big Data, Cube de McCumber, profils d’attaquants et étude de cas Stuxnet.',
    },
    {
      module: 'Module 2',
      status: 'Terminé',
      state: 'done',
      title: 'Attaques, concepts et techniques',
      description:
        'Malwares et symptômes, ingénierie sociale, attaques réseau et sur les mots de passe, APT, cryptojacking, failles matérielles et logicielles.',
    },
    {
      module: 'Module 3',
      status: 'Terminé',
      state: 'done',
      title: 'Protection des données et confidentialité',
      description:
        'Protection des équipements, sécurité Wi-Fi et VPN, phrases secrètes NIST, chiffrement EFS, sauvegardes, 2FA et OAuth.',
    },
    {
      module: 'Module 4',
      status: 'En cours – Section 4.2',
      state: 'current',
      title: 'Équipements et technologies de cybersécurité',
      description:
        'Pare-feux, balayage de ports, systèmes IDS/IPS, détection en temps réel et protection contre les attaques zero-day.',
    },
    {
      module: 'Module 5',
      status: 'À venir',
      state: 'upcoming',
      title: 'Allez-vous faire une carrière dans la cybersécurité ?',
      description:
        'Découverte des métiers, parcours professionnels et perspectives de carrière dans le domaine de la cybersécurité.',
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
    {
      title: 'Portfolio personnel interactif en Node.js',
      context: 'Projet d’examen — Secondaire 4',
      description:
        'Application web structurée avec Node.js, Express et EJS séparant les données, les routes, le contrôleur et les vues dynamiques pour présenter mon parcours NetAcad.',
      technologies: ['Node.js', 'Express', 'EJS', 'HTML5', 'CSS3', 'JavaScript'],
    },
  ],

  // 4. Ce que je suis désormais capable de faire (4 points d'action concrets)
  capabilities: [
    {
      title: 'Sécuriser mes appareils et réseaux',
      description:
        'Configurer et utiliser pare-feu, antivirus, mises à jour système, chiffrement EFS, Wi-Fi WPA2 et VPN sur réseau public.',
    },
    {
      title: 'Protéger les comptes et identités',
      description:
        'Appliquer les phrases secrètes NIST, activer l’authentification à deux facteurs (2FA) et adopter les bonnes pratiques d’identité en ligne.',
    },
    {
      title: 'Repérer les cybermenaces',
      description:
        'Identifier les symptômes de malwares, les tentatives d’ingénierie sociale ainsi que les attaques sur les mots de passe ou les réseaux.',
    },
    {
      title: 'Comprendre l’architecture défensive d’une organisation',
      description:
        'Expliquer le rôle des pare-feux, serveurs proxy, systèmes IDS/IPS et politiques de sécurité dans la protection d’un réseau.',
    },
  ],
};

module.exports = portfolioData;
