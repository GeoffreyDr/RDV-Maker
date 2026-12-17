export type Persona = {
  slug: string;
  name: string;
  plural: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  pains: { title: string; text: string }[];
  answers: { feature: string; text: string }[];
  ready: string[];
  faq: { q: string; a: string }[];
};

export const personas: Persona[] = [
  {
    slug: 'coachs',
    name: 'Coach',
    plural: 'Coachs',
    metaTitle: 'Logiciel de prise de rendez-vous et CRM pour coachs',
    metaDescription:
      "Appels découverte, séances, programmes : RDV Maker remplit ton agenda de coach et automatise ton suivi client. Essai gratuit 15 jours.",
    h1: 'Le logiciel de rendez-vous pensé pour les coachs.',
    intro:
      'Ton métier, c’est d’accompagner. Pas de courir après les créneaux, les paiements et les relances. RDV Maker s’occupe de la mécanique pour que tes journées soient remplies de séances, pas d’administratif.',
    pains: [
      { title: 'Des appels découverte qui ne se transforment pas', text: 'Le prospect réserve, puis oublie ou arrive sans savoir pourquoi il est là.' },
      { title: 'Des séances non honorées', text: 'Un lapin, c’est une heure perdue et un créneau que quelqu’un d’autre aurait pris.' },
      { title: 'Le suivi entre deux séances', text: 'Exercices, comptes rendus, relances : tout passe par des messages éparpillés.' },
    ],
    answers: [
      { feature: 'prise-de-rendez-vous', text: 'Un calendrier « appel découverte » avec questionnaire préalable, et un calendrier « séance » réservé à tes clients.' },
      { feature: 'emails-sms-automatises', text: 'Des messages qui préparent l’appel découverte et rappellent chaque séance par SMS.' },
      { feature: 'paiements-devis-contrats', text: 'Le paiement de la séance ou du programme au moment de la réservation.' },
      { feature: 'crm', text: 'Une fiche par client avec tes notes de séance et l’historique de vos échanges.' },
    ],
    ready: ['Page de présentation de ton accompagnement', 'Calendrier d’appel découverte', 'Séquence de préparation à l’appel', 'Rappels de séance par email et SMS', 'Demande d’avis après l’accompagnement'],
    faq: [
      { q: 'Puis-je vendre un programme en plusieurs séances ?', a: 'Oui : tu encaisses le programme en une ou plusieurs fois, puis ton client réserve ses séances dans un calendrier dédié.' },
      { q: 'Puis-je faire mes séances en visio ?', a: 'Oui, un lien Zoom ou Google Meet est ajouté automatiquement à chaque réservation.' },
    ],
  },
  {
    slug: 'consultants',
    name: 'Consultant',
    plural: 'Consultants',
    metaTitle: 'CRM et prise de rendez-vous pour consultants indépendants',
    metaDescription:
      "Qualifie tes prospects, suis tes propositions commerciales et fais signer tes contrats sans changer d'outil. RDV Maker, le CRM tout-en-un des consultants. Essai gratuit.",
    h1: 'Moins d’administratif, plus de missions signées.',
    intro:
      'Entre la prospection, les rendez-vous, les propositions et les contrats, un consultant indépendant porte toute la chaîne commerciale seul. RDV Maker la réunit dans un outil, du premier contact à la facture payée.',
    pains: [
      { title: 'Des prospects qui refroidissent', text: 'Une proposition envoyée, puis le silence. Et pas le temps de relancer tout le monde.' },
      { title: 'Des outils qui ne se parlent pas', text: 'Un agenda, un tableur de suivi, un outil de signature, une boîte mail : rien n’est relié.' },
      { title: 'Des rendez-vous peu qualifiés', text: 'Des appels avec des personnes qui n’avaient ni le besoin, ni le budget.' },
    ],
    answers: [
      { feature: 'crm', text: 'Un pipeline qui montre où en est chaque opportunité, avec des tâches de relance.' },
      { feature: 'prise-de-rendez-vous', text: 'Un formulaire de qualification avant chaque rendez-vous.' },
      { feature: 'paiements-devis-contrats', text: 'Devis acceptés en ligne et contrats signés électroniquement.' },
      { feature: 'emails-sms-automatises', text: 'Des relances automatiques quand une proposition reste sans réponse.' },
    ],
    ready: ['Page de prise de rendez-vous qualifiée', 'Pipeline de vente prêt à l’emploi', 'Relances de proposition automatiques', 'Modèles de devis et de contrats'],
    faq: [
      { q: 'Puis-je suivre plusieurs offres dans des pipelines différents ?', a: 'Oui, tu peux créer autant de pipelines que nécessaire, avec tes propres étapes.' },
      { q: 'Mon associé peut-il accéder au compte ?', a: 'Oui, les utilisateurs sont illimités.' },
    ],
  },
  {
    slug: 'formateurs',
    name: 'Formateur',
    plural: 'Formateurs',
    metaTitle: 'Outil tout-en-un pour formateurs : inscriptions, rappels, formation en ligne',
    metaDescription:
      "Inscriptions aux sessions, rappels automatiques, paiement en ligne et hébergement de ta formation : RDV Maker réunit tout pour les formateurs. Essai gratuit.",
    h1: 'Remplis tes sessions et héberge ta formation au même endroit.',
    intro:
      'Que tu animes des ateliers en présentiel ou des formations en ligne, tu as besoin d’inscrits, de rappels, de paiements et d’un espace pour tes contenus. RDV Maker réunit tout, sans empiler les abonnements.',
    pains: [
      { title: 'Des inscriptions à la main', text: 'Tableurs, virements à vérifier, emails de confirmation un par un.' },
      { title: 'Des absents le jour J', text: 'Les inscrits oublient la date, le lien ou l’adresse.' },
      { title: 'Un outil de plus pour la formation en ligne', text: 'Encore un abonnement, encore une base de contacts séparée.' },
    ],
    answers: [
      { feature: 'prise-de-rendez-vous', text: 'Des sessions de groupe avec un nombre de places limité.' },
      { feature: 'emails-sms-automatises', text: 'Confirmation, programme, rappel la veille, remerciement : automatiquement.' },
      { feature: 'site-et-tunnels', text: 'Une page de vente pour ta formation et un espace membre pour tes contenus.' },
      { feature: 'paiements-devis-contrats', text: 'Le paiement à l’inscription, et la convention à signer en ligne.' },
    ],
    ready: ['Page d’inscription à une session', 'Séquence avant et après la session', 'Espace de formation en ligne', 'Demande d’avis à la fin de la formation'],
    faq: [
      { q: 'Puis-je héberger mes vidéos de formation ?', a: 'Oui, RDV Maker permet de créer un espace de formation en ligne avec modules et leçons.' },
      { q: 'Puis-je limiter le nombre de participants ?', a: 'Oui, chaque session peut avoir un nombre de places maximum.' },
    ],
  },
  {
    slug: 'prestataires-de-services',
    name: 'Prestataire de services',
    plural: 'Prestataires de services',
    metaTitle: 'Logiciel de gestion clients pour prestataires de services',
    metaDescription:
      "Demandes de devis, rendez-vous, contrats et avis clients : RDV Maker organise toute ton activité de prestataire de services. Essai gratuit 15 jours.",
    h1: 'De la demande de devis à l’avis 5 étoiles, sans rien oublier.',
    intro:
      'Tu travailles chez tes clients ou dans ton local, et chaque demande compte. RDV Maker capte les demandes, planifie les rendez-vous, envoie devis et contrats, puis récolte les avis qui t’apporteront les suivants.',
    pains: [
      { title: 'Des demandes perdues', text: 'Un appel manqué, un message lu trop tard : le client est parti ailleurs.' },
      { title: 'La paperasse du soir', text: 'Devis, contrats, relances de paiement après la journée de travail.' },
      { title: 'Trop peu d’avis en ligne', text: 'Tes clients sont contents, mais ta fiche Google ne le montre pas.' },
    ],
    answers: [
      { feature: 'crm', text: 'Toutes les demandes arrivent dans une seule boîte de réception, quel que soit le canal.' },
      { feature: 'paiements-devis-contrats', text: 'Devis acceptés en ligne et contrats signés en quelques clics.' },
      { feature: 'avis-clients', text: 'Une demande d’avis envoyée automatiquement après chaque prestation.' },
      { feature: 'application-mobile', text: 'L’application mobile pour répondre entre deux interventions.' },
    ],
    ready: ['Formulaire de demande de devis', 'Calendrier d’intervention', 'Modèles de devis et de contrats', 'Demande d’avis Google automatique'],
    faq: [
      { q: 'Puis-je répondre aux clients depuis mon téléphone ?', a: 'Oui, avec l’application mobile incluse.' },
      { q: 'Mes salariés peuvent-ils avoir leur propre agenda ?', a: 'Oui, chaque utilisateur peut avoir son calendrier, et les utilisateurs sont illimités.' },
    ],
  },
];
