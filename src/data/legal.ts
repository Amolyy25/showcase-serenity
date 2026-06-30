/**
 * Pages légales. Une entrée = une route /legal/<slug>.
 */

export interface LegalDoc {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  sections: { heading: string; body: string }[];
}

export const legalDocs: LegalDoc[] = [
  {
    slug: 'mentions-legales',
    title: 'Mentions légales',
    metaTitle: 'Mentions Légales | Serenity Fitness',
    metaDescription:
      "Mentions légales de Serenity Fitness : éditeur, hébergeur, propriété intellectuelle et conditions d'utilisation du site.",
    sections: [
      { heading: 'Éditeur du site', body: 'Serenity Fitness — coach sportif à domicile. Téléphone : 06 86 06 37 41. Email : jolancleyet@serenityfitness.fr.' },
      { heading: 'Hébergement', body: "o2switch — SAS au capital de 100 000 €, 222-224 Boulevard Gustave Flaubert, 63000 Clermont-Ferrand, France. Téléphone : 04 44 44 60 40." },
      { heading: 'Propriété intellectuelle', body: 'Les contenus (textes, images, graphismes) sont la propriété de Serenity Fitness, sauf mention contraire. Toute reproduction est interdite sans autorisation.' },
      { heading: 'Données personnelles', body: "Les informations transmises via le formulaire sont utilisées uniquement pour répondre aux demandes. Vous disposez d'un droit d'accès, de rectification et de suppression." },
      { heading: 'Responsabilité', body: "Serenity Fitness ne saurait être tenu responsable des dommages directs ou indirects liés à l'utilisation du site." },
    ],
  },
  {
    slug: 'conditions-generales',
    title: 'Conditions générales',
    metaTitle: 'Conditions Générales | Serenity Fitness',
    metaDescription:
      'Conditions générales de Serenity Fitness : prestations, réservation, paiement, annulations, sécurité et responsabilité.',
    sections: [
      { heading: 'Prestations', body: 'Coaching sportif à domicile, en groupe et en ligne. Contenu personnalisé selon vos objectifs.' },
      { heading: 'Réservation & paiement', body: 'Réservation par formulaire ou téléphone. Paiement à la séance ou au forfait. Facture sur demande.' },
      { heading: 'Annulations', body: "Annulation gratuite jusqu'à 24 h avant la séance. Moins de 24 h : séance due, sauf cas de force majeure." },
      { heading: 'Sécurité', body: "L'usager s'engage à communiquer tout problème de santé. Le coach adapte les exercices en conséquence." },
      { heading: 'Responsabilité', body: "Le coach met en œuvre les moyens nécessaires ; l'atteinte des objectifs dépend de l'implication du client." },
    ],
  },
  {
    slug: 'politique-confidentialite',
    title: 'Politique de confidentialité',
    metaTitle: 'Politique de Confidentialité | Serenity Fitness',
    metaDescription:
      'Politique de confidentialité de Serenity Fitness : données collectées, finalités, base légale, conservation, destinataires et vos droits.',
    sections: [
      { heading: 'Données collectées', body: 'Nom, email, téléphone et message via le formulaire de contact.' },
      { heading: 'Finalités', body: 'Répondre à votre demande, vous recontacter et planifier des séances.' },
      { heading: 'Base légale', body: 'Intérêt légitime et exécution de mesures précontractuelles.' },
      { heading: 'Conservation', body: 'Jusqu’à 24 mois maximum après le dernier contact, sauf obligation légale contraire.' },
      { heading: 'Destinataires', body: 'Serenity Fitness uniquement. Aucun transfert à des tiers non autorisés.' },
      { heading: 'Vos droits', body: 'Accès, rectification, suppression, opposition, limitation. Contact : jolancleyet@serenityfitness.fr.' },
    ],
  },
];
