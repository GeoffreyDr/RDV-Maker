/**
 * Accompagnement sur mesure de Geoffrey : cas clients et avis.
 * Marque blanche : ne jamais nommer la plateforme sous-jacente.
 * Les citations sont tirées d'avis publics (Malt, gomaxlevel.fr) ; les passages coupés sont signalés par […].
 */
export type Case = {
  client: string;
  /** Vidéo Wistia : version courte horizontale, et interview complète */
  video?: { short: string; long?: string };
  sector: string;
  title: string;
  context: string;
  done: string[];
  result: string;
  image?: string;
  imageAlt?: string;
  quote?: { text: string; author: string; source: string };
};

export const cases: Case[] = [
  {
    client: 'Perfect Clean 74',
    video: { short: 'zgvw6oz4h3', long: 'm5ewq7qjzw' },
    sector: 'Detailing automobile, près d’Annemasse',
    title: 'Du premier clic au rendez-vous, sans intervention manuelle',
    context: 'Un atelier plébiscité par ses clients, mais dont les demandes passaient par le téléphone sans être tracées, et dont les relances ne partaient plus.',
    done: [
      'Devis automatique en ligne, calculé selon le véhicule et les options, envoyé par email et WhatsApp',
      'Réservation en ligne sur 5 calendriers, un par formule, avec rappels WhatsApp',
      'Relances des devis et des prospects, arrêtées dès qu’un rendez-vous est pris',
      'Séquence de 20 jours pour les prospects issus de la publicité',
      'Demande d’avis Google après chaque prestation, et site entièrement refait',
    ],
    result: 'Chaque appel est tracé, le devis part tout seul, et l’équipe ne rappelle que ceux qui en ont besoin.',
    image: '/img/pc-pc-devis.webp',
    imageAlt: 'Questionnaire de devis en ligne de Perfect Clean 74',
    quote: { text: 'Nous le recommandons à 1000 % ! Geoffrey nous a refait entièrement notre site internet, avec un devis en ligne et de nombreuses automatisations […]. C’est un vrai expert du CRM et de l’automatisation : vif, à l’écoute, très professionnel et efficace. Il prend le temps de tout expliquer de A à Z.', author: 'Lionel, dirigeant de Perfect Clean 74', source: 'Avis vérifié sur Malt' },
  },
  {
    client: 'Artémisa · La Nutriversité',
    video: { short: 'dwv6dcxq15', long: 'd9o5q0cblb' },
    sector: 'Formation en ligne, santé naturelle',
    title: 'Une plateforme de formation lancée en avance',
    context: 'Isabelle voulait lancer sa formation en nutrition et vendre en ligne pour la première fois.',
    done: [
      'Dimensionnement de l’offre et des priorités, avant toute technique',
      'Site présentant ses trois activités et tunnel de vente vidéo',
      'Espace de formation en 6 modules, avec sa communauté',
      'Automatisations de la vidéo à l’appel découverte, jusqu’à l’accès à la formation',
    ],
    result: 'Tout a été livré dans les temps, et même largement en avance. Agenda, contacts, emails, réseaux sociaux et formation : un seul outil, qu’elle fait vivre elle-même.',
    image: '/img/artemisa-nutriversite-page.webp',
    imageAlt: 'Page de La Nutriversité, la formation d’Artémisa',
    quote: { text: 'J’ai eu recours à Geoffrey afin de mettre en place ma plateforme de formation en ligne, ainsi qu’une première action de promotion pour son lancement. Tout a été effectué dans les temps (et même largement en avance) et Geoffrey a eu la bienveillance de mettre en place les automatisations nécessaires qui n’avaient pourtant pas été prévues dans le devis, et ce, sans me demander de contrepartie.', author: 'Isabelle Deloze, Artémisa', source: 'Avis Malt' },
  },
  {
    client: 'SMART Football Academy',
    video: { short: 'deosojl47v', long: '3mmmi9rnv8' },
    sector: 'Académie en ligne pour jeunes footballeurs',
    title: 'Une académie en ligne qui tourne toute seule',
    context: 'Nicolas, ancien footballeur professionnel devenu coach mental, lance une académie fondée sur des masterclass régulières, avec une communauté en ligne.',
    done: [
      'Reprise et fiabilisation du compte existant',
      'Masterclass automatisées : invitations, relances, prise de rendez-vous, suivi',
      'Accès à la communauté ouvert au paiement et refermé à l’arrêt, automatiquement',
      'Pages de vente de l’académie et des programmes retravaillées',
    ],
    result: 'Plus aucun accès à gérer à la main, et chaque étape franchie en un jour ou un jour et demi.',
    image: '/img/sfa-landing-video.webp',
    imageAlt: 'Page de vente vidéo de la SMART Football Academy',
    quote: { text: 'Collaboration au top avec Geoffrey pour toute la gestion de mon infrastructure […]. Vrai pro : il maîtrise son sujet de A à Z, il est rapide et il livre du travail propre et parfaitement intégré. On lui explique le besoin, il comprend vite et il exécute.', author: 'Nicolas Bayod, SMART Football Academy', source: 'Avis Malt' },
  },
  {
    client: 'GEM Renov',
    video: { short: 'r22j2uvr7x', long: '79t2kwrgne' },
    sector: 'Rénovation, mise en relation avec des artisans',
    title: 'Tous les parcours cartographiés, puis automatisés',
    context: 'Les prospects arrivaient dans un tableur, et ceux qui ne répondaient pas étaient oubliés : 250 prospects s’entassaient dans une seule colonne.',
    done: [
      'Cartographie de tous les parcours : prospect, commercial, artisans partenaires',
      'Validation avec le dirigeant et un artisan, puis chiffrage du strict nécessaire',
      'Relances WhatsApp, SMS et email, tâches d’appel, pipeline à jour',
      'Documentation et tutoriels pour former l’équipe',
    ],
    result: 'Aucun prospect laissé hors parcours, et un nouveau collaborateur peut reprendre sans repartir de zéro.',
    image: '/img/gem-gem-workflow.webp',
    imageAlt: 'Exemple d’automatisation construite pour GEM Renov',
    quote: { text: 'Entre ce que j’avais pensé et ce que tu as fait, tu es allé très très loin, vraiment en profondeur.', author: 'Kévin Tonon, GEM Renov', source: 'Témoignage vidéo' },
  },
];

