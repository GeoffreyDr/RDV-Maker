/**
 * Comparatifs. Les informations sur les concurrents proviennent de leurs pages publiques
 * et de comparatifs publiés (voir `sources`) : mettre à jour `checkedOn` à chaque vérification.
 * Règle (publicité comparative) : ne rien affirmer sur un concurrent qui ne soit pas vérifiable.
 * Les prix des concurrents sont hors taxes sauf mention contraire ; RDV Maker : 97 € TTC, soit 80,83 € HT.
 */
export type Row = { label: string; rdv: string; other: string };
export type Step = { step: string; rdv: string; other: string; otherOk?: boolean | 'partial' };
export type Category = 'agenda' | 'emailing' | 'crm' | 'formation' | 'gestion';

export type Comparison = {
  /** Comparatif avec la plateforme sous-jacente : discret, rangé dans « CRM » */
  platform?: boolean;
  slug: string;
  competitor: string;
  category: Category;
  checkedOn: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  priceQuestion: { title: string; paragraphs: string[] };
  journey: Step[];
  rows: Row[];
  math?: { title: string; lines: { label: string; value: string }[]; note: string };
  limitsTitle?: string;
  limits?: { title: string; text: string }[];
  /** Illustration affichée sous l'explication du prix */
  figure?: { src: string; alt: string; caption: string };
  /** Outils de gestion qu'on garde à côté (facturation électronique) */
  complement?: { keep: string; move: string; note: string };
  otherBetter: string[];
  rdvBetter: string[];
  verdict: { chooseOther: string; chooseRdv: string };
  faq?: { q: string; a: string }[];
  sources: { label: string; url: string }[];
};

export const categories: Record<Category, string> = {
  agenda: 'Prise de rendez-vous',
  emailing: 'Emailing et automatisation',
  crm: 'CRM et suivi commercial',
  formation: 'Formations et tunnels de vente',
  gestion: 'Gestion et facturation',
};

const RDV_PRICE = '97 € TTC par mois (80,83 € HT), contacts et utilisateurs illimités';

