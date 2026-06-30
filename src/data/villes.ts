/**
 * Pages locales (SEO). Une entrée = une ville = une route /villes/<slug>.
 */

export interface Ville {
  slug: string;
  name: string;
  postal: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroDescription: string;
  servicesHeading: string;
  servicesIntro: string;
  services: { image: string; title: string; text: string }[];
  testimonial: { text: string; author: string; date: string };
  faqHeading: string;
  faqs: { q: string; a: string }[];
  ctaLabel: string;
}

export const villes: Ville[] = [
  {
    slug: 'pelussin',
    name: 'Pélussin',
    postal: '42410',
    metaTitle: 'Coach Sportif à Domicile Pélussin (42410) | Serenity Fitness',
    metaDescription:
      'Coach sportif à domicile à Pélussin. Remise en forme, perte de poids, préparation physique. Véranne, Roisey, Maclas. Bilan gratuit.',
    h1: 'Coach sportif à domicile à Pélussin',
    heroDescription:
      "Vous cherchez un coach à domicile à Pélussin ? J'interviens dans toute la commune et alentours (Véranne, Roisey, Maclas) avec du matériel fourni et un suivi pro.",
    servicesHeading: 'Coaching sportif personnalisé à Pélussin et le Pilat',
    servicesIntro:
      'Votre coach sportif à domicile à Pélussin intervient à Véranne, Roisey, Maclas et communes voisines. Séances sur-mesure, matériel fourni, créneaux souples et accompagnement nutritionnel possible.',
    services: [
      {
        image: '/image/perso-pelussin-coach-sportif.jpeg',
        title: 'Remise en forme à domicile',
        text: "Travail progressif du souffle, mobilité et renforcement chez vous ou en plein air (Parc naturel régional du Pilat, passerelle de Pélussin). Idéal pour relancer l'énergie au quotidien.",
      },
      {
        image: '/image/training-collectif-pelussin-annonat-vienne-coach-sportif.jpeg',
        title: 'Perte de poids durable',
        text: 'Renforcement, cardio et habitudes réalistes. Un personal trainer à Pélussin qui vous aide à tenir dans la durée, avec un cadre nutritionnel simple.',
      },
      {
        image: '/image/training-en-ligne-annonay-vienne-pelussin-coach-sportif.jpeg',
        title: 'Préparation physique & Seniors',
        text: 'Objectifs spécifiques (rando dans le Pilat, reprise sportive) et sécurité des mouvements pour les seniors : équilibre, force utile et mobilité.',
      },
    ],
    testimonial: {
      text: "On a fait un cours en visio, Jolan a su rectifier nos postures même à distance. Il prend le temps de nous réexpliquer l'exercice pour qu'on comprenne bien tous les mouvements et respirations à faire. Je vous le recommande.",
      author: 'Cindy Sérillon',
      date: 'Visité en octobre 2025',
    },
    faqHeading: 'Foire aux questions Pélussin',
    faqs: [
      { q: 'Intervenez-vous à Véranne, Roisey et Maclas ?', a: 'Oui, votre coach sportif à domicile à Pélussin (42410) couvre ces communes et l’ensemble du Pilat Rhodanien.' },
      { q: 'Faut-il du matériel pour commencer ?', a: "Non, j'apporte l'essentiel. Les séances peuvent aussi se faire au poids du corps, adaptées à votre espace." },
      { q: 'Combien de temps pour voir des résultats ?', a: 'Les premiers changements apparaissent souvent entre 4 et 8 semaines avec 1 à 2 séances par semaine et de bonnes habitudes au quotidien.' },
      { q: 'Proposez-vous un accompagnement nutritionnel ?', a: 'Oui, un cadre simple et pragmatique peut être intégré pour soutenir la perte de poids et l’énergie.' },
    ],
    ctaLabel: 'Demandez votre bilan gratuit à Pélussin',
  },
  {
    slug: 'vienne',
    name: 'Vienne',
    postal: '38200',
    metaTitle: 'Coach Sportif à Domicile Vienne (38200) | Serenity Fitness',
    metaDescription:
      'Coach sportif à domicile à Vienne (38200). Remise en forme, perte de poids, préparation physique. Estressin, Malissol, Saint-Romain-en-Gal. Bilan gratuit.',
    h1: 'Coach sportif à domicile à Vienne (38200)',
    heroDescription:
      'À Vienne, Serenity Fitness accompagne chaque habitant avec un coaching sportif à domicile bienveillant et efficace. Remise en forme, perte de poids, préparation physique ou coaching seniors : votre programme est construit pour votre quotidien, chez vous, sur les berges du Rhône ou autour du théâtre antique.',
    servicesHeading: 'Coaching sur-mesure à Vienne',
    servicesIntro:
      'Votre coach sportif à domicile à Vienne se déplace dans tous les quartiers (Estressin, Malissol, centre-ville, Saint-Romain-en-Gal) et communes proches (Condrieu, Ampuis). Matériel fourni, créneaux souples et séances pensées pour votre niveau, votre santé et votre emploi du temps.',
    services: [
      {
        image: '/image/perso-pelussin-coach-sportif.jpeg',
        title: 'Remise en forme à domicile à Vienne',
        text: "Sessions progressives chez vous ou en extérieur (berges du Rhône, belvédère de Pipet) pour retrouver souffle, mobilité et plaisir de s'entraîner. Programme sur mesure pour les habitants d'Estressin, Malissol et Saint-Romain-en-Gal.",
      },
      {
        image: '/image/training-collectif-pelussin-annonat-vienne-coach-sportif.jpeg',
        title: 'Perte de poids durable',
        text: 'Travail cardio-musculaire, renforcement et habitudes réalistes. Un personal trainer à Vienne qui vous aide à tenir dans la durée. Accompagnement nutritionnel simple pour soutenir vos résultats.',
      },
      {
        image: '/image/training-en-ligne-annonay-vienne-pelussin-coach-sportif.jpeg',
        title: 'Préparation physique & Coaching seniors',
        text: 'Course locale, randonnée dans le Pilat, prévention des blessures. Équilibre, force utile et mobilité pour les seniors. Programmes adaptés aux objectifs de chaque habitant de Vienne.',
      },
    ],
    testimonial: {
      text: "Coach attentif et à l'écoute des besoins de ses élèves ! Propose des cours à distance, un vrai atout pour moi : ça m'évite de courir dans une salle après le boulot et me laisse plus de temps à la maison.",
      author: 'Tony Saccucci',
      date: 'Visité en octobre 2025',
    },
    faqHeading: 'Foire aux questions Vienne',
    faqs: [
      { q: 'Intervenez-vous à Estressin, Malissol et Saint-Romain-en-Gal ?', a: 'Oui, votre coach sportif à domicile à Vienne (38200) couvre ces quartiers et les communes proches (Condrieu, Ampuis).' },
      { q: 'Faut-il du matériel pour commencer ?', a: "Non, j'apporte l'essentiel. Les séances peuvent aussi se faire au poids du corps et s'adaptent à votre espace." },
      { q: 'Combien de temps pour voir des résultats ?', a: 'Les premiers changements arrivent souvent entre 4 et 8 semaines avec 1 à 2 séances/semaine et de bonnes habitudes au quotidien.' },
      { q: 'Proposez-vous un accompagnement nutritionnel ?', a: 'Oui, un cadre simple et pragmatique peut être intégré pour soutenir la perte de poids et l’énergie.' },
    ],
    ctaLabel: 'Réservez votre séance à Vienne',
  },
  {
    slug: 'annonay',
    name: 'Annonay',
    postal: '07100',
    metaTitle: 'Coach Sportif à Domicile Annonay (07100) | Serenity Fitness',
    metaDescription:
      'Coach sportif à domicile à Annonay. Remise en forme, perte de poids, préparation physique. Davézieux, Boulieu-lès-Annonay. Bilan gratuit.',
    h1: 'Coach sportif à domicile à Annonay',
    heroDescription:
      "Besoin d'un coach sportif à Annonay pour perdre du poids ou vous remettre en forme ? Je me déplace à Annonay, Davézieux et Boulieu-lès-Annonay. Séances à domicile, matériel fourni, programme adapté à votre niveau et à vos objectifs.",
    servicesHeading: 'Coaching sportif personnalisé à Annonay et ses environs',
    servicesIntro:
      'Votre coach sportif à domicile à Annonay intervient à Davézieux et Boulieu-lès-Annonay. Séances sur-mesure, matériel fourni, créneaux souples et accompagnement nutritionnel possible.',
    services: [
      {
        image: '/image/perso-pelussin-coach-sportif.jpeg',
        title: 'Remise en forme à domicile',
        text: "Renforcement progressif, mobilité et cardio adaptés à votre niveau. Séances chez vous ou en extérieur (parcs d'Annonay, berges de la Deûme).",
      },
      {
        image: '/image/training-collectif-pelussin-annonat-vienne-coach-sportif.jpeg',
        title: 'Perte de poids durable',
        text: 'Combinaison cardio-musculation et habitudes réalistes. Un personal trainer à Annonay qui vous aide à tenir dans la durée, avec un cadre nutritionnel simple.',
      },
      {
        image: '/image/training-en-ligne-annonay-vienne-pelussin-coach-sportif.jpeg',
        title: 'Préparation physique & Seniors',
        text: "Objectifs spécifiques (événements locaux, randonnées), prévention des blessures, équilibre et force utile pour les seniors d'Annonay et alentours.",
      },
    ],
    testimonial: {
      text: 'Coach très attentif et efficace, je le recommande grandement.',
      author: 'Andreas',
      date: 'Visité en septembre 2024',
    },
    faqHeading: 'Foire aux questions Annonay',
    faqs: [
      { q: 'Intervenez-vous à Davézieux et Boulieu-lès-Annonay ?', a: 'Oui, votre coach sportif à domicile à Annonay (07100) couvre ces communes et les alentours proches.' },
      { q: 'Faut-il du matériel pour commencer ?', a: "Non, j'apporte l'essentiel. Les séances peuvent aussi se faire au poids du corps, adaptées à votre espace." },
      { q: 'Combien de temps pour voir des résultats ?', a: 'Les premiers changements apparaissent souvent entre 4 et 8 semaines avec 1 à 2 séances par semaine et de bonnes habitudes au quotidien.' },
      { q: 'Proposez-vous un accompagnement nutritionnel ?', a: 'Oui, un cadre simple et pragmatique peut être intégré pour soutenir la perte de poids et l’énergie.' },
    ],
    ctaLabel: 'Réservez votre séance à Annonay',
  },
];
