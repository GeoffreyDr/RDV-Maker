import { cdn } from './media';

/** Équipe affichée sur le site (source : rdvmaker.io). Rôles à compléter si souhaité. */

export type Testimonial = {
  name: string;
  title: string;
  photo?: string;
  initial?: string;
  text: string[];
  tags: string[];
};

/**
 * Avis clients publiés sur Google (source : rdvmaker.io), textes d'origine.
 * `tags` sert aux filtres de la page /temoignages/ et à l'affichage sur les pages fonctionnalités.
 */
export const testimonials: Testimonial[] = [
  {
    name: 'Fanny Dumasdelage',
    title: 'Je ne changerai pour rien au monde',
    photo: cdn('f458e9dc-9461-4137-a74b-ad83deadf8e0.svg', 240),
    tags: ['crm', 'emails-sms-automatises', 'equipe', 'formation'],
    text: [
      "RDV Maker est bien plus qu'un simple outil de prise de rendez-vous selon moi, c'est un CRM tout en un hyper complet mais c'est aussi et surtout des humains, une joyeuse équipe qui répond toujours présent et ça c'est important !",
      "Contrairement à d'autres outils, RDV Maker propose une bibliothèque de vidéos pour la prise en main, du coup on n'est pas laissé seul face à soi-même et on peut mettre en place des actions concrètes très rapidement. L'outil propose également des templates mails et pages de vente qui permettent encore une fois une mise en action rapide.",
      "En cas de pépin ou d'incompréhension, il y a Justine qui est d'une aide très précieuse et Geoffrey le gérant qui est vraiment disponible et généreux de conseils. L'interface est simple et fluide, pas de surcharge cognitive et une prise en main qui se fait en douceur.",
      "Cet outil m'accompagne depuis maintenant 8 mois, il héberge ma formation, mes campagnes mails, ma prise de rdv avec la gestion contact et la gestion de ma communauté. Bref, je ne changerai pour rien au monde ! Alors je recommande vivement !",
    ],
  },
  {
    name: 'Anne Corman',
    title: 'Un système entier pour lancer son offre rapidement',
    photo: cdn('66cf478975b5ca9826cd57dd.png', 240),
    tags: ['site-et-tunnels', 'prise-de-rendez-vous', 'equipe'],
    text: [
      "Ce que j'ai apprécié sur RDV Maker c'est tout d'abord l'énergie positive du fondateur et sa disponibilité.",
      "Concernant la plateforme, j'apprécie hautement l'outil « tout-en-un » : rédaction et planification de mails, création de page de vente, création de site internet, prise de rendez-vous pour ce que je connais. En fait, il s'agit d'un système entier très utile pour moi (site, automatisations, mails), prêt à l'emploi pour lancer son offre rapidement.",
      "J'apprécie encore la démarche pédagogique avec un accès à des vidéos sur l'utilisation de la plateforme. Pour l'avoir testé, j'aime sa simplicité d'utilisation et la possibilité de tout mettre en place en peu de temps pour son lancement.",
      "J'ai eu l'occasion de tester le service support : réactif et efficace. Je recommande.",
    ],
  },
  {
    name: 'Valéria Ilieva',
    title: "Bien plus qu'un système de réservations",
    photo: cdn('66cf478938e1aa042ce4c8b6.png', 240),
    tags: ['crm', 'paiements-devis-contrats', 'prise-de-rendez-vous', 'equipe'],
    text: [
      "RDV Maker est un outil très complet ! C'est bien plus qu'un simple système de réservation de consultations en ligne, il s'agit d'un outil très utile pour la gestion de toute la relation client, ce qui est très précieux pour développer son activité.",
      "RDV Maker comporte ainsi des modèles de courriers très esthétiques et professionnels répondant à plusieurs cas de figure, tout comme un système de facturation ou encore un système de gestion des contacts. Aussi, RDV Maker allie très bien l'automatisation avec le côté humain de la relation au client.",
      "Non seulement on garde la main sur l'outil afin de personnaliser les courriers et autres documents, mais derrière l'outil il y a un support technique très réactif et une équipe bienveillante et très à l'écoute de la moindre problématique rencontrée.",
      "Je recommande l'outil que l'on ait déjà des clients ou que l'on soit en cours de lancement d'activité !",
    ],
  },
  {
    name: 'Estelle Buissart',
    title: "L'impulsion entrepreneuriale pour passer à l'action",
    photo: cdn('66cf478900a3eb802a860f05.png', 240),
    tags: ['equipe', 'site-et-tunnels'],
    text: [
      "Ma vision : RDV Maker est un écosystème écologique en énergie et en temps pour tous les entrepreneurs ayant des compétences ou non au niveau informatique.",
      "Merci RDV Maker pour votre accompagnement et votre soutien, une équipe à l'écoute et réactive. Merci pour l'impulsion entrepreneuriale pour passer à l'action (« sauter l'obstacle ») pour gagner en visibilité, pour mettre en avant une offre répondant à un intérêt, à un désir pour mes clients en post burn-out, pour offrir le meilleur de mes capacités et de mes compétences.",
      'Essayez ! Osez ! Je le recommande +++++',
    ],
  },
  {
    name: 'Léa Olivier',
    title: 'RDV Maker a pensé à tout. Tout est ultra simplifié',
    initial: 'L',
    tags: ['crm', 'emails-sms-automatises', 'equipe'],
    text: [
      "Sales depuis 4 ans, et maintenant à mon compte, j'ai toujours voulu d'un CRM me permettant de tout centraliser (soit réduire mes coûts, mais surtout gagner du temps). RDV Maker a pensé à tout, jusqu'aux automatisations marketing.",
      "Et pour tous ceux qui pensent ne pas maîtriser l'outil, ni même ses fonctionnalités, tout est ultra simplifié pour que chaque indépendant, entrepreneur, solopreneur puisse s'y retrouver, débutant ou expérimenté.",
      "Mention spéciale pour la qualité de service ultra poussée et les valeurs humaines qu'incarne l'équipe. Ça fait la différence.",
    ],
  },
  {
    name: 'Marina Boudey',
    title: 'Je le conseille et le recommande fortement',
    photo: cdn('66cf4789bc7471c6a4403a5b.png', 240),
    tags: ['application-mobile', 'equipe', 'formation'],
    text: [
      'Un outil vraiment très complet, intuitif avec une prise en main facilitée grâce aux outils délivrés de façon progressive par mail. Cela permet une intégration cohérente même lorsqu’on n’a pas l’habitude de ce type d’outil, ce qui est mon cas.',
      "L'application associée est un vrai plus quand on utilise beaucoup le téléphone comme moi. L'équipe est ultra réactive en cas de question.",
      'Et au vu du rapport qualité/prix je le conseille et le recommande fortement.',
    ],
  },
  {
    name: 'Béa Cro',
    title: 'Maîtrise technique et qualité humaine',
    initial: 'B',
    tags: ['equipe', 'site-et-tunnels'],
    text: [
      "J’ai été impressionnée par la rapidité avec laquelle Geoffrey a saisi mes enjeux et, avec très peu d’informations, a su élaborer une solution adaptée.",
      "La communication est très réactive. Geoffrey a pris du temps pour m'expliquer le fonctionnement de l'outil et pour le paramétrer au plus près de mes besoins.",
      "La page de présentation du programme est à la fois esthétique, claire et efficace. Je n’ai eu qu’à effectuer quelques ajustements, grâce au support IA intégré.",
      "Je recommande RDV Maker, autant pour la maîtrise technique et le professionnalisme que pour la qualité humaine et relationnelle de l’accompagnement.",
    ],
  },
  {
    name: 'Isabelle',
    title: 'Une véritable expérience humaine',
    initial: 'I',
    tags: ['equipe'],
    text: [
      "Ce n’est pas juste un logiciel, c’est une véritable expérience humaine.",
      "RDV Maker me permet de personnaliser mon approche, de la simplifier, et presque d’en aimer toute la logistique.",
      "Merci à lui, et merci à toute l’équipe pour cette écoute et cette proximité avec ses clients.",
    ],
  },
  {
    name: 'Flora Jimenez',
    title: 'Une plateforme ultra complète',
    initial: 'F',
    tags: ['site-et-tunnels', 'prise-de-rendez-vous', 'formation'],
    text: [
      "Plateforme ultra complète pour dématérialiser toutes ses activités, que ce soit les rendez-vous, le site internet, la formation…",
      "Je recommande +++",
    ],
  },
  {
    name: 'Alexandra Mencias',
    title: 'Un super outil, un suivi parfait',
    initial: 'A',
    tags: ['equipe'],
    text: ["RDV Maker est un super outil et le suivi est parfait."],
  },
];

export const testimonialTags: Record<string, string> = {
  equipe: 'Support et équipe',
  crm: 'CRM',
  'prise-de-rendez-vous': 'Prise de rendez-vous',
  'emails-sms-automatises': 'Emails et SMS',
  'site-et-tunnels': 'Site et pages de vente',
  'paiements-devis-contrats': 'Paiements et contrats',
  'application-mobile': 'Application mobile',
  formation: 'Prise en main',
};

/** Témoignages vidéo d'utilisatrices de RDV Maker (Wistia) */
export const videoTestimonials = [
  { wistia: 'ooepxt0rvm', name: 'Estelle', role: 'Coach mindset', quote: 'C’est vraiment l’outil qui me permet de franchir le pas.' },
  { wistia: 'vvh2dcpljd', name: 'Sonia', role: 'Formatrice', quote: 'Tout devient fluide, c’est comme si la chaîne était complète.' },
  { wistia: '37mqalmqt9', name: 'Valeria', role: 'Coach de vie', quote: 'J’ai eu mes premiers clients grâce à RDV Maker.' },
];
export const shortQuotes = [
  { name: 'Ludovic', role: 'Fondateur d’Aidenso', quote: 'J’ai obtenu mon tout premier client !' },
];
