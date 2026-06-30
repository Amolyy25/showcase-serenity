/**
 * Configuration centrale du site Serenity Fitness.
 * Modifier le contenu ici plutôt que dans les composants.
 */

export const site = {
  name: 'Serenity Fitness',
  url: 'https://serenityfitness.fr',
  phone: '+33686063741',
  phoneDisplay: '06 86 06 37 41',
  email: 'jolancleyet@serenityfitness.fr',
  whatsapp: 'https://wa.me/33686063741',
  formspree: 'https://formspree.io/f/xanepgnd',
  slogan: "Votre entraînement s'adapte à votre quotidien et non l'inverse",
  social: {
    instagram: 'https://www.instagram.com/serenityfitness',
    facebook: 'https://www.facebook.com/serenityfitness',
    youtube: 'https://www.youtube.com/@serenityfitness',
  },
} as const;

export const nav = [
  { label: 'Accueil', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'À Propos', href: '/apropos' },
  { label: 'Contact', href: '/contact' },
] as const;

export const heroBenefits = [
  { icon: 'fa-dumbbell', text: 'Matériel fourni' },
  { icon: 'fa-clock', text: '2h/semaine suffisent*' },
  { icon: 'fa-house', text: 'Chez vous, sans déplacement' },
] as const;

export const parcours = [
  {
    num: '01',
    title: 'Le bilan',
    text: "On fait le point sur votre condition physique, vos objectifs et votre quotidien. Gratuit, sans engagement.",
  },
  {
    num: '02',
    title: 'Votre programme',
    text: "Je construis un programme sur mesure, calibré pour votre niveau et le temps dont vous disposez.",
  },
  {
    num: '03',
    title: 'Les séances, chez vous',
    text: "J'arrive avec le matériel. Vous vous entraînez dans votre salon, votre jardin, à votre rythme.",
  },
  {
    num: '04',
    title: 'Le suivi',
    text: "On mesure les progrès, on ajuste le programme. Vous avancez, je reste à vos côtés.",
  },
] as const;

export const services = [
  {
    title: 'Coaching Personnalisé',
    image: '/image/perso-pelussin-coach-sportif.jpeg',
    alt: 'Entraînement personnel à domicile',
    text: "Programme sur mesure adapté à vos objectifs et votre niveau. Bénéficiez d'un suivi personnalisé pour atteindre vos objectifs plus rapidement.",
  },
  {
    title: 'Coaching Collectif',
    image: '/image/training-collectif-pelussin-annonat-vienne-coach-sportif.jpeg',
    alt: 'Coaching collectif en petit groupe',
    text: "Séances d'entraînement en petit groupe pour une ambiance motivante et dynamique. Profitez des avantages du coaching personnalisé à un tarif avantageux.",
  },
  {
    title: 'Coaching en Ligne',
    image: '/image/training-en-ligne-annonay-vienne-pelussin-coach-sportif.jpeg',
    alt: 'Coaching sportif en ligne',
    text: 'Suivi à distance et support continu. Restez motivé et progressez avec un accompagnement professionnel où que vous soyez.',
  },
] as const;

export const certifications = [
  'Bilan de votre condition physique.',
  "Séance d'entraînement adaptée à votre forme du jour (vous allez aimer vous entraîner !)",
  'Suivi de votre progression.',
  "Programme d'entraînement évolutif.",
] as const;

/* ---------- Page Services ---------- */

