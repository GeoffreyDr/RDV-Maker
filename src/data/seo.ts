/**
 * Balises meta optimisées, par chemin. Elles priment sur le titre et la description
 * passés à <Base>. Titre ≤ 60 caractères, description 120 à 160 caractères.
 */
export const seo: Record<string, { title?: string; description?: string }> = {
  '/': {
    title: 'RDV Maker : plus de rendez-vous, plus de clients',
    description: 'Prise de rendez-vous, CRM, rappels SMS, relances, paiements et avis Google dans un seul outil, déjà configuré. 97 € TTC par mois, essai gratuit 15 jours.',
  },
  '/a-propos/': { description: 'Qui est derrière RDV Maker : Geoffrey Drouhard, 8 ans de CRM et d’automatisation pour indépendants, agences et TPE. Mon parcours et pourquoi cet outil.' },
  '/demo/': {
    title: 'Réserve ta démo de RDV Maker : 30 min en visio',
    description: '30 minutes en visio avec le fondateur pour voir RDV Maker sur ton activité : rendez-vous, rappels, CRM, paiements et avis. Sans engagement.',
  },
  '/accompagnement/': {
    title: 'Mise en place sur mesure de ton système de rendez-vous',
    description: 'Je construis ton système RDV Maker avec toi : parcours client, pages, automatisations et formation. Pour être opérationnel vite, sans y passer tes soirées.',
  },
  '/blog/': {
    title: 'Blog RDV Maker : CRM, rendez-vous et automatisation',
    description: 'Guides concrets pour remplir ton agenda : CRM, prise de rendez-vous, relances, avis Google, automatisations et IA. Pour indépendants, agences et TPE.',
  },
  '/comparatif/': { description: 'RDV Maker face à Calendly, Brevo, HubSpot, Pipedrive, Systeme.io et d’autres : prix réels, fonctionnalités et pour qui choisir chaque outil.' },
  '/comparatif/rdv-maker-vs-calendly/': { description: 'RDV Maker ou Calendly : ce que tu obtiens pour 97 € face à un agenda à 10 €. Rappels SMS, CRM, relances, paiements : le comparatif honnête.' },
  '/comparatif/rdv-maker-vs-gohighlevel/': {
    title: 'RDV Maker ou GoHighLevel : prêt à l’emploi ou à construire',
    description: 'GoHighLevel est une plateforme pensée pour les agences. RDV Maker est un système prêt à remplir ton agenda, en français. Les différences et pour qui.',
  },
  '/comparatif/rdv-maker-et-sellsy/': {
    title: 'RDV Maker et Sellsy : facturation et rendez-vous',
    description: 'Garde Sellsy pour ta facturation et ajoute RDV Maker pour tes rendez-vous, rappels et relances. Comment les deux se complètent, prix à l’appui.',
  },
  '/comparatif/rdv-maker-et-axonaut/': { title: 'RDV Maker et Axonaut : gestion et rendez-vous' },
  '/comparatif/rdv-maker-vs-activecampaign/': { title: 'RDV Maker ou ActiveCampaign : prix fixe ou par contact' },
  '/comparatif/rdv-maker-vs-clickfunnels/': { title: 'RDV Maker ou ClickFunnels : même prix, autre logique' },
  '/comparatif/rdv-maker-vs-kajabi/': {
    title: 'RDV Maker ou Kajabi : formation et coaching',
    description: 'RDV Maker ou Kajabi pour vendre ta formation et ton coaching : fonctionnalités, prix en euros et pour qui choisir chaque outil. Le comparatif détaillé.',
  },
  '/comparatif/rdv-maker-vs-learnybox/': {
    title: 'RDV Maker ou Learnybox : formation ou rendez-vous ?',
    description: 'RDV Maker ou Learnybox : formation en ligne ou activité de rendez-vous ? Fonctionnalités, prix et profil idéal pour chaque outil, comparés sans détour.',
  },
  '/comparatif/rdv-maker-vs-mailchimp/': { title: 'RDV Maker ou Mailchimp : fini de payer chaque contact' },
  '/comparatif/rdv-maker-vs-systeme-io/': {
    title: 'RDV Maker ou Systeme.io : le comparatif',
    description: 'RDV Maker ou Systeme.io pour les métiers du rendez-vous : agenda, rappels SMS, CRM, tunnels et prix. Lequel choisir selon ton activité.',
  },
  '/fonctionnalites/': {
    title: 'Fonctionnalités RDV Maker : tout pour tes rendez-vous',
    description: 'Prise de rendez-vous, CRM, emails et SMS, paiements, avis, site, IA, formation, communauté : les 12 fonctionnalités de RDV Maker, reliées entre elles.',
  },
  '/fonctionnalites/application-mobile/': {
    title: 'Application mobile RDV Maker : tout dans ta poche',
    description: 'Rendez-vous, conversations, contacts, paiements et notifications : toute ton activité RDV Maker dans ta poche, sur iPhone et Android.',
  },
  '/fonctionnalites/avis-clients/': {
    title: 'Avis Google et réputation en ligne pour indépendants',
    description: 'Demande des avis Google automatiquement après chaque prestation, réponds depuis ton compte et suis ta réputation. Des avis 5 étoiles, sans y penser.',
  },
  '/fonctionnalites/communaute/': { title: 'Créer ta communauté en ligne, hors de Facebook' },
  '/fonctionnalites/crm/': {
    title: 'CRM simple pour indépendants et TPE',
    description: 'Un CRM relié à ton agenda et à tes messages : fiche client complète, pipeline, relances automatiques. Plus aucun prospect oublié. Essai gratuit 15 jours.',
  },
  '/fonctionnalites/emails-sms-automatises/': {
    title: 'Emails et SMS automatiques : rappels et relances',
    description: 'Confirmations, rappels de rendez-vous, relances et remerciements par email et SMS, déjà rédigés et automatisés. Moins d’absences, plus de clients.',
  },
  '/fonctionnalites/espace-de-formation/': { title: 'Héberger et vendre ta formation en ligne' },
  '/fonctionnalites/formulaires-et-quiz/': {
    title: 'Formulaires et quiz pour qualifier tes prospects',
    description: 'Formulaires, questionnaires et quiz qui remplissent la fiche du contact et déclenchent la bonne suite. Tu sais qui est ton prospect avant de lui parler.',
  },
  '/fonctionnalites/intelligence-artificielle/': {
    title: 'Agents IA et agent vocal pour prendre des rendez-vous',
    description: 'Des agents IA qui répondent à tes prospects, 24 h/24, sur ton site, tes messages et au téléphone, et réservent dans ton agenda. Tu gardes la main.',
  },
  '/fonctionnalites/paiements-devis-contrats/': { title: 'Rendez-vous payants, devis et contrats en ligne' },
  '/fonctionnalites/prise-de-rendez-vous/': {
    title: 'Logiciel de prise de rendez-vous en ligne',
    description: 'Ta page de réservation, tes types de rendez-vous, la synchronisation d’agenda, les rappels SMS et l’acompte : la prise de rendez-vous pour indépendants.',
  },
  '/fonctionnalites/reseaux-sociaux/': { title: 'Planifier tes posts réseaux sociaux' },
  '/pour-qui/': {
    title: 'Pour qui ? Coachs, consultants, formateurs',
    description: 'RDV Maker pour les coachs, consultants, formateurs, prestataires de services, agences et TPE : un parcours de rendez-vous adapté à chaque métier.',
  },
  '/pour-qui/coachs/': { title: 'Prise de rendez-vous et CRM pour coachs' },
  '/pour-qui/consultants/': {
    title: 'CRM et prise de rendez-vous pour consultants',
    description: 'Appels découverte, propositions, relances et contrats : RDV Maker pour les consultants indépendants qui veulent signer plus sans y passer leurs soirées.',
  },
  '/pour-qui/formateurs/': { title: 'Outil tout-en-un pour formateurs' },
  '/pour-qui/prestataires-de-services/': { title: 'Gestion clients pour prestataires de services' },
  '/rdv-academy/': {
    title: 'RDV Academy : la formation pour remplir ton agenda',
    description: 'RDV Academy : 14 modules pour remplir ton agenda, de ton offre à la publicité. 297 €, ou incluse avec l’abonnement annuel RDV Maker.',
  },
  '/ressources/': {
    title: 'Ressources RDV Maker : blog, formation, témoignages',
    description: 'Le blog, la formation RDV Academy, les témoignages clients, l’accompagnement sur mesure et le programme ambassadeur : tout pour bien démarrer.',
  },
  '/tarifs/': { description: 'RDV Maker coûte 97 € TTC par mois ou 970 € par an, contacts et utilisateurs illimités. Essai gratuit 15 jours, remboursé 30 jours.' },
  '/blog/automatisations-independant/': {
    title: '7 automatisations pour indépendants',
    description: 'Les 7 automatisations à mettre en place en priorité : rappels, relances, bienvenue, avis, absences, réactivation et notifications. Avec la méthode.',
  },
  '/blog/choisir-logiciel-prise-de-rendez-vous/': { title: 'Logiciel de rendez-vous : 10 critères pour choisir' },
  '/blog/crm-definition-independant/': { title: 'CRM : définition simple pour indépendants' },
  '/blog/obtenir-plus-avis-google/': {
    title: 'Obtenir plus d’avis Google : la méthode',
    description: 'Pourquoi tes clients satisfaits ne laissent pas d’avis, et la méthode en 5 étapes pour en obtenir plus, dans le respect des règles de Google.',
  },
  '/blog/outil-tout-en-un-ou-outils-separes/': {
    title: 'Outil tout-en-un ou outils séparés : le calcul',
    description: 'Combien coûte vraiment une pile d’outils séparés (agenda, emailing, CRM, tunnels, devis) face à un outil tout-en-un ? Le calcul, prix sourcés.',
  },
  '/blog/pipeline-commercial-suivi-prospects/': { title: 'Pipeline commercial : suivre tes prospects' },
  '/blog/rdv-maker-systeme-rendez-vous-cle-en-main/': { title: 'RDV Maker : le système de rendez-vous clé en main' },
  '/blog/reduire-rendez-vous-non-honores/': {
    title: 'Rendez-vous non honorés : 7 leviers pour les réduire',
    description: 'Pourquoi tes clients oublient leurs rendez-vous, et 7 leviers concrets pour l’éviter : rappels SMS et email, acompte, annulation, reprogrammation.',
  },
  '/blog/relancer-un-prospect-sans-etre-lourd/': { title: 'Relancer un prospect sans être lourd' },
  '/confidentialite/': { description: 'Politique de confidentialité de RDV Maker : données collectées, finalités, durées de conservation, destinataires et exercice de tes droits.' },
  '/cookies/': { description: 'Politique de cookies de RDV Maker : cookies utilisés, finalités, durées et comment gérer ton consentement à tout moment.' },
  '/mentions-legales/': { description: 'Mentions légales du site RDV Maker : éditeur Sinensis Consulting, directeur de publication, hébergement et propriété intellectuelle.' },
  '/blog/agent-ia-repondre-prospects/': { description: 'Ce qu’un agent IA fait pour ta prise de rendez-vous (répondre, qualifier, réserver), ses limites réelles, et comment le mettre en place sans perdre la main.' },
  '/blog/formulaire-de-qualification-prospects/': { description: 'Les questions à poser dans un formulaire de qualification pour préparer tes rendez-vous et orienter chaque prospect vers la bonne suite. Méthode et exemples.' },
  '/blog/rgpd-crm-independant/': { description: 'Consentement, prospection par email et SMS, durée de conservation, droits des personnes : l’essentiel du RGPD à appliquer dans ton CRM. Sources CNIL.' },
  '/blog/tunnel-de-vente-prestataire-de-services/': { description: 'La structure d’un tunnel de vente qui transforme les visiteurs en rendez-vous puis en clients, pour les prestataires de services. Étape par étape.' },
};