export const comparisons: Comparison[] = [
  {
    slug: 'rdv-maker-vs-calendly',
    competitor: 'Calendly',
    category: 'agenda',
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker ou Calendly : pourquoi 97 € au lieu de 10 € ?',
    metaDescription:
      "Calendly gère la réservation d'un créneau. RDV Maker gère tout ce qui se passe avant et après : relances, rappels, CRM, devis, paiement, avis. Comparatif honnête et calculateur.",
    h1: 'Calendly à 10 $, RDV Maker à 97 € : pourquoi un tel écart ?',
    lead: 'Parce que ce ne sont pas les mêmes outils. Calendly fait très bien une chose : laisser quelqu’un choisir un créneau dans ton agenda. RDV Maker s’occupe de tout ce qui se passe avant et après ce créneau, là où se gagnent et se perdent la plupart des clients.',
    priceQuestion: {
      title: 'Le créneau n’est qu’une étape sur huit',
      paragraphs: [
        'Un rendez-vous rapporte quelque chose seulement si le prospect a trouvé ton offre, réservé, est venu, a reçu un devis, l’a accepté, a payé, puis t’a recommandé.',
        'Calendly couvre la réservation. Pour le reste, il te faut d’autres outils : un site, un CRM, un logiciel d’emailing, une messagerie, un outil de facturation, un outil d’avis. Puis il faut les relier entre eux, et les maintenir.',
        'RDV Maker réunit tout ça dans un seul compte, déjà branché, avec les messages déjà rédigés. La vraie comparaison n’est donc pas 10 $ contre 97 €, mais un abonnement contre une pile d’outils, et surtout contre les rendez-vous que tu perds aujourd’hui.',
      ],
    },
    journey: [
      { step: 'Le prospect découvre ton offre', rdv: 'Landing page incluse, déjà prête', other: 'Il te faut un site à part', otherOk: false },
      { step: 'Il réserve un créneau', rdv: 'Oui, synchronisé avec ton agenda', other: 'Oui, c’est sa spécialité', otherOk: true },
      { step: 'Il reçoit confirmation et rappels', rdv: 'Emails et SMS déjà rédigés', other: 'Pas de rappels sur l’offre gratuite ; email et SMS sur les offres payantes', otherOk: 'partial' },
      { step: 'Il hésite et ne réserve pas', rdv: 'Relances automatiques par email et SMS', other: 'Il n’est pas dans l’outil : impossible de le relancer', otherOk: false },
      { step: 'Tu suis ton prospect', rdv: 'CRM, pipeline et messagerie unifiée inclus', other: 'Il te faut un CRM externe', otherOk: false },
      { step: 'Il paie sa prestation', rdv: 'Paiement à la réservation', other: 'Paiement à la réservation possible', otherOk: true },
      { step: 'Tu envoies devis et contrat', rdv: 'Devis acceptés en ligne, contrats signés électroniquement', other: 'Il te faut d’autres outils', otherOk: false },
      { step: 'Il laisse un avis, tu le fidélises', rdv: 'Demande d’avis Google et newsletters automatiques', other: 'Il te faut d’autres outils', otherOk: false },
    ],
    rows: [
      { label: 'Prise de rendez-vous en ligne', rdv: 'Oui', other: 'Oui' },
      { label: 'Synchronisation Google Agenda et Outlook', rdv: 'Oui', other: 'Oui' },
      { label: 'Confirmations et rappels', rdv: 'Email et SMS, messages déjà rédigés', other: 'Email et SMS sur les offres payantes' },
      { label: 'CRM, pipeline et messagerie unifiée', rdv: 'Inclus', other: 'Non, via un CRM externe' },
      { label: 'Emails marketing et newsletters', rdv: 'Inclus', other: 'Non' },
      { label: 'Site, landing pages et blog', rdv: 'Inclus', other: 'Non' },
      { label: 'Devis et contrats signés en ligne', rdv: 'Inclus', other: 'Non' },
      { label: 'Demandes d’avis automatiques', rdv: 'Incluses', other: 'Non' },
      { label: 'Facturation', rdv: 'En euros, par une entreprise française', other: 'En dollars, par une entreprise américaine' },
      { label: 'Tarif', rdv: RDV_PRICE, other: 'Gratuit, puis 10 à 16 $ par utilisateur et par mois (12 à 20 $ sans engagement annuel)' },
    ],
    math: {
      title: 'Et dès que vous êtes plusieurs',
      lines: [
        { label: 'Calendly Teams, 3 utilisateurs, engagement annuel', value: '3 × 16 $ = 48 $ / mois' },
        { label: 'Calendly Teams, 3 utilisateurs, sans engagement', value: '3 × 20 $ = 60 $ / mois' },
        { label: 'RDV Maker, utilisateurs illimités, tout inclus', value: '97 € TTC / mois' },
      ],
      note: 'Pour Calendly, ce prix ne couvre que la prise de rendez-vous.',
    },
    otherBetter: [
      'Une offre gratuite pour une prise de rendez-vous basique.',
      'Moins cher si tu as uniquement besoin d’un lien de réservation.',
      'Un très large catalogue d’intégrations.',
    ],
    rdvBetter: [
      'Un seul outil pour tout le parcours client, au lieu de plusieurs abonnements reliés entre eux.',
      'Un tunnel prêt à l’emploi : pages, 35 emails et messages, 11 automatisations.',
      'Un prix fixe, quel que soit le nombre d’utilisateurs.',
      'Une interface en vrai français et un support qui te répond en français.',
    ],
    verdict: {
      chooseOther: 'Choisis Calendly si tu veux seulement un lien de réservation et que tu as déjà un CRM, un outil d’emailing et un logiciel de facturation qui te conviennent.',
      chooseRdv: 'Choisis RDV Maker si tu veux remplacer plusieurs outils par un seul, et que tes rendez-vous soient suivis, rappelés, payés et transformés en avis sans effort.',
    },
    sources: [{ label: 'Page tarifs Calendly', url: 'https://calendly.com/pricing' }],
  },

  {
    slug: 'rdv-maker-vs-brevo',
    competitor: 'Brevo',
    category: 'emailing',
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker ou Brevo : de l’email au rendez-vous client',
    metaDescription:
      "Brevo envoie très bien des campagnes. RDV Maker transforme tes contacts en rendez-vous : agenda, rappels SMS, CRM, devis, avis. Comparatif chiffré et honnête.",
    h1: 'Brevo envoie tes emails. RDV Maker remplit ton agenda.',
    lead: 'Brevo est une belle réussite française de l’emailing. Mais une campagne réussie, c’est un clic ; un client, c’est un rendez-vous honoré puis une facture payée. Tout ce qui se passe entre les deux, Brevo le vend en modules et en offres supérieures. RDV Maker l’inclut dès le premier jour.',
    priceQuestion: {
      title: 'Un email ne prend pas rendez-vous à ta place',
      paragraphs: [
        'Avec Brevo, ton prospect clique, puis il atterrit… ailleurs : sur un outil de réservation, sur ton téléphone, ou nulle part. Chaque passage d’un outil à l’autre fait perdre des prospects, et toi tu perds la trace de ce qu’ils deviennent.',
        'RDV Maker garde tout au même endroit : la page, le calendrier, les rappels, la fiche du contact, le devis et la demande d’avis. Tu vois qui a réservé, qui est venu, qui a payé, et qui relancer.',
      ],
    },
    journey: [
      { step: 'Le prospect remplit ton formulaire', rdv: 'Il entre dans ton pipeline avec sa source et reçoit ton lien de réservation', other: 'Il entre dans ta liste et reçoit un email de bienvenue', otherOk: true },
      { step: 'Il réserve un rendez-vous', rdv: 'Calendrier intégré, fiche et pipeline mis à jour', other: 'Module de rendez-vous à relier à tes scénarios', otherOk: 'partial' },
      { step: 'La veille du rendez-vous', rdv: 'Rappel par email et SMS, automatique', other: 'Rappel par email ou SMS, à construire dans tes scénarios', otherOk: 'partial' },
      { step: 'Il ne vient pas', rdv: 'Message de reprogrammation et tâche de rappel', other: 'À gérer à la main', otherOk: false },
      { step: 'Tu envoies ton devis', rdv: 'Devis et paiement en ligne depuis sa fiche', other: 'Dans un autre outil', otherOk: false },
      { step: 'Il devient client', rdv: 'Demande d’avis Google, accès à ta formation, fidélisation', other: 'Fin du parcours dans Brevo', otherOk: false },
    ],
    rows: [
      { label: 'Pensé pour', rdv: 'Obtenir des rendez-vous et les transformer en clients', other: 'Les campagnes email et SMS' },
      { label: 'Tarif', rdv: RDV_PRICE, other: 'Gratuit (300 emails par jour), Starter dès 7 € HT, Standard dès 15 € HT, Professional dès 499 € HT par mois' },
      { label: 'Automatisations', rdv: 'Sans plafond de contacts', other: '2 000 contacts maximum dans les scénarios sur Gratuit et Starter' },
      { label: 'SMS', rdv: 'Intégrés, payés à l’usage', other: 'Crédits SMS achetés à part' },
      { label: 'WhatsApp', rdv: 'Non', other: 'Offre Professional' },
      { label: 'Agenda et rappels', rdv: 'Calendriers, rappels, reprogrammation', other: 'Module de rendez-vous' },
      { label: 'Pipeline de vente', rdv: 'Inclus', other: 'CRM de vente complet dans les offres dédiées (Sales CRM Pro dès 399 € par mois)' },
      { label: 'Pages, tunnels, formations', rdv: 'Inclus, sans limite', other: '1 page de destination sur Standard, pas de tunnels complets ni de formations' },
      { label: 'Utilisateurs', rdv: 'Illimités', other: '1 sur Starter, 3 sur Standard, 10 sur Professional' },
      { label: 'Devis, contrats, avis Google', rdv: 'Inclus', other: 'Non' },
    ],
    limitsTitle: 'Ce que Brevo fait payer en grandissant',
    limits: [
      { title: 'L’automatisation plafonnée', text: 'Sur Gratuit et Starter, seuls 2 000 contacts peuvent entrer dans tes scénarios. Au-delà, il faut passer à Standard.' },
      { title: 'Une seule page sur Standard', text: 'Les pages de destination supplémentaires s’achètent par lots. Pas de tunnel de vente complet, pas d’espace de formation.' },
      { title: 'Des utilisateurs comptés', text: 'Un seul utilisateur sur Starter, trois sur Standard. Chez RDV Maker, toute ton équipe a son accès.' },
      { title: 'Le suivi commercial à part', text: 'Le CRM de vente complet est une offre distincte, Sales CRM Pro, à partir de 399 € par mois.' },
    ],
    otherBetter: [
      'Une offre gratuite pour envoyer une lettre d’information.',
      'WhatsApp disponible sur l’offre Professional.',
      'Un éditeur d’emails très abouti et une forte délivrabilité.',
      'Un éditeur français, historiquement implanté en France.',
    ],
    rdvBetter: [
      'Le calendrier, les rappels et la reprogrammation dans le même outil que tes emails.',
      'Pipeline, pages, devis, contrats et avis Google inclus sans changer d’offre.',
      'Un tunnel de rendez-vous livré prêt à l’emploi, messages déjà rédigés.',
      'Utilisateurs illimités, et un support humain qui t’accompagne en français.',
    ],
    verdict: {
      chooseOther: 'Choisis Brevo si ton activité se résume à envoyer une lettre d’information, sans rendez-vous, sans devis et sans suivi commercial.',
      chooseRdv: 'Choisis RDV Maker dès que tes emails servent à faire venir un prospect en rendez-vous, à relancer un devis ou à faire revenir un client.',
    },
    faq: [
      { q: 'Peut-on garder Brevo pour les newsletters et RDV Maker pour le reste ?', a: 'Oui, mais tu paies deux outils et tu dois synchroniser deux listes et leurs désinscriptions. RDV Maker envoie aussi tes campagnes : à terme, tout réunir est plus simple.' },
      { q: 'Mes contacts Brevo peuvent-ils être repris ?', a: 'Oui : Brevo exporte tes contacts en CSV, que tu importes dans RDV Maker avec leurs champs et leurs listes. Les désinscrits restent désinscrits.' },
    ],
    sources: [
      { label: 'Page tarifs Brevo', url: 'https://www.brevo.com/fr/tarifs/' },
      { label: 'Brevo Sales CRM Pro', url: 'https://www.brevo.com/offers/sales-crm-pro/' },
      { label: 'Tarifs Brevo 2026 (Customer Impact)', url: 'https://www.customerimpact.be/fr/blog/tarifs-brevo/' },
    ],
  },

  {
    slug: 'rdv-maker-vs-activecampaign',
    competitor: 'ActiveCampaign',
    category: 'emailing',
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker ou ActiveCampaign : un prix fixe face au prix par contact',
    metaDescription:
      "ActiveCampaign facture au nombre de contacts et d'utilisateurs. RDV Maker garde un prix fixe, avec agenda, SMS, CRM et tunnels inclus. Comparatif chiffré.",
    h1: 'ActiveCampaign grimpe avec ta liste. RDV Maker reste à 97 €.',
    lead: 'ActiveCampaign est une référence de l’automatisation d’emails. Son prix dépend de deux curseurs : l’offre et le nombre de contacts. Chaque prospect gagné fait monter la facture. RDV Maker garde le même prix, quelle que soit la taille de ta liste, avec l’agenda et le suivi client en plus.',
    priceQuestion: {
      title: 'Ta liste devrait être un actif, pas une dépense',
      paragraphs: [
        'Chez ActiveCampaign, une liste de 10 000 contacts sur l’offre Pro coûte 375 $ par mois, pour trois utilisateurs. Et les pages de destination, le CRM ou les SMS demandent une offre supérieure ou une option.',
        'Chez RDV Maker, la facture ne dépend ni de ta liste ni de ton équipe : 97 € TTC par mois, avec le calendrier, les rappels, le CRM, les pages et les devis.',
      ],
    },
    journey: [
      { step: 'Le prospect s’inscrit', rdv: 'Pipeline, source et séquence de bienvenue', other: 'Séquence d’emails, c’est son point fort', otherOk: true },
      { step: 'Il réserve un rendez-vous', rdv: 'Calendrier intégré', other: 'Via un outil de réservation connecté', otherOk: 'partial' },
      { step: 'Il reçoit ses rappels', rdv: 'Email et SMS automatiques', other: 'Email ; SMS en option', otherOk: 'partial' },
      { step: 'Tu suis l’opportunité', rdv: 'Pipeline inclus', other: 'CRM de vente en option', otherOk: 'partial' },
      { step: 'Tu envoies ton devis', rdv: 'Devis et paiement en ligne', other: 'Dans un autre outil', otherOk: false },
      { step: 'Il devient client', rdv: 'Avis Google et fidélisation automatiques', other: 'Séquences de fidélisation par email', otherOk: 'partial' },
    ],
    rows: [
      { label: 'Tarif', rdv: RDV_PRICE, other: 'Selon l’offre et le nombre de contacts (ex. Pro : 79 $ à 1 000 contacts, 375 $ à 10 000)' },
      { label: 'Contacts', rdv: 'Illimités', other: 'Payés par palier' },
      { label: 'Utilisateurs', rdv: 'Illimités', other: '1 sur Starter et Plus, 3 sur Pro, 5 sur Enterprise' },
      { label: 'Automatisations', rdv: 'Sans limite d’actions', other: '5 actions par automatisation sur Starter' },
      { label: 'CRM et pipeline', rdv: 'Inclus', other: 'En option' },
      { label: 'SMS', rdv: 'Intégrés, payés à l’usage', other: 'En option' },
      { label: 'Agenda et rappels', rdv: 'Inclus', other: 'Via des intégrations' },
      { label: 'Pages, tunnels, formations', rdv: 'Inclus', other: 'Pages à partir de Plus ; pas de formations' },
      { label: 'Interface en français', rdv: 'Oui, retraduite à la main', other: 'Partielle' },
    ],
    math: {
      title: '10 000 contacts, une équipe de trois',
      lines: [
        { label: 'ActiveCampaign Starter (1 utilisateur)', value: '149 $ / mois' },
        { label: 'ActiveCampaign Pro (3 utilisateurs)', value: '375 $ / mois' },
        { label: 'RDV Maker, utilisateurs illimités, agenda et CRM inclus', value: '97 € TTC / mois' },
      ],
      note: 'Prix publics ActiveCampaign en facturation annuelle, hors taxes.',
    },
    limitsTitle: 'Les petites lignes de l’offre d’entrée',
    limits: [
      { title: '5 actions par automatisation', text: 'Sur Starter, chaque automatisation est limitée à 5 actions, par email uniquement.' },
      { title: 'Pas de pages de destination', text: 'Elles arrivent avec l’offre Plus.' },
      { title: 'CRM et SMS en option', text: 'Les pipelines de vente et les SMS sont des options payantes.' },
      { title: 'Des envois liés à ta liste', text: 'Sur Starter et Plus, tes envois mensuels sont plafonnés à 10 fois ta liste.' },
    ],
    otherBetter: [
      'Un moteur d’automatisation d’emails très puissant et très mature.',
      'Des centaines d’intégrations prêtes à l’emploi.',
      'Une offre d’entrée bon marché pour une très petite liste.',
    ],
    rdvBetter: [
      'Un prix fixe : ta liste peut grandir sans que ta facture bouge.',
      'Le rendez-vous au centre : calendrier, rappels, reprogrammation, présence.',
      'CRM, SMS, pages, devis et avis inclus, sans option.',
      'Un tunnel livré prêt à l’emploi et un support francophone.',
    ],
    verdict: {
      chooseOther: 'Choisis ActiveCampaign si ta liste reste petite et que ton activité vit uniquement d’emails, sans rendez-vous ni suivi commercial.',
      chooseRdv: 'Choisis RDV Maker si ton chiffre d’affaires passe par des rendez-vous, ou si ta liste et ton équipe grandissent.',
    },
    faq: [
      { q: 'Mes automatisations ActiveCampaign sont-elles transférables ?', a: 'Aucun outil ne transfère les automatisations d’une plateforme à l’autre. Elles se reconstruisent, et c’est souvent l’occasion de les simplifier. On peut le faire pour toi.' },
      { q: 'Et mes contacts, mes étiquettes, mes notes ?', a: 'Contacts, champs et étiquettes s’exportent en CSV. Les notes s’exportent à part chez ActiveCampaign : pense à les récupérer.' },
    ],
    sources: [
      { label: 'Page tarifs ActiveCampaign', url: 'https://www.activecampaign.com/pricing' },
      { label: 'ActiveCampaign Pricing 2026 (Enrich Labs)', url: 'https://www.enrichlabs.ai/blog/activecampaign-pricing' },
    ],
  },

  {
    slug: 'rdv-maker-vs-mailchimp',
    competitor: 'Mailchimp',
    category: 'emailing',
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker ou Mailchimp : arrêter de payer chaque contact stocké',
    metaDescription:
      "Mailchimp facture chaque contact stocké et s'arrête à l'email. RDV Maker inclut contacts illimités, agenda, SMS, CRM et devis pour 97 € TTC. Comparatif.",
    h1: 'Mailchimp facture ta liste. RDV Maker la fait travailler.',
    lead: 'Mailchimp a popularisé l’emailing. Son modèle fait payer chaque contact que tu stockes, même ceux qui n’ouvrent plus rien, et tout ce qui n’est pas un email demande d’autres outils. RDV Maker inclut des contacts illimités, et tout ce qui transforme un abonné en rendez-vous.',
    priceQuestion: {
      title: 'Une newsletter ne remplit pas un agenda',
      paragraphs: [
        'À 10 000 contacts, Mailchimp Standard coûte 135 $ par mois, pour de l’email seulement. Il faut encore un outil de réservation, un CRM, un outil de devis.',
        'RDV Maker coûte 97 € TTC par mois, avec l’agenda, les rappels SMS, le pipeline, les pages et les devis, quelle que soit la taille de ta liste.',
      ],
    },
    journey: [
      { step: 'Le prospect s’abonne', rdv: 'Fiche contact, source et séquence de bienvenue', other: 'Il entre dans ton audience', otherOk: true },
      { step: 'Il veut prendre rendez-vous', rdv: 'Calendrier intégré', other: 'Pas d’agenda : outil externe', otherOk: false },
      { step: 'Il reçoit ses rappels', rdv: 'Email et SMS', other: 'Pas de rappels de rendez-vous', otherOk: false },
      { step: 'Tu suis l’opportunité', rdv: 'Pipeline inclus', other: 'Pas de pipeline de vente', otherOk: false },
      { step: 'Il devient client', rdv: 'Devis, paiement, avis Google', other: 'Séquences email', otherOk: 'partial' },
    ],
    rows: [
      { label: 'Tarif', rdv: RDV_PRICE, other: 'Gratuit (250 contacts), puis selon la liste : Essentials 13 à 110 $, Standard 20 à 135 $, Premium dès 350 $ par mois' },
      { label: 'Contacts', rdv: 'Illimités', other: 'Payés par palier' },
      { label: 'Utilisateurs', rdv: 'Illimités', other: '3 sur Essentials, 5 sur Standard' },
      { label: 'Automatisations', rdv: 'Sans limite d’étapes', other: '4 étapes par parcours sur Essentials' },
      { label: 'Agenda et rappels', rdv: 'Inclus', other: 'Non' },
      { label: 'Pipeline de vente', rdv: 'Inclus', other: 'Non' },
      { label: 'Pages, tunnels, formations', rdv: 'Inclus', other: 'Pages de destination' },
    ],
    limitsTitle: 'Les limites qu’on découvre en grandissant',
    limits: [
      { title: 'Un gratuit très court', text: '250 contacts et 500 envois par mois : de quoi tester, pas de quoi vivre.' },
      { title: 'Des parcours bridés', text: 'Sur Essentials, un parcours automatisé est limité à 4 étapes.' },
      { title: 'Des envois plafonnés', text: 'Tes envois mensuels sont limités à un multiple de ton palier de contacts selon l’offre.' },
      { title: 'Un saut à 350 $', text: 'Premium démarre à 350 $ par mois ; c’est aussi la seule offre avec support téléphonique.' },
    ],
    otherBetter: [
      'Une marque connue et un éditeur d’emails simple à prendre en main.',
      'Un gratuit suffisant pour une toute petite liste.',
      'Beaucoup d’intégrations e-commerce.',
    ],
    rdvBetter: [
      'Contacts illimités : tu ne paies plus pour stocker ta liste.',
      'L’agenda, les rappels et le suivi commercial dans le même outil que tes emails.',
      'SMS, devis, contrats et avis Google inclus.',
      'Facturé en euros, support en français.',
    ],
    verdict: {
      chooseOther: 'Choisis Mailchimp si tu envoies une lettre d’information à une petite liste, sans rendez-vous ni suivi commercial.',
      chooseRdv: 'Choisis RDV Maker dès que tes emails servent à vendre un rendez-vous, une prestation ou un accompagnement.',
    },
    sources: [
      { label: 'Page tarifs Mailchimp', url: 'https://mailchimp.com/pricing/' },
      { label: 'Mailchimp Pricing 2026 (Enrich Labs)', url: 'https://www.enrichlabs.ai/blog/mailchimp-pricing' },
    ],
  },

  {
    slug: 'rdv-maker-vs-hubspot',
    competitor: 'HubSpot',
    category: 'crm',
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker ou HubSpot : le CRM sans la facture en étages',
    metaDescription:
      "HubSpot facture par hub, par licence et par tranche de contacts. RDV Maker réunit CRM, automatisations, agenda et SMS à prix fixe. Comparatif chiffré.",
    h1: 'HubSpot se paie par étage. RDV Maker se paie une fois.',
    lead: 'HubSpot est un excellent CRM, pensé pour des équipes marketing et commerciales structurées. Chaque besoin y a son « hub », chaque hub sa licence, et chaque tranche de contacts son supplément. Pour une petite entreprise qui vit de rendez-vous, RDV Maker couvre l’essentiel à prix fixe.',
    priceQuestion: {
      title: 'Ce que paie une petite équipe',
      paragraphs: [
        'Marketing Hub Pro démarre à 890 € HT par mois avec 3 licences et 2 000 contacts marketing, plus une mise en place obligatoire de 2 930 €. Chaque commercial sur Sales Hub Pro ajoute 90 € HT par mois.',
        'Une équipe de 3 personnes au marketing, 5 commerciaux et 10 000 contacts dépasse ainsi 20 000 € par an chez HubSpot. RDV Maker coûte 97 € TTC par mois, contacts et utilisateurs illimités.',
      ],
    },
    journey: [
      { step: 'Le prospect arrive', rdv: 'Formulaire, source et attribution', other: 'Formulaires et attribution, son point fort', otherOk: true },
      { step: 'Il réserve un rendez-vous', rdv: 'Calendriers, rappels, reprogrammation', other: 'Outil de réunions', otherOk: true },
      { step: 'Il reçoit ses rappels', rdv: 'Email et SMS', other: 'Email ; SMS via des intégrations', otherOk: 'partial' },
      { step: 'Tu suis l’opportunité', rdv: 'Pipelines inclus', other: 'Pipelines, licence commerciale par utilisateur', otherOk: true },
      { step: 'Il paie et laisse un avis', rdv: 'Paiement en ligne et avis Google automatiques', other: 'Paiements selon l’offre ; pas de demande d’avis Google', otherOk: 'partial' },
    ],
    rows: [
      { label: 'Tarif', rdv: RDV_PRICE, other: '890 € HT par mois pour Marketing Hub Pro, plus 90 € HT par licence commerciale ou support' },
      { label: 'Mise en place', rdv: 'Libre, seul ou accompagné', other: 'Obligatoire et payante dès les offres Pro (2 930 € pour Marketing Hub Pro)' },
      { label: 'Contacts', rdv: 'Illimités', other: '2 000 contacts marketing inclus, puis environ 45 € HT par tranche de 1 000' },
      { label: 'Utilisateurs', rdv: 'Illimités', other: 'Payés à la licence' },
      { label: 'Agenda et rappels', rdv: 'Inclus', other: 'Outil de réunions' },
      { label: 'Sites et tunnels', rdv: 'Inclus', other: 'Selon les hubs' },
      { label: 'Formations et communautés', rdv: 'Incluses', other: 'Non' },
      { label: 'Demandes d’avis Google', rdv: 'Automatiques', other: 'Non' },
    ],
    math: {
      title: '3 au marketing, 5 commerciaux, 10 000 contacts',
      lines: [
        { label: 'Marketing Hub Pro', value: '890 € HT' },
        { label: 'Contacts au-delà de 2 000', value: '≈ 360 € HT' },
        { label: '5 licences Sales Hub Pro', value: '450 € HT' },
        { label: 'RDV Maker, tout inclus', value: '97 € TTC / mois' },
      ],
      note: 'Soit environ 1 700 € HT par mois chez HubSpot, avant la mise en place. Grille par hub pour les comptes ouverts avant le 1er octobre 2026 ; HubSpot applique depuis une nouvelle grille par crédits aux nouveaux comptes européens.',
    },
    otherBetter: [
      'Des rapports et une attribution très poussés pour les grandes équipes.',
      'Un écosystème d’intégrations et de partenaires immense.',
      'Une offre gratuite de CRM pour démarrer.',
    ],
    rdvBetter: [
      'Un prix fixe, sans licence par utilisateur ni tranche de contacts.',
      'Aucune mise en place imposée : tu démarres avec un tunnel déjà prêt.',
      'Agenda, SMS, avis Google et formations inclus.',
      'Pensé pour les indépendants et les petites équipes qui vivent de rendez-vous.',
    ],
    verdict: {
      chooseOther: 'Choisis HubSpot si tu diriges une équipe structurée qui a besoin de rapports avancés et d’un écosystème très large, et si le budget suit.',
      chooseRdv: 'Choisis RDV Maker si tu veux l’essentiel d’un CRM moderne, centré sur le rendez-vous, sans facture qui grimpe avec ton équipe.',
    },
    sources: [
      { label: 'Guide des tarifs Marketing Hub (blog HubSpot)', url: 'https://blog.hubspot.fr/marketing/marketing-hub-tarif' },
      { label: 'Tarifs HubSpot 2026 (Markentive)', url: 'https://www.markentive.com/blog/guide-explicatif-des-tarifs-sur-hubspot' },
      { label: 'Tarifs HubSpot 2026 vs 2025 (Inbound Value)', url: 'https://www.inboundvalue.com/blog/tarifs-hubspot' },
    ],
  },

  {
    slug: 'rdv-maker-vs-pipedrive',
    competitor: 'Pipedrive',
    category: 'crm',
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker ou Pipedrive : le pipeline, et ce qui va autour',
    metaDescription:
      "Pipedrive facture chaque commercial et s'arrête au pipeline. RDV Maker y ajoute agenda, rappels SMS, emails, pages et devis, pour toute l'équipe. Comparatif.",
    h1: 'Pipedrive suit tes ventes. RDV Maker les provoque aussi.',
    lead: 'Pipedrive a un pipeline clair que les équipes adoptent vite. Mais il se facture par utilisateur, et il s’arrête là où commencent le marketing et la prise de rendez-vous. RDV Maker te donne le même pipeline, avec tout ce qui le remplit.',
    priceQuestion: {
      title: 'Chaque commercial a son prix',
      paragraphs: [
        'Pipedrive coûte de 14 à 79 € HT par utilisateur et par mois en facturation annuelle. Une équipe de 5 sur l’offre Growth, la première avec des automatisations, paie 2 340 € HT par an.',
        'RDV Maker coûte 97 € TTC par mois pour toute l’équipe, avec les campagnes, le calendrier, les rappels et les pages.',
      ],
    },
    journey: [
      { step: 'Le prospect arrive', rdv: 'Page et formulaire inclus', other: 'Capture de prospects en option sur Lite et Growth', otherOk: 'partial' },
      { step: 'Il réserve un rendez-vous', rdv: 'Calendrier avec rappels', other: 'Planificateur de réunions', otherOk: true },
      { step: 'Il reçoit ses rappels', rdv: 'Email et SMS', other: 'SMS via des intégrations', otherOk: 'partial' },
      { step: 'Tu suis l’affaire', rdv: 'Pipeline, tâches, relances', other: 'Pipeline, son point fort', otherOk: true },
      { step: 'Tu nourris ta liste', rdv: 'Campagnes et newsletters incluses', other: 'Hors de son cœur de métier', otherOk: false },
    ],
    rows: [
      { label: 'Tarif', rdv: RDV_PRICE, other: '14 à 79 € HT par utilisateur et par mois (annuel), 24 à 99 € en mensuel' },
      { label: 'Utilisateurs', rdv: 'Illimités', other: 'Payés à la licence' },
      { label: 'Automatisations', rdv: 'Incluses', other: 'À partir de Growth' },
      { label: 'Emailing et campagnes', rdv: 'Inclus', other: 'Hors de son cœur de métier' },
      { label: 'Agenda et rappels', rdv: 'Calendriers, rappels email et SMS, reprogrammation', other: 'Planificateur de réunions' },
      { label: 'Sites, tunnels, formations', rdv: 'Inclus', other: 'Non' },
      { label: 'IA', rdv: 'Incluse', other: 'Rédaction et résumés à partir de Premium' },
    ],
    math: {
      title: 'Une équipe de 5, sur un an',
      lines: [
        { label: 'Pipedrive Growth (automatisations)', value: '2 340 € HT / an' },
        { label: 'Pipedrive Premium (IA, rapports avancés)', value: '3 540 € HT / an' },
        { label: 'RDV Maker, équipe illimitée', value: '1 164 € TTC / an' },
      ],
      note: 'Pipedrive : facturation annuelle. RDV Maker : 97 € TTC par mois.',
    },
    otherBetter: [
      'Un pipeline de vente particulièrement clair et agréable.',
      'Des prévisions et des rapports de vente avancés sur les offres hautes.',
      'Un vaste catalogue d’intégrations.',
    ],
    rdvBetter: [
      'Le marketing et la prise de rendez-vous dans le même outil que le pipeline.',
      'Un prix fixe, quel que soit le nombre de commerciaux.',
      'Pages, tunnels, devis et avis Google inclus.',
      'Un tunnel de rendez-vous livré prêt à l’emploi.',
    ],
    verdict: {
      chooseOther: 'Choisis Pipedrive si ton équipe ne fait que de la vente, sans marketing, sans rendez-vous en ligne et sans contenu.',
      chooseRdv: 'Choisis RDV Maker si tu veux que le marketing, les rendez-vous et la vente travaillent ensemble, sans payer chaque licence.',
    },
    sources: [
      { label: 'Page tarifs Pipedrive', url: 'https://www.pipedrive.com/fr/pricing' },
      { label: 'Pipedrive tarif 2026 (Meetergo)', url: 'https://meetergo.com/fr/blog/pipedrive-tarif' },
    ],
  },

  {
    slug: 'rdv-maker-vs-kajabi',
    competitor: 'Kajabi',
    category: 'formation',
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker ou Kajabi : formations et coaching, à une fraction du prix',
    metaDescription:
      "Kajabi coûte de 179 à 499 $ par mois, plafonne produits et contacts et prélève un pourcentage sur tes ventes. RDV Maker inclut formations, agenda et CRM pour 97 € TTC.",
    h1: 'Kajabi vend ta formation. RDV Maker vend aussi tes séances.',
    lead: 'Kajabi est une plateforme haut de gamme pour les formateurs et les coachs. Elle coûte de 179 à 499 $ par mois, compte tes produits et tes contacts, et prélève un pourcentage sur tes ventes si tu utilises ton propre Stripe. Pour un coach qui vend aussi des séances, RDV Maker couvre les deux.',
    priceQuestion: {
      title: 'Un coach vit de formations et de rendez-vous',
      paragraphs: [
        'Avec 10 000 contacts, Kajabi demande l’offre Growth à 249 $ par mois, plus 1 % de tes ventes passées par ton propre Stripe. Le suivi commercial et les SMS restent en dehors.',
        'RDV Maker inclut l’espace de formation, la communauté, l’agenda de tes séances, les rappels et le pipeline, pour 97 € TTC par mois, sans pourcentage sur tes ventes.',
      ],
    },
    journey: [
      { step: 'Le prospect découvre ta formation', rdv: 'Pages de vente incluses', other: 'Pages de vente, son point fort', otherOk: true },
      { step: 'Il réserve un appel découverte', rdv: 'Calendrier intégré, rappels', other: 'Produits de coaching ; réservation via un outil connecté', otherOk: 'partial' },
      { step: 'Tu le relances', rdv: 'Email, SMS et tâche de rappel', other: 'Email', otherOk: 'partial' },
      { step: 'Il achète', rdv: 'Paiement en ligne, sans commission de la plateforme', other: 'Paiement ; 0,5 à 2 % sur ton propre Stripe', otherOk: 'partial' },
      { step: 'Il suit la formation', rdv: 'Espace de formation et communauté', other: 'Formations et communauté', otherOk: true },
    ],
    rows: [
      { label: 'Tarif', rdv: RDV_PRICE, other: '179 $ (Basic), 249 $ (Growth) ou 499 $ (Pro) par mois ; 20 % de moins en annuel' },
      { label: 'Produits', rdv: 'Illimités', other: '5 sur Basic, 50 sur Growth, illimités sur Pro' },
      { label: 'Contacts', rdv: 'Illimités', other: '2 500 à 100 000 selon l’offre' },
      { label: 'Frais sur tes ventes (ton propre Stripe)', rdv: 'Aucun pourcentage de la plateforme', other: '2 % sur Basic, 1 % sur Growth, 0,5 % sur Pro' },
      { label: 'Communautés', rdv: 'Illimitées', other: '1 sur Basic et Growth' },
      { label: 'Pipeline de vente', rdv: 'Inclus', other: 'Hors de son cœur de métier' },
      { label: 'SMS', rdv: 'Intégrés, payés à l’usage', other: 'Hors de son cœur de métier' },
    ],
    otherBetter: [
      'Une application mobile à ta marque sur l’offre Pro.',
      'Une plateforme très aboutie pour les créateurs de contenu.',
      'Un écosystème pensé de bout en bout pour les formations.',
    ],
    rdvBetter: [
      'Un prix d’entrée près de deux fois plus bas, sans pourcentage sur tes ventes.',
      'Produits, contacts et communautés illimités.',
      'L’agenda, les rappels et le pipeline pour vendre tes séances et tes accompagnements.',
      'Un support francophone pour t’aider à tout mettre en place.',
    ],
    verdict: {
      chooseOther: 'Choisis Kajabi si tu veux une application mobile à ta marque clé en main et que le budget n’est pas un sujet.',
      chooseRdv: 'Choisis RDV Maker si tu vends des formations et des séances, et que tu veux tout gérer au même endroit pour une fraction du prix.',
    },
    sources: [
      { label: 'Page tarifs Kajabi', url: 'https://kajabi.com/pricing' },
      { label: 'Kajabi plans and pricing (aide Kajabi)', url: 'https://help.kajabi.com/en/articles/18440112' },
    ],
  },

  {
    slug: 'rdv-maker-vs-learnybox',
    competitor: 'Learnybox',
    category: 'formation',
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker ou Learnybox : formation en ligne ou activité de rendez-vous ?',
    metaDescription:
      "Learnybox héberge et vend des formations avec webinaires intégrés. RDV Maker ajoute l'agenda, les rappels SMS, le pipeline et des contacts illimités. Comparatif.",
    h1: 'Learnybox héberge ta formation. RDV Maker fait vivre ton activité.',
    lead: 'Learnybox est une belle réussite française pour vendre des formations, avec des webinaires intégrés. Ses offres plafonnent les contacts, les envois et parfois les apprenants. Si ton activité passe aussi par des séances ou des accompagnements, RDV Maker gère tout le parcours.',
    priceQuestion: {
      title: 'Des plafonds à chaque palier',
      paragraphs: [
        'Learnybox démarre gratuitement, puis passe à 39, 89 ou 149 € HT par mois selon tes contacts, tes envois et tes apprenants. Au-delà de 15 000 contacts, c’est 149 € HT par mois.',
        'RDV Maker reste à 97 € TTC par mois, contacts illimités, avec l’agenda et le suivi commercial en plus.',
      ],
    },
    journey: [
      { step: 'Le prospect s’inscrit', rdv: 'Page et formulaire', other: 'Pages et tunnels', otherOk: true },
      { step: 'Il assiste à ta présentation', rdv: 'Via ton outil de visio connecté', other: 'Webinaires intégrés, son point fort', otherOk: true },
      { step: 'Il réserve un appel', rdv: 'Calendrier intégré avec rappels', other: 'Hors de son cœur de métier', otherOk: false },
      { step: 'Tu le relances', rdv: 'Email, SMS et tâche', other: 'Email', otherOk: 'partial' },
      { step: 'Tu suis l’opportunité', rdv: 'Pipeline inclus', other: 'Pas de pipeline de vente', otherOk: false },
    ],
    rows: [
      { label: 'Tarif', rdv: RDV_PRICE, other: 'Gratuit (ventes jusqu’à 1 000 €), puis 39, 89 ou 149 € HT par mois' },
      { label: 'Contacts', rdv: 'Illimités', other: '2 000 à 40 000 selon l’offre' },
      { label: 'Formations et apprenants', rdv: 'Illimités', other: 'Limités sur Free et Launch (100 apprenants sur Launch)' },
      { label: 'Webinaires', rdv: 'Via ton outil de visio connecté', other: 'Intégrés, nombre limité selon l’offre' },
      { label: 'Agenda et rappels', rdv: 'Inclus', other: 'Hors de son cœur de métier' },
      { label: 'Pipeline de vente', rdv: 'Inclus', other: 'Hors de son cœur de métier' },
    ],
    otherBetter: [
      'Des webinaires intégrés, sans outil à connecter.',
      'Une offre d’entrée moins chère pour lancer une première formation.',
      'Un éditeur français spécialisé dans la formation en ligne.',
    ],
    rdvBetter: [
      'Contacts illimités, sans palier.',
      'L’agenda, les rappels et le pipeline pour vendre tes accompagnements.',
      'SMS, devis, contrats et avis Google inclus.',
      'Un tunnel de rendez-vous livré prêt à l’emploi.',
    ],
    verdict: {
      chooseOther: 'Choisis Learnybox si tu lances ta première formation et que tu veux des webinaires intégrés sans rien connecter.',
      chooseRdv: 'Choisis RDV Maker si tu vends aussi des séances ou des accompagnements, ou si ta liste grandit.',
    },
    sources: [
      { label: 'Page tarifs Learnybox', url: 'https://learnybox.com/tarifs/' },
      { label: 'Learnybox : tarifs 2026 (Dix mille heures)', url: 'https://www.dixmilleheures.fr/avis/learnybox' },
    ],
  },

  {
    slug: 'rdv-maker-vs-clickfunnels',
    competitor: 'ClickFunnels',
    category: 'formation',
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker ou ClickFunnels : même prix d’entrée, autre logique',
    metaDescription:
      "ClickFunnels et RDV Maker démarrent autour de 97 par mois. La différence : contacts, équipe, agenda, SMS et CRM. Comparatif honnête.",
    h1: 'Même prix d’entrée que ClickFunnels. Beaucoup plus dans la boîte.',
    lead: 'ClickFunnels a inventé le tunnel de vente moderne. À prix d’entrée comparable, RDV Maker ajoute ce qui se passe après le tunnel : le rendez-vous, les rappels, le suivi commercial, le devis et l’avis.',
    priceQuestion: {
      title: '97 des deux côtés, pas pour la même chose',
      paragraphs: [
        'ClickFunnels Launch coûte 97 $ par mois pour 10 000 contacts, 2 membres d’équipe et 3 formations. Avec 20 000 contacts et une équipe de 4, il faut passer à Scale, à 197 $.',
        'RDV Maker coûte 97 € TTC par mois, contacts, équipe et formations illimités, avec l’agenda et le CRM.',
      ],
    },
    journey: [
      { step: 'Le prospect arrive sur ton tunnel', rdv: 'Pages et tunnels inclus', other: 'Tunnels, son point fort', otherOk: true },
      { step: 'Il réserve un appel', rdv: 'Calendrier intégré avec rappels', other: 'Pas d’agenda complet', otherOk: false },
      { step: 'Tu le relances', rdv: 'Email, SMS, tâche', other: 'Email', otherOk: 'partial' },
      { step: 'Tu suis l’opportunité', rdv: 'Pipeline, tâches, relances', other: 'CRM léger', otherOk: 'partial' },
      { step: 'Il achète ta formation', rdv: 'Paiement et espace de formation', other: 'Paiement et formations', otherOk: true },
    ],
    rows: [
      { label: 'Tarif', rdv: RDV_PRICE, other: '97 $ (Launch), 197 $ (Scale) ou 297 $ (Optimize) par mois' },
      { label: 'Contacts', rdv: 'Illimités', other: '10 000 sur Launch' },
      { label: 'Équipe', rdv: 'Illimitée', other: '2 membres sur Launch' },
      { label: 'Formations', rdv: 'Illimitées', other: '3 sur Launch, 6 sur Scale' },
      { label: 'Agenda et rappels', rdv: 'Inclus', other: 'Hors de son cœur de métier' },
      { label: 'API et webhooks', rdv: 'Inclus', other: 'À partir de Scale' },
    ],
    otherBetter: [
      'Une référence historique du tunnel de vente, avec une grande communauté.',
      'Beaucoup de modèles de tunnels anglo-saxons.',
      'Des outils de test et d’optimisation avancés sur les offres hautes.',
    ],
    rdvBetter: [
      'Contacts, équipe et formations illimités au même prix d’entrée.',
      'Le rendez-vous au centre : calendrier, rappels, reprogrammation.',
      'Pipeline, SMS, devis et avis Google inclus.',
      'Interface et support en français, facturation en euros.',
    ],
    verdict: {
      chooseOther: 'Choisis ClickFunnels si ton activité tient dans quelques tunnels, avec une petite liste et sans rendez-vous.',
      chooseRdv: 'Choisis RDV Maker si tes ventes passent par un appel ou un rendez-vous, ou si ta liste et ton équipe grandissent.',
    },
    sources: [
      { label: 'Page tarifs ClickFunnels', url: 'https://www.clickfunnels.com/pricing' },
      { label: 'ClickFunnels Pricing 2026 (Activepieces)', url: 'https://www.activepieces.com/blog/clickfunnels-pricing-2026-every-plan-compared' },
    ],
  },

  {
    slug: 'rdv-maker-vs-systeme-io',
    competitor: 'Systeme.io',
    category: 'formation',
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker ou Systeme.io : comparatif pour les métiers du rendez-vous',
    metaDescription:
      "Systeme.io est taillé pour vendre des formations en ligne. RDV Maker est construit autour du rendez-vous client. Comparatif honnête : fonctionnalités, tarifs, limites.",
    h1: 'RDV Maker ou Systeme.io : deux outils tout-en-un, deux logiques.',
    lead: 'Systeme.io et RDV Maker réunissent tous les deux pages, emails et paiements. La différence tient à leur point de départ : Systeme.io est d’abord pensé pour vendre des produits numériques ; RDV Maker est construit autour du rendez-vous client.',
    priceQuestion: {
      title: 'Ton chiffre d’affaires passe-t-il par des rendez-vous ?',
      paragraphs: [
        'Si tu vends surtout des formations en ligne, des produits numériques ou des webinaires, Systeme.io est un excellent choix, avec une offre gratuite pour démarrer.',
        'Si ton chiffre d’affaires passe par des rendez-vous, des appels découverte, des devis ou des prestations, ce qui compte, c’est que chaque prospect réserve, vienne, reçoive son devis et revienne. C’est exactement ce que RDV Maker automatise dès l’ouverture de ton compte.',
      ],
    },
    journey: [
      { step: 'Le prospect découvre ton offre', rdv: 'Landing page de rendez-vous déjà prête', other: 'Pages et tunnels de vente inclus', otherOk: true },
      { step: 'Il réserve un créneau', rdv: 'Calendriers synchronisés Google et Outlook', other: 'Calendrier de réservation, synchronisé Google', otherOk: true },
      { step: 'Il reçoit confirmation et rappels', rdv: 'Emails et SMS déjà rédigés et branchés', other: 'Rappels par email', otherOk: 'partial' },
      { step: 'Tu suis ton prospect', rdv: 'Pipeline, tâches et relances', other: 'Étiquettes', otherOk: 'partial' },
      { step: 'Il paie sa prestation', rdv: 'Paiement à la réservation', other: 'Paiement à la réservation', otherOk: true },
      { step: 'Tu vends une formation', rdv: 'Espace de formation et communauté inclus', other: 'C’est son point fort', otherOk: true },
    ],
    rows: [
      { label: 'Pensé pour', rdv: 'Les activités qui vivent de rendez-vous', other: 'Vendre des formations et des produits en ligne' },
      { label: 'Tarif', rdv: RDV_PRICE, other: 'Gratuit, puis 17 €, 47 € ou 97 € par mois' },
      { label: 'Contacts', rdv: 'Illimités', other: '2 000, 5 000, 10 000, illimités sur l’offre à 97 €' },
      { label: 'Tunnels et formations', rdv: 'Illimités', other: 'Limités selon l’offre (ex. 10 tunnels et 5 formations à 17 €)' },
      { label: 'Calendrier de réservation', rdv: 'Inclus, synchronisé Google et Outlook', other: 'Inclus, synchronisé Google' },
      { label: 'SMS', rdv: 'Intégrés, rappels déjà rédigés', other: 'Dans les automatisations, payés au message' },
      { label: 'Suivi commercial', rdv: 'Pipelines, tâches, relances', other: 'Étiquettes' },
      { label: 'Devis et avis Google', rdv: 'Inclus', other: 'Non' },
    ],
    otherBetter: [
      'Une offre gratuite permanente pour démarrer.',
      'Une plateforme très complète pour vendre des formations, des webinaires et gérer des affiliés.',
      'Des offres d’entrée à 17 et 47 € moins chères que RDV Maker.',
    ],
    rdvBetter: [
      'Un outil construit autour du rendez-vous : réservation, rappels, présence.',
      'Un tunnel de prise de rendez-vous livré prêt à l’emploi, avec 35 emails et messages et 11 automatisations.',
      'Un vrai pipeline, des rappels SMS déjà rédigés, des devis et des demandes d’avis Google.',
      'Contacts illimités dès le premier euro, et un accompagnement humain pour la mise en place.',
    ],
    verdict: {
      chooseOther: 'Choisis Systeme.io si ton activité repose surtout sur la vente de formations ou de produits numériques en ligne.',
      chooseRdv: 'Choisis RDV Maker si ton chiffre d’affaires passe par des rendez-vous : appels découverte, devis, missions, prestations.',
    },
    sources: [
      { label: 'Page tarifs Systeme.io', url: 'https://systeme.io/fr/pricing' },
      { label: 'Systeme.io : tarifs et limites 2026 (Hayka Pacha)', url: 'https://hayka-pacha.io/fr/blog/avis-systeme-io-prix/' },
    ],
  },

  {
    slug: 'rdv-maker-et-axonaut',
    competitor: 'Axonaut',
    category: 'gestion',
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker et Axonaut : ta gestion d’un côté, tes rendez-vous de l’autre',
    metaDescription:
      "Axonaut gère devis, factures électroniques et trésorerie. RDV Maker gère la prospection, les rendez-vous et les relances. Pourquoi les deux se complètent.",
    h1: 'Garde Axonaut pour gérer. Confie tes rendez-vous à RDV Maker.',
    lead: 'Axonaut est un excellent outil de gestion pour les TPE : devis, factures, trésorerie et un CRM simple. Son marketing et sa prise de rendez-vous restent basiques. La bonne idée n’est pas de le remplacer, mais de lui adjoindre RDV Maker pour tout ce qui fait venir les clients.',
    priceQuestion: {
      title: 'Deux métiers différents',
      paragraphs: [
        'Axonaut est une plateforme agréée pour la facturation électronique, obligatoire en France depuis septembre 2026. RDV Maker ne remplace pas cette partie.',
        'RDV Maker prend en charge ce qu’Axonaut ne fait pas : les pages, la prise de rendez-vous en ligne, les rappels SMS, les relances et les campagnes. Les deux outils se connectent.',
      ],
    },
    journey: [
      { step: 'Le prospect te découvre', rdv: 'Page et formulaire', other: 'Pas de tunnel ni de page de vente', otherOk: false },
      { step: 'Il réserve un rendez-vous', rdv: 'Calendrier public, confirmations, rappels', other: 'Hors de son cœur de métier', otherOk: false },
      { step: 'Tu le relances', rdv: 'Email, SMS, tâche, automatiquement', other: 'Emails et SMS simples', otherOk: 'partial' },
      { step: 'Tu factures', rdv: 'La vente part vers ta facturation', other: 'Factures électroniques, son point fort', otherOk: true },
    ],
    rows: [
      { label: 'Pensé pour', rdv: 'Prospection, rendez-vous et marketing', other: 'La gestion des TPE : devis, factures, trésorerie' },
      { label: 'Tarif', rdv: RDV_PRICE, other: '34,99 à 69,99 € HT par mois selon l’engagement, plus environ 15 € par utilisateur' },
      { label: 'Facturation électronique', rdv: 'Non : on la garde chez Axonaut', other: 'Oui, plateforme agréée' },
      { label: 'Prise de rendez-vous en ligne', rdv: 'Incluse, avec rappels', other: 'Hors de son cœur de métier' },
      { label: 'Marketing', rdv: 'Parcours automatisés complets', other: 'Emails et SMS basiques' },
      { label: 'Tunnels et pages', rdv: 'Inclus', other: 'Non' },
    ],
    complement: {
      keep: 'Tes devis, tes factures électroniques, ta trésorerie et le lien avec ton comptable.',
      move: 'Tes pages, ta prise de rendez-vous, tes rappels, tes relances, tes campagnes et tes avis Google.',
      note: 'Les deux outils se connectent par leurs API ou par Make et n8n : un client signé peut partir vers ta facturation.',
    },
    otherBetter: [
      'La facturation électronique agréée, obligatoire en France.',
      'La trésorerie et le lien avec l’expert-comptable.',
      'Un prix bas avec engagement long.',
    ],
    rdvBetter: [
      'La prise de rendez-vous en ligne, avec rappels et reprogrammation.',
      'Des parcours marketing automatisés, par email et SMS.',
      'Des pages et des tunnels prêts à l’emploi.',
      'Des demandes d’avis Google automatiques.',
    ],
    verdict: {
      chooseOther: 'Garde Axonaut pour ta gestion et ta facturation électronique.',
      chooseRdv: 'Ajoute RDV Maker pour remplir ton agenda, relancer tes prospects et collecter des avis.',
    },
    sources: [
      { label: 'Page tarifs Axonaut', url: 'https://axonaut.com/tarifs' },
      { label: 'Axonaut avis 2026 (Finance Héros)', url: 'https://finance-heros.fr/avis-axonaut/' },
    ],
  },

  {
    slug: 'rdv-maker-et-sellsy',
    competitor: 'Sellsy',
    category: 'gestion',
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker et Sellsy : garde ta facturation, ajoute un moteur de rendez-vous',
    metaDescription:
      "Sellsy gère la vente et la facturation électronique, par utilisateur. RDV Maker apporte rendez-vous en ligne, rappels SMS, tunnels et campagnes. Comment les associer.",
    h1: 'Sellsy facture. RDV Maker remplit l’agenda.',
    lead: 'Sellsy est un très bon outil français de gestion commerciale et de facturation. Son CRM se paie par utilisateur, deux minimum, avec un engagement d’un an, et son marketing reste léger. Garde Sellsy pour facturer, et confie la prospection et les rendez-vous à RDV Maker.',
    priceQuestion: {
      title: 'Chaque utilisateur a son prix',
      paragraphs: [
        'Sellsy coûte de 49 à 119 € HT par utilisateur et par mois, avec deux utilisateurs minimum et un engagement de 12 mois. Pour 5 commerciaux sur l’offre Évolution, c’est 5 340 € HT par an.',
        'Sellsy est une plateforme agréée pour la facturation électronique : on la garde. RDV Maker ajoute les pages, les rendez-vous, les rappels et les campagnes, pour 97 € TTC par mois et toute l’équipe.',
      ],
    },
    journey: [
      { step: 'Le prospect te découvre', rdv: 'Pages et tunnels', other: 'Marketing léger', otherOk: 'partial' },
      { step: 'Il réserve un rendez-vous', rdv: 'Calendrier en ligne, rappels, reprogrammation', other: 'Agenda', otherOk: 'partial' },
      { step: 'Tu le relances', rdv: 'Email, SMS, tâche, automatiquement', other: 'Email et téléphone', otherOk: 'partial' },
      { step: 'Tu factures', rdv: 'La vente part vers ta facturation', other: 'Factures électroniques, son point fort', otherOk: true },
    ],
    rows: [
      { label: 'Pensé pour', rdv: 'Prospection, rendez-vous et marketing', other: 'Gestion commerciale et facturation' },
      { label: 'Tarif', rdv: RDV_PRICE, other: '49 à 119 € HT par utilisateur et par mois, 2 minimum, engagement 12 mois' },
      { label: 'Facturation électronique', rdv: 'Non : on la garde chez Sellsy', other: 'Oui, plateforme agréée' },
      { label: 'Utilisateurs', rdv: 'Illimités', other: 'Payés à la licence' },
      { label: 'Rendez-vous en ligne et rappels', rdv: 'Inclus', other: 'Agenda' },
      { label: 'Marketing et tunnels', rdv: 'Complets', other: 'Légers' },
    ],
    complement: {
      keep: 'Tes devis, tes factures électroniques, ta trésorerie et le lien avec ton comptable.',
      move: 'Tes pages, ta prise de rendez-vous, tes rappels, tes relances, tes campagnes et tes avis Google.',
      note: 'Les deux outils se connectent par leurs API ou par Make et n8n.',
    },
    otherBetter: [
      'La facturation électronique agréée et la gestion commerciale complète.',
      'Un éditeur français, bien intégré à l’écosystème comptable.',
      'Des remises de première année régulières.',
    ],
    rdvBetter: [
      'La prise de rendez-vous en ligne, avec rappels et reprogrammation.',
      'Un prix fixe pour toute l’équipe.',
      'Des pages, des tunnels et des campagnes automatisées, par email et SMS.',
      'Des demandes d’avis Google automatiques.',
    ],
    verdict: {
      chooseOther: 'Garde Sellsy pour ta gestion commerciale et ta facturation électronique.',
      chooseRdv: 'Ajoute RDV Maker pour faire venir les prospects, remplir ton agenda et les relancer.',
    },
    sources: [
      { label: 'Page tarifs Sellsy', url: 'https://go.sellsy.com/tarifs' },
      { label: 'Sellsy : tarifs et avis 2026', url: 'https://www.comparatif-facture-electronique.fr/sellsy-facturation-electronique-avis/' },
    ],
  },
  {
    slug: 'rdv-maker-vs-gohighlevel',
    competitor: 'GoHighLevel',
    category: 'crm',
    platform: true,
    checkedOn: 'décembre 2026',
    metaTitle: 'RDV Maker ou GoHighLevel : un système prêt à l’emploi ou une plateforme d’agence',
    metaDescription:
      "GoHighLevel est une plateforme tout-en-un pensée pour les agences. RDV Maker est un système prêt à remplir ton agenda, en français. Ce qui les distingue, et pour qui choisir l'un ou l'autre.",
    h1: 'RDV Maker ou GoHighLevel : prêt à l’emploi ou à construire.',
    lead: 'GoHighLevel est une plateforme marketing tout-en-un très puissante, pensée d’abord pour les agences. RDV Maker part de la même idée, le tout-en-un, mais livre un système déjà construit pour ton activité : pages, calendrier, messages et automatisations en place dès l’ouverture du compte, un démarrage rapide en vidéo et un support en français.',
    priceQuestion: {
      title: 'La même ambition, pas le même point de départ',
      paragraphs: [
        'Ouvrir un compte GoHighLevel, c’est recevoir une plateforme très complète… et un compte vide. Il faut le structurer, construire ses pages, son calendrier, écrire ses emails et ses SMS, relier le tout par des automatisations, puis tester. Compte plusieurs semaines si on part de zéro, et une bonne dose d’anglais.',
        'RDV Maker est réglé pour une seule chose : obtenir des rendez-vous et les transformer en clients. Le tunnel est en place dès l’ouverture du compte, les messages sont écrits, et quelqu’un te répond en français quand tu bloques.',
      ],
    },
    journey: [
      { step: 'Tu ouvres ton compte', rdv: 'Un compte prêt : calendrier, pages, messages et automatisations déjà en place', other: 'Un compte d’agence vide, à structurer toi-même', otherOk: 'partial' },
      { step: 'Tu crées ta page de rendez-vous', rdv: 'Déjà faite : tu personnalises tes textes', other: 'À construire, ou un modèle à importer', otherOk: 'partial' },
      { step: 'Tu prépares tes rappels', rdv: '35 emails et SMS déjà rédigés, 11 automatisations branchées', other: 'À rédiger et à automatiser', otherOk: false },
      { step: 'Tu apprends à t’en servir', rdv: 'Démarrage rapide en vidéo, en français, centré sur ton activité', other: 'Documentation et tutoriels surtout en anglais', otherOk: 'partial' },
      { step: 'Tu bloques sur un réglage', rdv: 'Section Support dans ton compte : assistant IA 24 h/24, puis réponse humaine en français sous 48 h', other: 'Support de l’éditeur, en anglais', otherOk: 'partial' },
    ],
    rows: [
      { label: 'Pensé pour', rdv: 'Les indépendants, agences et TPE qui vivent de rendez-vous', other: 'Les agences marketing et leurs clients' },
      { label: 'Tarif', rdv: RDV_PRICE, other: 'Starter à 97 $ HT par mois, Unlimited à 297 $, Founder à 497 $' },
      { label: 'Facturation', rdv: 'En euros, TTC, par une entreprise française', other: 'En dollars, TVA en plus' },
      { label: 'Ce que tu reçois', rdv: 'Un compte prêt à l’emploi pour ton activité', other: 'Un compte d’agence, jusqu’à 3 comptes clients sur Starter' },
      { label: 'Tunnel de rendez-vous', rdv: 'Livré : pages, calendrier, 35 messages, 11 automatisations', other: 'À construire' },
      { label: 'Prise en main', rdv: 'Démarrage rapide en vidéo, en français, RDV Academy en option', other: 'Ressources de l’éditeur, surtout en anglais' },
      { label: 'Support', rdv: 'Section Support dans ton compte : assistant IA 24 h/24 et humain en français sous 48 h', other: 'Support de l’éditeur, en anglais' },
      { label: 'SMS, appels, IA', rdv: 'À l’usage', other: 'À l’usage' },
    ],
    otherBetter: [
      'Le mode agence : plusieurs comptes clients, et la revente de l’outil sous ta propre marque avec l’offre Founder.',
      'Une relation directe avec l’éditeur et son écosystème (marketplace, API avancée).',
      'Idéal si tu es à l’aise en anglais et que tu veux tout construire toi-même.',
    ],
    rdvBetter: [
      'Un système de rendez-vous déjà construit et testé : tu démarres en quelques heures, pas en quelques semaines.',
      'Un démarrage rapide en vidéo et un support en français, par quelqu’un qui connaît ton compte.',
      'Un prix en euros, TTC, sans mauvaise surprise de change.',
    ],
    verdict: {
      chooseOther: 'Choisis GoHighLevel si tu montes une agence, si tu veux gérer plusieurs comptes clients ou revendre l’outil, et si l’anglais ne te freine pas.',
      chooseRdv: 'Choisis RDV Maker si tu veux un outil tout-en-un pour ta propre activité, déjà réglé pour remplir ton agenda, en français, avec quelqu’un pour t’aider.',
    },
    faq: [
      { q: 'Je suis une agence, RDV Maker est-il fait pour moi ?', a: 'Si tu utilises l’outil pour ta propre agence, oui. Si tu veux gérer les comptes de tes clients, une offre d’agence est plus adaptée. Si tu veux être accompagné pour la mettre en place, la page Accompagnement est faite pour ça.' },
      { q: 'Est-ce que je paie plus cher ?', a: 'Non : 97 € TTC par mois chez RDV Maker, contre 97 $ hors taxes chez GoHighLevel pour l’offre Starter, avant TVA et frais de change. Avec le tunnel, le démarrage rapide et le support en plus.' },
      { q: 'Puis-je passer de l’un à l’autre ?', a: 'Oui. Tes contacts s’exportent en CSV et se réimportent en quelques minutes. Pour une reprise complète, la page Accompagnement est faite pour ça.' },
    ],
    sources: [
      { label: 'Page tarifs GoHighLevel', url: 'https://www.gohighlevel.com/pricing' },
    ],
  },
];
