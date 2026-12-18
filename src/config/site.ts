/**
 * ============================================================
 *  RDV MAKER — FICHIER DE CONFIGURATION UNIQUE
 * ============================================================
 *  Tout ce qui peut changer (liens, prix, contact, tracking,
 *  équipe, chiffres) se modifie ICI et nulle part ailleurs.
 *
 *  Les valeurs vides ('') sont à renseigner : la commande
 *  `npm run check:config` les liste après chaque build.
 *  Tant qu'un lien d'essai est vide, les boutons « Essai gratuit »
 *  renvoient vers la page /contact/ (le site reste fonctionnel).
 * ============================================================
 */

export const site = {
  name: 'RDV Maker',
  url: 'https://www.rdvmaker.io',
  locale: 'fr_FR',
  defaultDescription:
    "RDV Maker est l'outil tout-en-un des indépendants pour obtenir des rendez-vous clients : page de réservation, agenda, emails et SMS automatiques, CRM, paiements et avis clients. 15 jours d'essai gratuit.",
  defaultOgImage:
    'https://assets.cdn.filesafe.space/n5nSYUypF6UZqRYSDEwo/media/67614db57e621154eba7e8c7.jpeg',
};

/* ---------- LIENS (à compléter) ---------- */
export const links = {
  /** Essai gratuit : bon de commande en deux étapes, en pleine page, tunnel « Essai gratuit - Plan illimité »
   *  (produit « Professionnel », 97 €/mois ou 970 €/an, 15 jours d'essai, mis à jour le 16/12/2026).
   *  Servi par le relais du Worker après la bascule. */
  trial: 'https://www.rdvmaker.io/commencer-essai-gratuit-plan-illimite895395',
  /** Page de démonstration du site (remplace l'ancien tunnel /ta-demonstration-rdvmaker, redirigé en 301) */
  demo: '/demo/',
  /** Calendrier de réservation de la démo (intégré à la page Contact) */
  demoCalendar: 'https://link.rdvmaker.io/widget/booking/mo6NHUrUQvqCKzAGkxDg',
  /** Connexion à l'application */
  login: 'https://app.rdvmaker.io',
  /** Programme ambassadeur (tunnel GHL) */
  ambassador: 'https://www.rdvmaker.io/programme-ambassadeur',
  /** Calendrier du premier échange pour l'accompagnement sur mesure (intégré à la page Accompagnement) */
  servicesCalendar: 'https://link.rdvmaker.io/widget/booking/2Q25UNmS1fWgyCTPy2gW',
  /** Ancre de la page Accompagnement qui contient ce calendrier */
  servicesCall: '/accompagnement/#premier-echange',
  /** Lien discret (pied de page) vers le site de l'intégrateur, en échange du lien « Propulsé par RDV Maker » */
  partnerSite: 'https://gomaxlevel.fr',
  /** Profil Malt (avis clients de Geoffrey) */
  malt: 'https://www.malt.fr/profile/geoffreydrouhard',
  /** Bon de commande RDV Academy (page de tunnel, reste servie sur www.rdvmaker.io après la migration) */
  academyCheckout: 'https://www.rdvmaker.io/finalise-ton-inscription-4317-4689',
  /** Webhook ou formulaire GHL qui reçoit le formulaire de contact. À RENSEIGNER */
  /** Formulaire de contact GHL « Contact - site rdvmaker.io » (workflow du même nom : attribution à Geoffrey, notifications, tâche à 48 h). */
  contactFormId: 'xdxS8qCPkEChgaotdbEz',
  contactForm: 'https://link.rdvmaker.io/widget/form/xdxS8qCPkEChgaotdbEz',
  /** Fiche Google Business Profile (avis). À RENSEIGNER */
  googleReviews: 'https://maps.google.com/?cid=13948658890895576638',
};