export const detailedServices = [
  {
    title: 'Entraînement à domicile',
    image: '/image/perso-pelussin-coach-sportif.jpeg',
    alt: 'Coaching individuel à domicile à Pélussin',
    reverse: false,
    features: [
      'Je me déplace directement chez vous',
      "Une serviette, une bouteille d'eau, un tapis : votre séance peut commencer",
      'Du temps gagné sur le trajet vers la salle',
      'Suivi régulier de vos progrès',
    ],
    cta: { label: 'Réserver une séance', href: '/contact' },
  },
  {
    title: 'Entraînement en groupe',
    image: '/image/training-collectif-pelussin-annonat-vienne-coach-sportif.jpeg',
    alt: 'Coaching collectif en petit groupe',
    reverse: true,
    features: [
      'Séances en petit groupe, façon circuit training (4 à 8 personnes)',
      'Ambiance dynamique et motivante',
      'Exercices adaptés à tous les niveaux',
      "Esprit d'équipe et émulation collective",
    ],
    cta: { label: 'Commencer mon suivi', href: '/#contact' },
  },
  {
    title: 'Coaching en ligne',
    image: '/image/training-en-ligne-annonay-vienne-pelussin-coach-sportif.jpeg',
    alt: 'Coaching sportif en ligne',
    reverse: false,
    features: [
      'Vidéos explicatives des exercices',
      'Une séance filmée en direct par semaine',
      "Accès à l'application mobile",
      'Support par message toute la semaine',
    ],
    cta: { label: 'Démarrer maintenant', href: '/#contact' },
  },
] as const;

export const signatureOffers = [
  {
    name: 'Élan Conscient',
    duration: '3 mois',
    sessions: '12 séances sur-mesure',
    featured: false,
    href: '/offres/elan-conscient',
    features: [
      '12 séances personnalisées à domicile',
      'Rituels bien-être',
      'Analyse corporelle',
      'Accompagnement WhatsApp',
      'Introduction à la souplesse',
      'Gourde Serenity premium offerte',
    ],
  },
  {
    name: 'Croissance Adaptative',
    duration: '6 mois',
    sessions: '36 séances premium',
    featured: true,
    href: '/offres/croissance-adaptative',
    features: [
      'Évaluation 360° complète',
      '36 séances personnalisées',
      'Missions hebdomadaires personnalisées',
      'Bilans mensuels détaillés',
      'Accompagnement anti-stress',
      'Collection Signature premium',
    ],
  },
  {
    name: 'Maîtrise Authentique',
    duration: '12 mois',
    sessions: '72 séances VIP',
    featured: false,
    href: '/offres/maitrise-authentique',
    features: [
      'Pré-bilan complet (mental, physique, nutrition)',
      '72 séances VIP personnalisées',
      'Planification stratégique annuelle',
      'Bilans trimestriels complets',
      'Programmes vidéo souplesse exclusifs',
      'Collection Prestige',
    ],
  },
] as const;

export const competences = [
  { icon: 'fa-dumbbell', title: 'Musculation', text: 'Développez votre force et votre masse musculaire avec des programmes adaptés.' },
  { icon: 'fa-weight-scale', title: 'Perte de poids', text: 'Atteignez vos objectifs de manière saine et durable.' },
  { icon: 'fa-heart-pulse', title: 'Remise en forme', text: 'Retrouvez votre énergie et améliorez votre condition physique globale.' },
  { icon: 'fa-person-running', title: 'Étirements & souplesse', text: 'Gagnez en souplesse et réduisez vos tensions musculaires avec des exercices ciblés.' },
] as const;

export const faqs = [
  {
    q: 'Combien de temps pour voir des résultats ?',
    a: "Comptez 1 à 4 mois pour les premiers résultats. Avec environ 2 séances par semaine, vous obtenez des progrès durables qui s'intègrent à votre quotidien.",
  },
  {
    q: "Ai-je besoin d'équipement spécifique ?",
    a: 'Le programme s\'adapte à votre équipement. On peut travailler au poids du corps ou avec du matériel simple, que je fournis.',
  },
  {
    q: 'Comment se déroule le suivi en ligne ?',
    a: "Via une application dédiée, avec des points hebdomadaires et un support continu par message.",
  },
  {
    q: 'Dans quelles zones intervenez-vous autour de Pélussin ?',
    a: 'Dans un rayon de 25 km autour de Pélussin : Vienne, Annonay et les communes environnantes. Le déplacement est inclus.',
  },
  {
    q: 'Quels sont les avantages du coaching à domicile ?',
    a: 'Vous gagnez le temps de trajet, vous vous entraînez dans un cadre confortable et familier, avec un suivi adapté à votre espace.',
  },
] as const;

