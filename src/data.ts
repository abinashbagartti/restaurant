import { ExpertiseItem, SimulatorOption, SyncDatabaseItem, PipelineEvent } from './types';

export const expertisesData: ExpertiseItem[] = [
  {
    id: 'restauration',
    num: '01',
    title: 'Digitalisez votre établissement.',
    description: 'Plateformes digitales complètes pour les restaurants qui veulent piloter et accélérer leur croissance en évitant les commissions abusives des plateformes tierces.',
    points: [
      'Réservation de table en ligne automatisée',
      'Click & Collect autonome (0% commissions)',
      'Fichier client & Campagnes marketing SMS/Email'
    ],
    icon: 'Store'
  },
  {
    id: 'tpe_pme',
    num: '02',
    title: 'Automatisez vos opérations.',
    description: 'Espaces Notion sur-mesure connectés aux API de vos outils métiers (Stripe, Qonto, CRM, etc.), combinés à des intelligences artificielles formées pour automatiser vos tâches récurrentes.',
    points: [
      'Workspace Notion unifié & synchronisé',
      'Prospection B2B automatisée par IA',
      'Tableaux de bord automatisés en temps réel'
    ],
    icon: 'Users'
  },
  {
    id: 'btp',
    num: '03',
    title: 'Valorisez votre expertise.',
    description: 'Nous aidons les professionnels du bâtiment et de la construction à structurer leur vitrine en ligne, diffuser leurs plus belles réalisations et générer des chantiers qualifiés localement.',
    points: [
      'SEO de proximité ultra-ciblé',
      'Galeries de projets interactive (Avant / Après)',
      'Formulaires d\'estimation de chantier optimisés'
    ],
    icon: 'HardHat'
  },
  {
    id: 'tech_startups',
    num: '04',
    title: 'Infrastructures agiles.',
    description: 'Sites Web vitrines et e-commerce ultra-rapides, élégamment stylisés et optimisés pour le référencement naturel. Parfait pour les lancements rapides et les levées de fonds.',
    points: [
      'Landing page SaaS haute conversion',
      'Optimisation SEO technique et vitesse',
      'Tunnels de vente & Modules d\'abonnement stripe'
    ],
    icon: 'Laptop'
  }
];

export const simulatorOptions: SimulatorOption[] = [
  {
    id: 'vitrine',
    name: 'Site Vitrine Premium',
    description: 'Design haut de gamme sur-mesure, interface adaptative fluide (mobile first), optimisation SEO de base et intégration analytique complète.',
    setupCost: 500,
    monthlyCost: 0,
    isBaseline: true
  },
  {
    id: 'clickcollect',
    name: 'Click & Collect Autonome',
    description: 'Espace de commande directe sans frais intermédiaires. Idéal pour économiser jusqu\'à 30% par commande comparativement aux plateformes tierces.',
    setupCost: 500,
    monthlyCost: 0
  },
  {
    id: 'reservation',
    name: 'Réservation en Ligne',
    description: 'Système intelligent de prise de rendez-vous ou réservation de table avec rappels SMS/emails automatiques pour diviser par 4 les "no-shows".',
    setupCost: 250,
    monthlyCost: 0
  },
  {
    id: 'fidelite',
    name: 'Module Fidélité & Récompense',
    description: 'Programme de fidélisation dématérialisé pour engager vos clients réguliers et augmenter le panier moyen de 25% grâce au parrainage.',
    setupCost: 300,
    monthlyCost: 0
  },
  {
    id: 'avis',
    name: 'Avis & E-réputation',
    description: 'Collecteur automatisé d\'avis Google et Tripadvisor filtrant intelligemment les retours clients pour ne retenir que les notes 5 étoiles.',
    setupCost: 200,
    monthlyCost: 0
  },
  {
    id: 'newsletter',
    name: 'Newsletter & SMS Direct',
    description: 'Formulaire de capture d\'emails et outil d\'envoi massif pour communiquer directement vos promotions auprès de votre communauté.',
    setupCost: 200,
    monthlyCost: 0
  },
  {
    id: 'hebergement',
    name: 'Hébergement & Maintenance Pro',
    description: 'Serveurs cloud privés à haute performance écologique (basés à Paris), sauvegardes journalières automatisées et assistance corrective prioritaire.',
    setupCost: 300,
    monthlyCost: 25
  }
];

export const syncDatabases: SyncDatabaseItem[] = [
  {
    id: 'db1',
    name: 'CRM_Clients_LaVision',
    source: 'Stripe API',
    status: 'syncing',
    icon: 'Users'
  },
  {
    id: 'db2',
    name: 'Projets_Actifs_Mise%20a%20jour',
    source: 'Make / Zapier',
    status: 'idle',
    icon: 'FolderKanban'
  },
  {
    id: 'db3',
    name: 'Pilotage_Tresorerie_Qonto',
    source: 'Qonto API',
    status: 'syncing',
    icon: 'Wallet'
  }
];

export const pipelineEvents: PipelineEvent[] = [
  {
    id: 'ev1',
    title: 'Réponse positive qualifiée',
    description: '"Très intéressé par la démo d\'automatisation, disponible jeudi après-midi à 14h."',
    timeAgo: '9m',
    status: 'positive'
  },
  {
    id: 'ev2',
    title: 'Email de suivi envoyé',
    description: 'Séquence commerciale 1 de relance personnalisée déclenchée automatiquement par l\'agent.',
    timeAgo: '1h',
    status: 'sent'
  },
  {
    id: 'ev3',
    title: 'Lead qualifié collecté',
    description: 'Données vérifiées et ajoutées au CRM LaVision : Gérant Restaurant Le Gourmet.',
    timeAgo: '4h',
    status: 'positive'
  }
];