/* ---------- TARIF ---------- */
export const pricing = {
  planName: 'RDV Maker',
  tagline: 'Tout inclus, sans option cachée.',
  monthly: 97, // € TTC / mois
  yearly: 970, // € TTC / an (2 mois offerts)
  currency: '€',
  taxLabel: 'TTC',
  trialDays: 15,
  /** Carte bancaire demandée à l'inscription à l'essai */
  cardRequired: true,
  refundDays: 30,
  includes: [
    'Contacts illimités',
    'Utilisateurs illimités',
    'Calendriers et pages de réservation personnalisables',
    'Tunnel prêt à l’emploi : landing pages, 35 emails et messages, 11 automatisations',
    'CRM, pipeline et conversations centralisées',
    'Emails et SMS marketing',
    'Rendez-vous payants, devis et contrats à signer en ligne',
    'Demandes d’avis clients automatiques',
    'Planification des posts réseaux sociaux',
    'Site web, pages de vente et blog',
    'Formations en ligne et communautés',
    'Rapports d’activité',
    'Session découverte offerte avec Geoffrey : tour de la plateforme en visio',
  ],
  extras: [
    'Assistant de support IA disponible 24 h/24, 7 j/7',
    'Section Support dans ton compte : réponse humaine sous 48 h',
    'Démarrage rapide : les vidéos de prise en main',
    'Agents IA, agent vocal et assistant IA intégrés',
    'Application mobile incluse',
  ],
  /** Bonus de l'abonnement annuel (en plus des 2 mois offerts) */
  annualBonus: 'La formation RDV Academy offerte (valeur 297 €)',
};

/* ---------- RDV ACADEMY ---------- */
export const academy = {
  price: 297,
  modules: 14,
  hours: '7 h',
  /** Vidéo de présentation (Wistia) */
  wistiaId: 'att9acligp',
  /** Mois d'abonnement offert avec la formation (mettre '' pour le retirer) */
  freeMonth: '1 mois de RDV Maker offert (valeur 97 €)',
};

/* ---------- CODE PROMO ---------- */
export const promo = {
  /** Laisser `active: false` tant qu'aucun code n'est en cours */
  active: false,
  code: '',
  label: '',
  /** Date de fin AAAA-MM-JJ : le bandeau disparaît automatiquement après */
  endsOn: '',
};

/* ---------- CONTACT / SOCIÉTÉ ---------- */
export const company = {
  legalName: 'Sinensis Consulting',
  capital: '1 500 €',
  rcs: 'R.C.S. Paris B 851 885 665',
  vat: 'FR44851885665',
  address: '15 rue des Halles, 75001 Paris',
  addressStreet: '15 rue des Halles',
  addressCity: 'Paris',
  addressZip: '75001',
  email: 'contact@rdvmaker.io',
  phone: '06 44 60 58 94',
  phoneIntl: '+33644605894',
  hours: 'Du lundi au vendredi, de 9\u00a0h à 18\u00a0h',
  responseTime: '48 heures',
  /** Le support client passe UNIQUEMENT par la section Support du compte RDV Maker (formulaire), jamais par email. */
  supportChannel: 'la section Support de ton compte RDV Maker',
  director: 'Geoffrey Drouhard',
  /** Hébergeur du NOUVEAU site (mentions légales). À RENSEIGNER au déploiement */
  host: {
    name: 'IONOS SARL',
    address: '7 place de la Gare, BP 70109, 57201 Sarreguemines Cedex',
    phone: '09 70 80 89 11',
  },
  /** Réseau de diffusion du nouveau site (Worker Cloudflare) */
  cdn: 'Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis',
};

/* ---------- TRACKING (chargé seulement après consentement) ---------- */
export const tracking = {
  ga4: 'G-SQ0EY5CWHC',
  metaPixel: '618675386886214',
};

/* ---------- CHIFFRES DE PREUVE (n'en ajouter aucun qui ne soit vérifié) ---------- */
export const proof = {
  activeAccounts: '100+',
  maltMissions: '35+',
  maltRating: '4,9/5',
  crmYears: 9,
  translatedLabels: '6 000+',
  appointments: '1 750',
  attendance: '95 %',
  features: '55+',
  templates: 35,
  automations: 11,
};

/* ---------- VIDÉO DE PRÉSENTATION ---------- */
export const video = {
  wistiaId: '03knjufe5c',
  title: 'Présentation de RDV Maker',
  duration: '1:52',
};

/* ---------- Helpers ---------- */
export const trialHref = () => links.trial || '/contact/';
export const isPromoLive = () =>
  promo.active && (!promo.endsOn || new Date(promo.endsOn + 'T23:59:59') >= new Date());
export const euro = (n: number) =>
  n.toLocaleString('fr-FR', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }) + ' €';