/* ---------- Page À Propos ---------- */

export const aboutStats = [
  { number: '15+', label: "Ans d'expérience" },
  { number: '25 km', label: "Zone d'intervention" },
] as const;

export const story = [
  "Passionné de sport depuis mon plus jeune âge, j'ai exploré bien des disciplines — du football au badminton. Adolescent, j'ai commencé à m'entraîner à domicile, puis j'ai testé la salle de sport.",
  "Mais les contraintes de la salle — déplacement, disponibilité des machines et des poids — ne me convenaient pas. J'ai donc repris l'entraînement chez moi.",
  "Ma pratique a été fortement influencée par les travaux d'Olivier Lafay : une méthode respectueuse de l'individu, qui donne d'excellents résultats avec peu de temps d'entraînement.",
  "Fort de plus de 15 ans d'expérience à domicile, j'ai choisi d'en faire mon métier. Ma mission : faire de votre entraînement un allié, jamais une contrainte.",
] as const;

export const values = [
  { icon: 'fa-heart', title: 'Passion', text: "Passionné de musculation, je partage ma motivation pour qu'elle vous inspire à votre tour." },
  { icon: 'fa-bullseye', title: 'Engagement', text: 'Écoute, clarté et mise en action concrète pour vous guider vers votre réussite.' },
  { icon: 'fa-users', title: 'Suivi personnalisé', text: "Chaque personne est unique. On fait régulièrement le point pour s'adapter à vos contraintes." },
] as const;

/* ---------- Page Contact ---------- */

export const contactMethods = [
  { icon: 'fa-phone', title: 'Téléphone', text: '06 86 06 37 41', href: 'tel:+33686063741' },
  { icon: 'fa-whatsapp', brand: true, title: 'WhatsApp', text: 'Message direct', href: 'https://wa.me/33686063741' },
  { icon: 'fa-envelope', title: 'Email', text: 'Réponse sous 24 h', href: 'mailto:jolancleyet@serenityfitness.fr' },
] as const;

export const contactInfo = [
  { icon: 'fa-phone', title: 'Téléphone', lines: ['06 86 06 37 41', 'Lun–Sam : 7h–21h'] },
  { icon: 'fa-envelope', title: 'Email', lines: ['jolancleyet@serenityfitness.fr', 'Réponse sous 24 h'] },
  { icon: 'fa-location-dot', title: 'Zone', lines: ['Rayon de 25 km autour de Pélussin', 'Déplacement à domicile inclus'] },
] as const;

export const contactSubjects = [
  { value: '', label: 'Choisissez un sujet' },
  { value: 'coaching', label: 'Coaching personnalisé' },
  { value: 'programme', label: "Programme d'entraînement" },
  { value: 'reservation', label: 'Réservation coaching domicile' },
  { value: 'autre', label: 'Autre' },
] as const;

export const contactFaqs = [
  {
    q: 'Comment se déroule la première séance ?',
    a: "On évalue votre condition physique, on définit vos objectifs, puis on établit ensemble un plan personnalisé adapté à vos besoins.",
  },
  {
    q: 'Quels sont vos tarifs ?',
    a: 'Ils varient selon la formule et la fréquence des séances. Contactez-moi pour un devis personnalisé.',
  },
  {
    q: 'Dans quelles zones intervenez-vous ?',
    a: "Pélussin, Vienne, Annonay et les communes dans un rayon de 25 km. Le déplacement est inclus.",
  },
] as const;

export const featuredReview = {
  text: 'Coach très attentif et efficace, je le recommande grandement',
  author: 'Andreas',
  date: 'Visité en septembre 2025',
  rating: 5,
} as const;
