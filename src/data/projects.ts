export interface Project {
  id: string;
  title: string;
  category: 'Data' | 'Développement' | 'Automatisation';
  subcategory: string;
  description: string;
  longDescription: string;
  tags: string[];
  image: string;
  context: string;
  objectives: string[];
  technologies: string[];
  results: string;
  demoLink?: string;
  githubLink?: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Analyse Prédictive des Ventes',
    category: 'Data',
    subcategory: 'Machine Learning',
    description: 'Modèle de prédiction des ventes utilisant des algorithmes de ML pour optimiser les stocks.',
    longDescription: 'Développement d\'un système complet d\'analyse prédictive permettant d\'anticiper les tendances de ventes et d\'optimiser la gestion des stocks.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'ML'],
    image: 'data analytics',
    context: 'Une entreprise de retail avait besoin d\'optimiser sa gestion des stocks pour réduire les coûts et éviter les ruptures.',
    objectives: [
      'Prédire les ventes futures avec une précision de 85%',
      'Réduire les coûts de stockage de 20%',
      'Identifier les tendances saisonnières'
    ],
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
    results: 'Amélioration de 23% de la précision des prévisions, réduction de 18% des coûts de stockage.',
    githubLink: '#'
  },
  {
    id: '2',
    title: 'Dashboard BI Interactif',
    category: 'Data',
    subcategory: 'Business Intelligence',
    description: 'Tableau de bord interactif pour la visualisation en temps réel des KPIs d\'entreprise.',
    longDescription: 'Création d\'un dashboard complet permettant aux décideurs de suivre les métriques clés en temps réel.',
    tags: ['Power BI', 'SQL', 'DAX', 'Excel'],
    image: 'business dashboard',
    context: 'Besoin de centraliser et visualiser les données de différentes sources pour faciliter la prise de décision.',
    objectives: [
      'Centraliser 5 sources de données différentes',
      'Créer des visualisations interactives',
      'Mettre à jour les données en temps réel'
    ],
    technologies: ['Power BI', 'SQL Server', 'DAX', 'Power Query'],
    results: 'Dashboard utilisé quotidiennement par 50+ utilisateurs, réduction de 60% du temps d\'analyse.',
    demoLink: '#'
  },
  {
    id: '3',
    title: 'Application Web E-commerce',
    category: 'Développement',
    subcategory: 'Web Development',
    description: 'Plateforme e-commerce moderne avec panier, paiement et gestion des commandes.',
    longDescription: 'Développement full-stack d\'une plateforme e-commerce complète avec interface moderne et système de paiement sécurisé.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    image: 'online shopping',
    context: 'Création d\'une boutique en ligne pour une PME souhaitant digitaliser ses ventes.',
    objectives: [
      'Interface utilisateur intuitive et responsive',
      'Système de paiement sécurisé',
      'Gestion complète des commandes'
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Stripe API'],
    results: 'Plateforme déployée avec succès, +150 commandes le premier mois.',
    githubLink: '#',
    demoLink: '#'
  },
  {
    id: '4',
    title: 'Bot RPA - Automatisation Facturation',
    category: 'Automatisation',
    subcategory: 'RPA',
    description: 'Robot automatisant le processus de facturation et réduisant les erreurs manuelles.',
    longDescription: 'Développement d\'un robot RPA pour automatiser l\'ensemble du processus de facturation.',
    tags: ['UiPath', 'Python', 'Excel', 'Email'],
    image: 'automation robot',
    context: 'Processus de facturation manuel prenant 15h par semaine avec des erreurs fréquentes.',
    objectives: [
      'Automatiser 100% du processus de facturation',
      'Réduire les erreurs à zéro',
      'Envoyer automatiquement les factures par email'
    ],
    technologies: ['UiPath', 'Python', 'Excel VBA', 'Outlook API'],
    results: 'Gain de 14h par semaine, élimination des erreurs, satisfaction client améliorée.',
    githubLink: '#'
  },
  {
    id: '5',
    title: 'ETL Pipeline - Migration de Données',
    category: 'Data',
    subcategory: 'Data Engineering',
    description: 'Pipeline ETL pour la migration et transformation de millions de données.',
    longDescription: 'Conception et implémentation d\'un pipeline ETL robuste pour migrer des données legacy vers un nouveau système.',
    tags: ['Python', 'SQL', 'Apache Airflow', 'AWS'],
    image: 'data center',
    context: 'Migration de 5 millions d\'enregistrements depuis un système legacy vers une architecture cloud moderne.',
    objectives: [
      'Migrer 100% des données sans perte',
      'Transformer et nettoyer les données',
      'Automatiser le processus de synchronisation'
    ],
    technologies: ['Python', 'Apache Airflow', 'PostgreSQL', 'AWS S3', 'Pandas'],
    results: 'Migration réussie de 5M d\'enregistrements, pipeline automatisé traitant 100k lignes/jour.',
    githubLink: '#'
  },
  {
    id: '6',
    title: 'API REST avec Documentation',
    category: 'Développement',
    subcategory: 'Backend Development',
    description: 'API REST complète avec authentification JWT et documentation Swagger.',
    longDescription: 'Développement d\'une API REST sécurisée et scalable avec documentation interactive.',
    tags: ['Node.js', 'Express', 'JWT', 'Swagger'],
    image: 'api development',
    context: 'Besoin d\'une API robuste pour connecter plusieurs applications et services.',
    objectives: [
      'Créer une API RESTful sécurisée',
      'Implémenter l\'authentification JWT',
      'Documenter automatiquement avec Swagger'
    ],
    technologies: ['Node.js', 'Express', 'JWT', 'MongoDB', 'Swagger', 'Jest'],
    results: 'API déployée servant 10k+ requêtes/jour avec 99.9% uptime.',
    githubLink: '#',
    demoLink: '#'
  },
  {
    id: '7',
    title: 'Automatisation Rapports Mensuels',
    category: 'Automatisation',
    subcategory: 'Python Automation',
    description: 'Script Python automatisant la génération et l\'envoi de rapports mensuels.',
    longDescription: 'Automatisation complète du processus de création et distribution des rapports mensuels.',
    tags: ['Python', 'Pandas', 'Plotly', 'Email'],
    image: 'data report',
    context: 'Création manuelle de 20 rapports mensuels prenant 2 jours de travail.',
    objectives: [
      'Automatiser la génération des rapports',
      'Créer des visualisations dynamiques',
      'Envoyer automatiquement aux destinataires'
    ],
    technologies: ['Python', 'Pandas', 'Plotly', 'ReportLab', 'SMTP'],
    results: 'Gain de 2 jours/mois, rapports générés en 10 minutes, zéro erreur.',
    githubLink: '#'
  },
  {
    id: '8',
    title: 'Chatbot IA Service Client',
    category: 'Développement',
    subcategory: 'IA & Chatbot',
    description: 'Chatbot intelligent utilisant le NLP pour répondre aux questions clients.',
    longDescription: 'Développement d\'un chatbot basé sur l\'IA capable de comprendre et répondre aux requêtes clients.',
    tags: ['Python', 'NLP', 'TensorFlow', 'React'],
    image: 'chatbot ai',
    context: 'Service client surchargé avec des questions répétitives quotidiennes.',
    objectives: [
      'Répondre automatiquement à 70% des questions',
      'Comprendre le contexte avec NLP',
      'Intégration web et mobile'
    ],
    technologies: ['Python', 'TensorFlow', 'NLTK', 'React', 'WebSocket'],
    results: 'Réduction de 65% des tickets support, satisfaction client +30%.',
    githubLink: '#',
    demoLink: '#'
  }
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(p => p.id === id);
};

export const getProjectsByCategory = (category: string): Project[] => {
  if (category === 'Tous') return projects;
  return projects.filter(p => p.category === category);
};

export const getProjectsBySubcategory = (subcategory: string): Project[] => {
  return projects.filter(p => p.subcategory === subcategory);
};

export const getRelatedProjects = (currentId: string, category: string, limit: number = 3): Project[] => {
  return projects
    .filter(p => p.id !== currentId && p.category === category)
    .slice(0, limit);
};