export const extraQuote = {
  text: 'Merci à Geoffrey pour son travail et son accompagnement pour la prise en charge de l’outil […] adapté à mes besoins. En effet, la plateforme peut être déroutante quand on ne s’y connaît pas et avoir quelqu’un permettant de la configurer de manière à répondre à nos besoins est plus que bienvenu !',
  author: 'Sébastien Trippelsdorf, Fineo Group',
  source: 'Avis Malt',
};

export const beforeAfter = [
  { t: 'Plus aucun prospect oublié', before: 'Des demandes éparpillées entre ta boîte mail, ton téléphone et des notes volantes.', after: 'Chaque contact a sa fiche, son étape et sa prochaine action. Tu sais où en est chacun en un coup d’œil.' },
  { t: 'Ton agenda se remplit', before: 'Des allers-retours pour caler un créneau, et des clients qui oublient de venir.', after: 'Tes clients réservent seuls, reçoivent leurs rappels, et les rendez-vous manqués chutent.' },
  { t: 'Tu récupères des heures', before: 'Tes soirées passent en devis, contrats, relances et demandes d’avis.', after: 'Tout ce qui se répète part tout seul. Toi, tu gardes la relation et le travail qui compte.' },
  { t: 'Un prospect géré en quelques clics', before: 'Cinq onglets ouverts pour traiter une seule demande, et des oublis à chaque étape.', after: 'Un prospect se gère de A à Z depuis une seule fiche, ou directement depuis un email.' },
  { t: 'Tes outils se parlent', before: 'Les mêmes informations ressaisies dans trois logiciels, avec des erreurs à la clé.', after: 'RDV Maker devient le centre de ton activité, et chaque donnée n’est saisie qu’une seule fois.' },
  { t: 'Des décisions sur des chiffres', before: 'Tu sens que « ça marche plutôt bien », sans savoir d’où viennent tes clients.', after: 'Tu vois ce qui convertit, ce qui coince et ce que te rapporte chaque canal.' },
];

export const agents = [
  { t: 'Un agent qui répond à tes prospects', d: 'Sur ton site, WhatsApp ou Messenger : réponses aux questions, qualification de la demande et proposition d’un créneau.' },
  { t: 'Un agent vocal qui décroche pour toi', d: 'Quand tu ne peux pas répondre : prise d’appel, récupération des informations utiles, rappel ou rendez-vous planifié.' },
  { t: 'Un agent qui relance tes devis', d: 'Un message adapté à chaque prospect, envoyé au bon moment, sans que tu aies à y penser.' },
  { t: 'Un agent qui oriente les demandes', d: 'Chaque demande entrante est analysée, puis envoyée à la bonne personne ou dans le bon pipeline.' },
  { t: 'Un agent qui tient tes fiches à jour', d: 'Compte rendu d’appel, notes, prochaines étapes : la fiche contact se remplit toute seule.' },
];
