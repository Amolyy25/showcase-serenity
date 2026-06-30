/**
 * Parcours signature. Une entrée = une route /offres/<slug>.
 */

export interface Offre {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroStats: { icon: string; label: string }[];
  introTitle: string;
  introText: string;
  experience: { icon: string; title: string; features: string[] }[];
  betweenSessionsText: string;
  bonus: { image: string; title: string; text: string }[];
  tiles: { image: string; caption: string }[];
  faqs: { q: string; a: string }[];
  ctaSubject: string;
  ctaDuree: string;
}

/** Valeurs partagées — « l'esprit Serenity », identiques sur chaque offre. */
export const espritValues = [
  { icon: 'fa-handshake', title: 'Partenariat authentique', text: "Plus qu'une relation coach/élève : un vrai partenariat basé sur l'écoute et la confiance." },
  { icon: 'fa-infinity', title: 'Transformation durable', text: "On cultive l'autonomie et la bienveillance pour des résultats qui durent." },
  { icon: 'fa-heart', title: 'Espace de confiance', text: 'Un environnement bienveillant où vous avancez à votre rythme, sans jugement.' },
  { icon: 'fa-compass', title: 'Votre rythme naturel', text: 'Je respecte et honore votre rythme unique, sans forcer.' },
] as const;

export const offres: Offre[] = [
  {
    slug: 'elan-conscient',
    metaTitle: 'Élan Conscient | Signature Serenity Fitness',
    metaDescription:
      "Élan Conscient : 3 mois pour (re)sentir votre corps, relancer l'énergie et installer des rituels bien-être. Coaching premium à Pélussin, Vienne, Condrieu, Givors et alentours.",
    title: 'Élan Conscient',
    subtitle: 'Pour réveiller votre corps et retrouver le plaisir du mouvement',
    heroImage: '/image/herofond3.jpg',
    heroStats: [
      { icon: 'fa-calendar-check', label: '12 séances' },
      { icon: 'fa-wind', label: 'Rituels bien-être' },
      { icon: 'fa-mobile-alt', label: 'Suivi WhatsApp' },
    ],
    introTitle: "Plus qu'une simple remise en forme",
    introText:
      "Élan Conscient, c'est un éveil à votre corps et à vos capacités. Vous redécouvrez le plaisir du mouvement, sans pression, avec un accompagnement d'exception qui respecte votre rythme naturel. Parfait pour celles et ceux qui souhaitent renouer avec leur énergie et installer des rituels bien-être durables.",
    experience: [
      {
        icon: 'fa-heart',
        title: '12 séances sur-mesure',
        features: [
          'Cadre privilégié chez vous, sans déplacement',
          'Coaching intuitif adapté à votre rythme naturel',
          'Matériel fourni et mis en place pour vous',
          'Analyse corporelle',
        ],
      },
      {
        icon: 'fa-leaf',
        title: 'Rituels bien-être intégrés',
        features: [
          'Entrer dans un état méditatif en début de séance',
          'Moments de présence à soi pour ancrer les progrès',
          'Introduction guidée à la souplesse',
        ],
      },
    ],
    betweenSessionsText:
      "Vous n'êtes jamais seul. Bénéficiez d'un suivi motivationnel par message, d'un accompagnement WhatsApp exclusif, et d'une session « Invite un proche » pour partager votre élan avec quelqu'un qui compte.",
    bonus: [
      { image: '/image/gourde.jpeg', title: 'Gourde Serenity premium', text: 'Design élégant et pratique, elle vous rappelle de prendre soin de vous à chaque gorgée.' },
    ],
    tiles: [
      { image: '/image/personaltraining.jpeg', caption: 'Séances personnalisées' },
      { image: '/image/meditation2.jpeg', caption: 'Respiration & présence' },
      { image: '/image/trainingmulti1.jpeg', caption: 'Souplesse' },
    ],
    faqs: [
      { q: 'Combien de temps pour voir des résultats ?', a: "Comptez 1 à 4 mois pour les premiers résultats. Avec environ 2 séances par semaine, vous obtenez des progrès durables qui s'intègrent à votre quotidien." },
      { q: "Ai-je besoin d'équipement spécifique ?", a: 'Le programme s’adapte à votre équipement. On peut travailler au poids du corps ou avec du matériel simple.' },
      { q: 'Quels moyens de paiement acceptez-vous ?', a: 'Carte bancaire, espèces, chèques et virement bancaire.' },
      { q: 'Dans quelles zones intervenez-vous ?', a: 'Dans un rayon de 25 km autour de Pélussin : Vienne, Annonay et les communes environnantes. Le déplacement est inclus.' },
    ],
    ctaSubject: 'elan-conscient',
    ctaDuree: '3mois',
  },
  {
    slug: 'croissance-adaptative',
    metaTitle: 'Croissance Adaptative | Signature Serenity Fitness',
    metaDescription:
      'Croissance Adaptative : 6 mois pour une métamorphose profonde. 36 séances premium, évaluation 360°, missions hebdo, accompagnement anti-stress. Pélussin, Vienne, Condrieu, Givors…',
    title: 'Croissance Adaptative',
    subtitle: 'Pour une métamorphose profonde, corps et esprit',
    heroImage: '/image/herofond4.jpg',
    heroStats: [
      { icon: 'fa-stethoscope', label: 'Évaluation 360°' },
      { icon: 'fa-calendar-alt', label: '36 séances premium' },
      { icon: 'fa-brain', label: 'Coaching mental' },
    ],
    introTitle: "Votre corps et votre esprit méritent une attention d'exception",
    introText:
      "Croissance Adaptative, c'est bien plus qu'un programme de transformation physique. C'est une expérience holistique qui allie performance, bien-être mental et épanouissement personnel. Vous bâtissez les fondations d'un équilibre durable qui transforme votre quotidien.",
    experience: [
      {
        icon: 'fa-dumbbell',
        title: '36 séances premium',
        features: [
          'Entraînement adapté à votre niveau et évolutif',
          'Techniques avancées de mobilité et récupération',
          'Progression mesurée et ajustée chaque semaine',
          'Coaching en direct avec corrections en temps réel',
        ],
      },
      {
        icon: 'fa-chart-line',
        title: 'Bilans mensuels complets',
        features: [
          'Évolution physique mesurée et photographiée',
          'Bilan mental : énergie, motivation, confiance',
          'Ajustement du programme selon vos progrès',
          'Micro-objectifs pour créer des habitudes durables',
        ],
      },
      {
        icon: 'fa-spa',
        title: 'Accompagnement anti-stress',
        features: [
          'Étirement et souplesse',
          'Techniques de respiration',
          'Ressources bien-être pour gérer le quotidien',
          'Ligne directe avec le coach en cas de baisse de motivation',
        ],
      },
    ],
    betweenSessionsText: '',
    bonus: [
      { image: '/image/t-shirt-technique.png', title: 'T-shirt technique Serenity', text: 'Confort optimal, respirabilité maximale et design premium. Parfait pour vos entraînements.' },
      { image: '/image/gourde.jpeg', title: 'Gourde premium Serenity', text: 'Hydratation élégante pour vos sessions. Un objet du quotidien qui vous inspire.' },
    ],
    tiles: [
      { image: '/image/trainingper1.jpeg', caption: 'Coaching premium' },
      { image: '/image/meditation.jpeg', caption: 'Anti-stress guidé' },
      { image: '/image/trainingmulti1.jpeg', caption: 'Planification & bilans' },
    ],
    faqs: [
      { q: 'Combien de temps pour voir des résultats ?', a: "Comptez 1 à 4 mois pour les premiers résultats. Avec environ 2 séances par semaine, vous obtenez des progrès durables qui s'intègrent à votre quotidien." },
      { q: "Ai-je besoin d'équipement spécifique ?", a: 'Le programme s’adapte à votre équipement. On peut travailler au poids du corps ou avec du matériel simple.' },
      { q: 'Quels moyens de paiement acceptez-vous ?', a: 'Carte bancaire, espèces, chèques et virement bancaire.' },
      { q: 'Dans quelles zones intervenez-vous ?', a: 'Dans un rayon de 25 km autour de Pélussin : Vienne, Annonay et les communes environnantes. Le déplacement est inclus.' },
    ],
    ctaSubject: 'croissance-adaptative',
    ctaDuree: '6mois',
  },
  {
    slug: 'maitrise-authentique',
    metaTitle: 'Maîtrise Authentique | Signature Serenity Fitness',
    metaDescription:
      "Maîtrise Authentique : 12 mois d'excellence pour une autonomie totale. 72 séances VIP, planification stratégique annuelle, bilans trimestriels, coaching mental premium.",
    title: 'Maîtrise Authentique',
    subtitle: "L'excellence pour une autonomie et un équilibre de vie sans retour en arrière",
    heroImage: '/image/coach-sportif5.jpeg',
    heroStats: [
      { icon: 'fa-crown', label: '72 séances VIP' },
      { icon: 'fa-road', label: 'Stratégie annuelle' },
      { icon: 'fa-brain', label: 'Coaching mental' },
    ],
    introTitle: "Le summum de l'accompagnement Serenity",
    introText:
      'Maîtrise Authentique, idéal pour les personnes exigeantes qui cherchent un changement total de paradigme, physique et mental. Vous construisez une autonomie, un équilibre durable et des outils pour piloter votre vie avec sérénité et performance.',
    experience: [
      {
        icon: 'fa-star',
        title: '72 séances VIP personnalisées',
        features: [
          "Entraînement d'élite adapté à vos objectifs",
          'Techniques avancées et progression optimale',
          'Séances évolutives selon vos progrès',
        ],
      },
      {
        icon: 'fa-map',
        title: 'Planification stratégique annuelle',
        features: [
          'Objectifs trimestriels',
          'Plan de route évolutif selon vos avancées',
          'Vision long terme et stratégie adaptative',
          'Ajustements en temps réel selon votre vie',
        ],
      },
      {
        icon: 'fa-trophy',
        title: 'Défis et missions avancées',
        features: [
          'Missions mensuelles : prise de parole bienveillante',
          'Gestion des imprévus (fast-food & stress) en situation réelle',
        ],
      },
      {
        icon: 'fa-chart-pie',
        title: 'Bilans trimestriels complets',
        features: [
          'Évaluation physique détaillée avec photos',
          'Bilan mental : confiance, énergie, gestion du stress',
          'Ajustement stratégique pour le trimestre suivant',
        ],
      },
      {
        icon: 'fa-video',
        title: 'Programmes vidéo exclusifs',
        features: [
          'Séances souplesse personnalisées pour vos jours libres',
          'Exercices filmés avec consignes détaillées',
        ],
      },
    ],
    betweenSessionsText: '',
    bonus: [
      { image: '/image/t-shirt-laine-merinos.jpg', title: 'T-shirt mérinos premium', text: 'Tissu mérinos : respirant, ultra doux et antibactérien, évacuation des odeurs pour un confort longue durée. Finition soignée et personnalisation élégante Serenity.' },
      { image: '/image/gourde.jpeg', title: 'Gourde Serenity', text: 'Hydratation élégante et durable. Un compagnon quotidien qui vous inspire.' },
    ],
    tiles: [
      { image: '/image/trainingper1.jpeg', caption: 'Sessions VIP' },
      { image: '/image/coach-sportif-meditation.jpeg', caption: 'Sérénité' },
      { image: '/image/personnaltrainer5.jpg', caption: 'Stratégie annuelle' },
    ],
    faqs: [
      { q: 'Combien de temps pour voir des résultats ?', a: "Comptez 1 à 4 mois pour les premiers résultats. Avec environ 2 séances par semaine, vous obtenez des progrès durables qui s'intègrent à votre quotidien." },
      { q: "Ai-je besoin d'équipement spécifique ?", a: 'Le programme s’adapte à votre équipement. On peut travailler au poids du corps ou avec du matériel simple.' },
      { q: 'Quels moyens de paiement acceptez-vous ?', a: 'Carte bancaire, espèces, chèques et virement bancaire.' },
      { q: 'Dans quelles zones intervenez-vous ?', a: 'Dans un rayon de 25 km autour de Pélussin : Vienne, Annonay et les communes environnantes. Le déplacement est inclus.' },
    ],
    ctaSubject: 'maitrise-authentique',
    ctaDuree: '12mois',
  },
];
