import { media } from './media';

export type Feature = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  image?: string;
  imageAlt?: string;
  mock?: 'site' | 'phone' | 'ai';
  points: { title: string; text: string; icon?: string }[];
  example: { who: string; story: string };
  faq: { q: string; a: string }[];
  related: string[];
};

export const features: Feature[] = [
  {
    slug: 'intelligence-artificielle',
    name: 'Intelligence artificielle',
    short: 'Des agents IA qui répondent, qualifient et prennent rendez-vous pour toi.',
    icon: 'sparkles',
    metaTitle: 'Agents IA, agent vocal et assistant IA pour prendre des rendez-vous',
    metaDescription:
      "Un agent IA qui répond à tes prospects 24 h/24 et réserve dans ton agenda, un agent vocal qui décroche, un assistant qui rédige et résume. L'IA de RDV Maker, en français.",
    h1: 'Une IA qui répond à tes prospects, même quand tu es en rendez-vous.',
    intro: [
      'Un message arrive à 22 h 47, pendant que tu dors. Avant, il attendait le lendemain, et le prospect allait voir ailleurs.',
      'Avec RDV Maker, un agent IA lui répond tout de suite, en français, avec tes informations : il répond à ses questions, lui propose tes créneaux libres et inscrit le rendez-vous dans ton agenda.',
      'Et quand il faut un humain, il te passe la main, avec le résumé de la conversation.',
    ],
    mock: 'ai',
    points: [
      { title: 'Des agents IA sur tes messages', icon: 'chat', text: 'Sur le chat de ton site, Facebook, Instagram ou par SMS, un agent répond à tes prospects 24 h/24, pose les bonnes questions et réserve dans ton agenda. Tu choisis ce qu’il peut dire et quand il te passe la main.' },
      { title: 'Un agent vocal qui décroche', icon: 'phone', text: 'Avec un numéro dédié, l’agent vocal répond au téléphone quand tu ne peux pas, prend le rendez-vous et t’envoie le résumé de l’appel.' },
      { title: 'Un assistant à qui tu parles', icon: 'sparkles', text: 'Demande-lui en français : « quels rendez-vous j’ai demain ? », « résume ma conversation avec Julie ». Il cherche dans ton compte à ta place.' },
      { title: 'Ton site créé avec l’IA', icon: 'layout', text: 'Décris ton activité, le Studio IA te propose des pages complètes. Tu gardes la main sur chaque texte et chaque image.' },
      { title: 'La rédaction assistée', icon: 'send', text: 'Emails, SMS, publications, pages : donne ton idée, l’IA te propose un premier jet à ajuster à ta façon.' },
      { title: 'Des réponses à tes avis', icon: 'star', text: 'À chaque nouvel avis Google, l’IA te propose une réponse personnalisée. Tu valides en un clic.' },
    ],
    example: {
      who: 'Une consultante indépendante qui enchaîne les rendez-vous',
      story:
        'Entre deux missions clients, elle ne regarde ses messages que le soir. Son agent IA répond aux questions sur ses tarifs et ses horaires, propose un appel découverte et le réserve. Le soir, elle trouve trois rendez-vous dans son agenda et le résumé de chaque échange.',
    },
    faq: [
      { q: 'L’agent IA risque-t-il de dire n’importe quoi ?', a: 'Non, et tu gardes la main. L’agent s’appuie uniquement sur les informations que tu lui donnes : tes prestations, tes tarifs, tes horaires, tes réponses aux questions fréquentes. Pour démarrer en confiance, active le mode suggestif. L’IA prépare chaque réponse, et c’est toi qui la valides ou la modifies avant l’envoi. Quand ses réponses te conviennent, tu passes en mode automatique. Et dès qu’une question sort de son cadre, il te passe la main.' },
      { q: 'Mes prospects savent-ils qu’ils parlent à une IA ?', a: 'Tu le décides. Nous recommandons de le dire simplement dans le premier message : c’est plus honnête, et ça ne freine pas les réservations.' },
      { q: 'L’IA est-elle comprise dans l’abonnement ?', a: 'L’accès aux outils d’IA est inclus. Certaines utilisations, comme les messages traités par les agents ou les minutes de l’agent vocal, sont facturées à l’usage. Le support t’indique les tarifs en vigueur, et tu suis ta consommation dans ton compte.' },
      { q: 'Faut-il savoir configurer une IA ?', a: 'Non. Tu réponds à quelques questions sur ton activité, l’agent est prêt. Si tu préfères qu’on le construise pour toi, c’est l’objet de l’accompagnement.' },
    ],
    related: ['prise-de-rendez-vous', 'emails-sms-automatises', 'crm'],
  },
  {
    slug: 'prise-de-rendez-vous',
    name: 'Prise de rendez-vous',
    short: 'Ton agenda en ligne, rempli sans aller-retour de messages.',
    icon: 'calendar',
    metaTitle: 'Logiciel de prise de rendez-vous en ligne pour indépendants',
    metaDescription:
      "Une page de réservation à ton image, synchronisée avec ton agenda, avec rappels email et SMS automatiques. 95 % de présence aux rendez-vous. Essai gratuit 15 jours.",
    h1: 'Tes clients réservent seuls. Tu n’as plus qu’à te présenter.',
    intro: [
      'Fini les « tu es dispo mardi ? » qui durent trois jours.',
      'Tu partages un lien, ton prospect choisit son créneau parmi tes disponibilités réelles, et le rendez-vous s’inscrit dans ton agenda.',
      'Avant le jour J, des emails et des SMS le préparent et lui rappellent l’heure : c’est comme ça que nos utilisateurs atteignent 95 % de présence.',
    ],
    image: media.booking,
    imageAlt: 'Page de réservation RDV Maker avec calendrier et créneaux disponibles',
    points: [
      { title: 'Synchronisé avec ton agenda', icon: 'refresh', text: 'Connecte Google Agenda ou Outlook : un créneau déjà pris ailleurs n’est jamais proposé.' },
      { title: 'Tes règles, pas celles de l’outil', icon: 'sliders', text: 'Durée, temps de battement, délai minimum avant réservation, nombre de rendez-vous par jour : tu fixes le cadre une fois.' },
      { title: 'Rappels qui évitent les lapins', icon: 'bell', text: 'Confirmation immédiate, rappel la veille et le jour même, par email et SMS. Les messages sont déjà écrits, tu peux les adapter.' },
      { title: 'Paiement à la réservation', icon: 'card', text: 'Pour un rendez-vous payant, ton client règle au moment de réserver. Plus de rendez-vous fantômes.' },
      { title: 'Plusieurs calendriers', icon: 'calendar', text: 'Appel découverte, rendez-vous client, atelier : un calendrier par type de rendez-vous, chacun avec ses réglages.' },
      { title: 'Lien de visio automatique', icon: 'link', text: 'Zoom ou Google Meet : le lien est créé tout seul et envoyé avec la confirmation.' },
    ],
    example: {
      who: 'Une coach qui propose un appel découverte',
      story:
        'Elle met son lien de réservation dans sa bio Instagram et en signature d’email. Les prospects choisissent un créneau de 30 minutes, reçoivent un questionnaire et deux rappels. Elle arrive à l’appel en sachant déjà ce que veut la personne.',
    },
    faq: [
      { q: 'Est-ce que ça fonctionne avec mon Google Agenda ?', a: 'Oui. RDV Maker se synchronise avec Google Agenda et Outlook dans les deux sens : tes rendez-vous y apparaissent, et tes indisponibilités bloquent les créneaux.' },
      { q: 'Mes clients doivent-ils créer un compte pour réserver ?', a: 'Non. Ils choisissent un créneau et renseignent leurs coordonnées, c’est tout. Ils peuvent ensuite déplacer ou annuler depuis le lien reçu par email, selon les règles que tu as fixées.' },
      { q: 'Combien de rendez-vous puis-je recevoir ?', a: 'Autant que tu veux. Le tarif inclut des rendez-vous, des contacts et des utilisateurs illimités.' },
      { q: 'Puis-je faire payer le rendez-vous au moment de la réservation ?', a: 'Oui, en connectant ton compte de paiement. Le client règle en ligne et le rendez-vous n’est confirmé qu’une fois le paiement effectué.' },
    ],
    related: ['emails-sms-automatises', 'paiements-devis-contrats', 'crm'],
  },
  {
    slug: 'crm',
    name: 'CRM et suivi client',
    short: 'Chaque contact, chaque échange, au même endroit.',
    icon: 'users',
    metaTitle: 'CRM simple pour indépendants : suivi des prospects et clients',
    metaDescription:
      "Fiches contacts, pipeline de vente, tâches, notes et conversations centralisées (email, SMS, réseaux sociaux). Le CRM pensé pour les indépendants. Essai gratuit 15 jours.",
    h1: 'Tu sais toujours où en est chaque prospect.',
    intro: [
      'Un prospect t’écrit sur Instagram, un autre par email, un troisième réserve directement : sans outil, tu jongles entre cinq applications et tu en oublies.',
      'Dans RDV Maker, chaque personne a sa fiche avec tout son historique : rendez-vous, messages, paiements, notes et documents.',
      'Tu vois en un coup d’œil qui relancer, qui attend un devis et qui est devenu client.',
    ],
    image: media.crm,
    imageAlt: 'Fiche contact du CRM RDV Maker avec historique des échanges',
    points: [
      { title: 'Conversations centralisées', icon: 'inbox', text: 'Emails, SMS, messages Facebook et Instagram, chat de ton site : tu réponds à tout depuis une seule boîte de réception.' },
      { title: 'Pipeline visuel', icon: 'kanban', text: 'Fais glisser tes prospects d’une étape à l’autre (nouveau, rendez-vous pris, devis envoyé, client) et repère ceux qui stagnent.' },
      { title: 'Tâches et rappels', icon: 'clock', text: 'Note de rappeler quelqu’un dans deux semaines : RDV Maker te le rappelle au bon moment.' },
      { title: 'Notes et documents', icon: 'file', text: 'Comptes rendus de rendez-vous, contrats, fichiers partagés : tout est rangé dans la fiche du client.' },
      { title: 'Suivi de ton activité', icon: 'chart', text: 'Rendez-vous pris, taux de présence, chiffre encaissé : un tableau de bord te montre ce qui avance.' },
      { title: 'Champs et étiquettes sur mesure', icon: 'tag', text: 'Ajoute les informations qui comptent pour ton activité et classe tes contacts par étiquettes pour les retrouver en un clic.' },
    ],
    example: {
      who: 'Une consultante qui gère une vingtaine de prospects en parallèle',
      story:
        'Chaque demande arrive dans son pipeline. Après l’appel découverte, elle passe le contact en « proposition envoyée » ; s’il ne répond pas sous 5 jours, une relance part automatiquement et une tâche lui rappelle de l’appeler.',
    },
    faq: [
      { q: 'Puis-je importer mes contacts existants ?', a: 'Oui, par un simple fichier CSV (export de ton ancien outil, de ton tableur ou de ta boîte mail). Tu associes les colonnes et c’est importé.' },
      { q: 'Combien de contacts puis-je stocker ?', a: 'Autant que tu veux : les contacts sont illimités.' },
      { q: 'Mes données m’appartiennent-elles ?', a: 'Oui. Les données de ton entreprise t’appartiennent, nous ne les utilisons pas et n’avons aucune interaction avec tes contacts. Tu peux les exporter en CSV à tout moment.' },
      { q: 'Puis-je travailler à plusieurs ?', a: 'Oui, les utilisateurs sont illimités. Chaque membre de ton équipe a son propre accès.' },
    ],
    related: ['emails-sms-automatises', 'prise-de-rendez-vous', 'application-mobile'],
  },
  {
    slug: 'emails-sms-automatises',
    name: 'Emails et SMS automatisés',
    short: '35 messages déjà écrits, 11 automatisations déjà branchées.',
    icon: 'send',
    metaTitle: 'Emails et SMS automatiques pour tes rendez-vous et relances',
    metaDescription:
      "35 emails et messages pré-rédigés et 11 automatisations prêtes à l'emploi : confirmation, rappels, relances, newsletters. Ton suivi client tourne tout seul. Essai gratuit.",
    h1: 'Le suivi client qui tourne pendant que tu travailles.',
    intro: [
      'Confirmer un rendez-vous, rappeler l’heure, relancer un devis, remercier après une prestation : ces messages comptent, mais les écrire à la main prend des heures.',
      `Dans ton compte RDV Maker, 35 emails et messages sont déjà rédigés et 11 automatisations sont déjà branchées.`,
      'Tu personnalises le ton, tu actives, et tout part au bon moment.',
    ],
    image: media.workflow,
    imageAlt: 'Éditeur d’automatisations RDV Maker avec déclencheurs et actions',
    points: [
      { title: 'Prêt dès l’ouverture du compte', icon: 'zap', text: 'Confirmation de réservation, rappels, préparation au rendez-vous, relance des absents, demande d’avis : la séquence existe déjà.' },
      { title: 'Emails et SMS', icon: 'mail', text: 'Les SMS sont lus en quelques minutes : idéal pour les rappels. Les emails portent les contenus plus longs.' },
      { title: 'Automatisations sans code', icon: 'refresh', text: 'Un déclencheur (une réservation, un paiement, un formulaire) et des actions : tu construis tes propres scénarios en quelques clics.' },
      { title: 'Newsletters et campagnes', icon: 'megaphone', text: 'Envoie une actualité, une offre ou un rappel à toute ta liste ou à un segment précis.' },
      { title: 'Rédaction assistée par IA', icon: 'sparkles', text: 'Besoin d’un nouveau message ? L’IA intégrée te propose un premier jet à ajuster.' },
      { title: 'Statistiques d’envoi', icon: 'chart', text: 'Ouvertures, clics, réponses : tu vois ce qui marche et ce qui mérite d’être revu.' },
    ],
    example: {
      who: 'Un formateur qui remplit des sessions de groupe',
      story:
        'Chaque inscrit reçoit une confirmation, le programme trois jours avant, un SMS la veille et un email de remerciement avec un lien d’avis après la session. Il n’envoie plus rien à la main.',
    },
    faq: [
      { q: 'Dois-je savoir coder pour créer une automatisation ?', a: 'Non. Tout se fait par glisser-déposer, et les 11 automatisations fournies te servent de modèles.' },
      { q: 'Les SMS sont-ils inclus ?', a: 'L’envoi de SMS est intégré à RDV Maker. Les SMS sont facturés à l’usage, comme sur tous les outils du marché ; le support t’indique le tarif en vigueur.' },
      { q: 'Mes emails risquent-ils d’arriver en spam ?', a: 'Nous t’aidons à configurer ton nom de domaine d’envoi pour maximiser la délivrabilité. Le support t’accompagne pas à pas.' },
    ],
    related: ['prise-de-rendez-vous', 'crm', 'avis-clients'],
  },
  {
    slug: 'paiements-devis-contrats',
    name: 'Paiements, devis et contrats',
    short: 'Rendez-vous payants, devis et contrats signés en ligne.',
    icon: 'card',
    metaTitle: 'Rendez-vous payants, devis et contrats à signer en ligne',
    metaDescription:
      "Fais payer à la réservation, envoie des devis acceptés en ligne et des contrats à signer électroniquement, à partir de tes modèles. Essai gratuit 15 jours.",
    h1: 'Tu es payé d’avance, et tes accords sont signés.',
    intro: [
      'Un rendez-vous payé d’avance est un rendez-vous honoré.',
      'Avec RDV Maker, ton client règle au moment de réserver, accepte ton devis en ligne et signe ton contrat électroniquement, sans imprimer ni scanner.',
      'Tout s’ajoute à sa fiche : tu sais qui a payé, accepté et signé quoi.',
    ],
    image: media.payments,
    imageAlt: 'Document à signer en ligne dans RDV Maker',
    points: [
      { title: 'Rendez-vous payants', icon: 'card', text: 'Prestation, atelier, accompagnement : le client paie en réservant. Tu peux aussi demander un acompte.' },
      { title: 'Devis acceptés en ligne', icon: 'file', text: 'Envoie un devis professionnel : ton client le consulte et l’accepte en ligne, d’un clic.' },
      { title: 'Contrats à signature électronique', icon: 'pen', text: 'Ton client signe depuis son téléphone ou son ordinateur. Tu reçois le document signé, rangé dans sa fiche.' },
      { title: 'Modèles de contrats réutilisables', icon: 'clipboard', text: 'Un modèle par prestation ou par prestataire : les informations du client se remplissent toutes seules, tu adaptes en quelques minutes.' },
      { title: 'Liens de paiement', icon: 'link', text: 'Une offre à vendre rapidement ? Crée un lien de paiement et partage-le par email ou SMS.' },
      { title: 'Abonnements et paiements en plusieurs fois', icon: 'refresh', text: 'Encaisse un accompagnement en trois fois ou un abonnement mensuel, prélevé automatiquement.' },
    ],
    example: {
      who: 'Un prestataire qui travaille sur devis',
      story:
        'Après le rendez-vous, il envoie un devis depuis la fiche client. Le client l’accepte en ligne, signe le contrat tiré de son modèle et paie l’acompte. Tout est prêt avant même le début de la mission.',
    },
    faq: [
      { q: 'Quels moyens de paiement mes clients peuvent-ils utiliser ?', a: 'La carte bancaire, via le partenaire de paiement que tu connectes à ton compte : Stripe le plus souvent, ou PayPal. L’argent arrive directement sur ton compte chez ce partenaire.' },
      { q: 'RDV Maker prend-il une commission sur mes ventes ?', a: 'Non. L’argent ne transite jamais par RDV Maker : l’outil n’est que l’interface. Chaque paiement passe directement par Stripe, ou par le partenaire de paiement que tu as choisi, jusqu’à ton compte. Seuls les frais de ce partenaire s’appliquent.' },
      { q: 'La signature électronique a-t-elle une valeur ?', a: 'Chaque signature est horodatée et le document signé est conservé avec son historique. Pour un contrat à fort enjeu, vérifie avec ton conseil le niveau de signature adapté.' },
      { q: 'Puis-je faire mes factures avec RDV Maker ?', a: 'Pour la facturation électronique obligatoire, garde un logiciel agréé. RDV Maker s’occupe de tout ce qui vient avant : le rendez-vous, le devis, le contrat et le paiement.' },
    ],
    related: ['prise-de-rendez-vous', 'crm', 'emails-sms-automatises'],
  },
  {
    slug: 'avis-clients',
    name: 'Avis clients',
    short: 'Des avis 5 étoiles qui arrivent tout seuls.',
    icon: 'star',
    metaTitle: 'Avis Google et gestion de la réputation pour indépendants',
    metaDescription:
      "Demandes d'avis automatiques, avis Google et Facebook réunis, réponses rédigées par l'IA, QR code et widget pour ton site : la gestion de ta réputation dans RDV Maker.",
    h1: 'Des avis 5 étoiles, sans y penser.',
    intro: [
      'La plupart des clients contents ne laissent pas d’avis. Personne ne leur a demandé au bon moment.',
      'RDV Maker leur envoie la demande à la fin de chaque prestation, réunit tes avis Google et Facebook, et t’aide à répondre à chacun.',
      'Ta note monte, ta fiche remonte, et les prochains clients te trouvent plus facilement.',
    ],
    image: media.reviews,
    imageAlt: 'Tableau de bord de la réputation dans RDV Maker',
    points: [
      { title: 'Demandes d’avis automatiques', icon: 'send', text: 'Par email ou SMS, juste après le rendez-vous ou la fin de la mission, avec un lien direct : laisser un avis prend 30 secondes.' },
      { title: 'Google et Facebook réunis', icon: 'star', text: 'Tous tes avis arrivent au même endroit. Tu les lis et tu y réponds sans quitter RDV Maker.' },
      { title: 'Réponses rédigées par l’IA', icon: 'sparkles', text: 'L’IA propose une réponse personnalisée à chaque avis. Tu valides, ou tu la laisses répondre seule aux avis positifs.' },
      { title: 'Alerte à chaque nouvel avis', icon: 'bell', text: 'Un avis mitigé ? Tu es prévenu tout de suite, pour réagir avant qu’il ne s’installe.' },
      { title: 'QR code et lien d’avis', icon: 'link', text: 'Affiche ton QR code dans ton local, sur tes cartes ou tes devis : tes clients laissent leur avis sur place.' },
      { title: 'Widget pour ton site', icon: 'layout', text: 'Tes meilleurs avis s’affichent sur ton site et se mettent à jour tout seuls.' },
      { title: 'Tableau de bord de ta réputation', icon: 'chart', text: 'Note moyenne, nombre d’avis, taux de réponse, évolution : tu vois l’effet de tes efforts mois après mois.' },
      { title: 'Relance si pas d’avis', icon: 'clock', text: 'Le client n’a pas laissé d’avis ? Une relance douce part quelques jours plus tard, puis plus rien.' },
      { title: 'Demande en un clic', icon: 'zap', text: 'Depuis la fiche d’un client ou l’application mobile, envoie une demande d’avis à la main quand tu le sens.' },
    ],
    example: {
      who: 'Une agence de services locale',
      story:
        'Deux heures après chaque prestation, ses clients reçoivent un SMS de remerciement avec le lien vers sa fiche Google. L’IA prépare la réponse à chaque nouvel avis. L’équipe n’a plus besoin de penser à demander, ni à répondre.',
    },
    faq: [
      { q: 'Faut-il une fiche Google Business Profile ?', a: 'Oui, pour recevoir des avis Google. Si tu n’en as pas encore, le support t’explique comment la créer.' },
      { q: 'Puis-je choisir quels clients reçoivent la demande ?', a: 'Oui. Tu décides du déclencheur (fin de rendez-vous, paiement, étape du pipeline) et tu peux exclure certains contacts.' },
      { q: 'Puis-je répondre aux avis depuis RDV Maker ?', a: 'Oui, aux avis Google comme aux avis Facebook. Ta réponse est publiée directement sur la plateforme concernée.' },
      { q: 'L’IA répond-elle à ma place sans que je le sache ?', a: 'Seulement si tu le décides. Par défaut, elle te propose une réponse que tu valides. Tu peux aussi la laisser répondre seule aux avis positifs et garder la main sur les autres.' },
    ],
    related: ['emails-sms-automatises', 'reseaux-sociaux', 'crm'],
  },
  {
    slug: 'site-et-tunnels',
    name: 'Site et pages de vente',
    short: 'Ton site, tes landing pages et ton blog, sans développeur.',
    icon: 'layout',
    metaTitle: 'Créer son site et ses pages de vente sans coder',
    metaDescription:
      "Site web, landing pages, tunnels de vente et blog, reliés à ton agenda et à ton CRM. Des modèles prêts à personnaliser. Essai gratuit 15 jours.",
    h1: 'Une page qui présente ton offre et remplit ton agenda.',
    intro: [
      'Ton compte RDV Maker contient déjà des pages pour présenter ton offre et faire réserver un rendez-vous.',
      'Tu changes les textes et les photos, tu publies : ta page est en ligne le jour même.',
      'Et comme elle est reliée à ton agenda et à ton CRM, chaque visiteur intéressé devient un contact suivi.',
    ],
    mock: 'site',
    points: [
      { title: 'Modèles prêts à l’emploi', icon: 'layout', text: 'Pages de présentation, de réservation, de remerciement : la structure est faite, tu remplis.' },
      { title: 'Éditeur visuel', icon: 'pen', text: 'Tu déplaces les blocs à la souris. Aucun code, aucun développeur.' },
      { title: 'Formulaires et questionnaires', icon: 'clipboard', text: 'Qualifie tes prospects avant le rendez-vous avec quelques questions bien choisies.' },
      { title: 'Ton nom de domaine', icon: 'globe', text: 'Publie tes pages sur ton propre domaine pour une image professionnelle.' },
      { title: 'Blog et formations', icon: 'book', text: 'Publie des articles, héberge une formation en ligne ou anime une communauté, dans le même outil.' },
      { title: 'Pensé pour le mobile', icon: 'phone', text: 'Chaque page s’affiche correctement sur téléphone, sans aucun réglage de ta part.' },
    ],
    example: {
      who: 'Une indépendante qui lance une nouvelle offre',
      story:
        'Elle duplique la page modèle, adapte le titre, les bénéfices et les témoignages, puis connecte son calendrier découverte. Le soir même, elle partage le lien à sa liste email.',
    },
    faq: [
      { q: 'Puis-je remplacer mon site actuel ?', a: 'Oui, RDV Maker permet de créer un site complet. Tu peux aussi garder ton site et n’utiliser que les pages de réservation.' },
      { q: 'Les pages sont-elles adaptées au mobile ?', a: 'Oui, elles s’affichent correctement sur téléphone, et tu peux ajuster la version mobile dans l’éditeur.' },
    ],
    related: ['prise-de-rendez-vous', 'emails-sms-automatises', 'reseaux-sociaux'],
  },
  {
    slug: 'espace-de-formation',
    name: 'Espace de formation',
    short: 'Héberge tes formations en ligne, avec ta marque.',
    icon: 'book',
    metaTitle: 'Héberger et vendre ta formation en ligne, sans plateforme en plus',
    metaDescription:
      "Modules, vidéos, quiz, certificats et accès automatiques après paiement : ton espace de formation en ligne est inclus dans RDV Maker. Essai gratuit 15 jours.",
    h1: 'Ta formation en ligne, dans le même outil que tes clients.',
    intro: [
      'Tu vends un programme, un accompagnement ou une formation vidéo ? Plus besoin d’une plateforme de plus.',
      'Avec RDV Maker, tu crées ton espace de formation à ta marque : modules, vidéos, documents, quiz.',
      'Dès qu’un client paie, il reçoit son accès automatiquement. Tu suis sa progression depuis sa fiche.',
    ],
    points: [
      { title: 'Modules et leçons', icon: 'book', text: 'Organise ton programme en modules, avec des vidéos, des textes et des documents à télécharger.' },
      { title: 'Accès automatique après paiement', icon: 'zap', text: 'Ton client paie, son accès est créé et ses identifiants partent tout seuls. Aucune manipulation.' },
      { title: 'Ouverture progressive', icon: 'clock', text: 'Débloque les modules semaine après semaine pour que tes élèves avancent au bon rythme.' },
      { title: 'Quiz et certificats', icon: 'clipboard', text: 'Vérifie les acquis avec un quiz en fin de module, et remets un certificat à la fin du parcours.' },
      { title: 'Suivi de progression', icon: 'chart', text: 'Tu vois qui a commencé, qui avance et qui décroche, pour relancer au bon moment.' },
      { title: 'Ton espace à ta marque', icon: 'layout', text: 'Ton logo, tes couleurs, ton nom de domaine, et une application mobile pour tes élèves.' },
    ],
    example: {
      who: 'Une formatrice qui vend un programme en 6 semaines',
      story:
        'Ses élèves paient sur sa page de vente et reçoivent leur accès dans la minute. Un nouveau module s’ouvre chaque lundi, avec un email pour les prévenir. Ceux qui décrochent reçoivent un message d’encouragement.',
    },
    faq: [
      { q: 'Y a-t-il une limite d’élèves ou de formations ?', a: 'Non. Tu crées autant de formations que tu veux, et le nombre d’élèves n’est pas limité.' },
      { q: 'Où sont hébergées mes vidéos ?', a: 'Directement dans RDV Maker. Tu peux aussi intégrer des vidéos déjà hébergées ailleurs.' },
      { q: 'Mes élèves peuvent-ils suivre la formation sur leur téléphone ?', a: 'Oui, depuis leur navigateur ou depuis une application mobile dédiée aux élèves.' },
      { q: 'Puis-je vendre ma formation en plusieurs fois ?', a: 'Oui. Tu proposes un paiement unique, en plusieurs fois ou un abonnement, et l’accès suit automatiquement.' },
    ],
    related: ['communaute', 'site-et-tunnels', 'paiements-devis-contrats'],
  },
  {
    slug: 'communaute',
    name: 'Communauté',
    short: 'Rassemble tes clients et tes élèves dans ton propre espace.',
    icon: 'users',
    metaTitle: 'Créer ta communauté en ligne, sans dépendre de Facebook',
    metaDescription:
      "Un espace d'échange à ta marque pour tes clients et tes élèves : publications, discussions, événements en direct et accès réservés. Inclus dans RDV Maker.",
    h1: 'Ta communauté, chez toi, pas chez Facebook.',
    intro: [
      'Les groupes Facebook rendent tes échanges dépendants d’un algorithme, et tes membres y sont distraits.',
      'Avec RDV Maker, tu crées ton espace communautaire à ta marque : publications, discussions, événements en direct.',
      'Tu le relies à tes offres : un client qui achète rejoint automatiquement le bon groupe.',
    ],
    points: [
      { title: 'Publications et discussions', icon: 'chat', text: 'Partage une ressource, pose une question, réponds aux membres : tout se passe dans ton espace.' },
      { title: 'Canaux par thème', icon: 'layout', text: 'Organise les échanges en canaux : annonces, questions, réussites, présentations.' },
      { title: 'Événements en direct', icon: 'calendar', text: 'Programme tes lives et tes sessions de questions-réponses, avec rappel automatique aux membres.' },
      { title: 'Accès réservés', icon: 'shield', text: 'Un groupe gratuit pour attirer, un groupe privé pour tes clients : l’accès suit l’achat.' },
      { title: 'Lié à tes formations', icon: 'book', text: 'Tes élèves retrouvent leurs cours et leur groupe au même endroit.' },
      { title: 'Notifications et application', icon: 'bell', text: 'Tes membres sont prévenus des nouvelles publications, sur ordinateur comme sur mobile.' },
    ],
    example: {
      who: 'Un consultant qui anime un cercle de dirigeants',
      story:
        'Chaque membre rejoint le groupe privé dès son paiement. Le consultant y publie une ressource par semaine et anime un live mensuel. Les membres s’entraident entre deux sessions.',
    },
    faq: [
      { q: 'Combien de membres puis-je accueillir ?', a: 'Autant que tu veux. Le nombre de membres n’est pas limité.' },
      { q: 'Puis-je avoir plusieurs groupes ?', a: 'Oui : un groupe gratuit, un groupe par offre, un groupe par promotion. Tu gères les accès pour chacun.' },
      { q: 'Mes membres doivent-ils créer un compte ?', a: 'Ils reçoivent une invitation par email et créent leur accès en un clic.' },
    ],
    related: ['espace-de-formation', 'emails-sms-automatises', 'application-mobile'],
  },
  {
    slug: 'formulaires-et-quiz',
    name: 'Formulaires et quiz',
    short: 'Qualifie tes prospects avant même le premier échange.',
    icon: 'clipboard',
    metaTitle: 'Formulaires, questionnaires et quiz pour qualifier tes prospects',
    metaDescription:
      "Formulaires de contact, questionnaires de qualification et quiz : chaque réponse crée ou met à jour la fiche du contact et déclenche la bonne suite. Inclus dans RDV Maker.",
    h1: 'Tu sais qui est ton prospect avant de lui parler.',
    intro: [
      'Un rendez-vous avec quelqu’un qui n’est pas fait pour ton offre, c’est une heure perdue pour vous deux.',
      'Avec RDV Maker, tes formulaires et tes quiz posent les bonnes questions avant le rendez-vous.',
      'Chaque réponse arrive dans la fiche du contact et déclenche la suite : un rendez-vous, un email, une étape du pipeline.',
    ],
    points: [
      { title: 'Formulaires sur mesure', icon: 'clipboard', text: 'Contact, demande de devis, inscription : tu choisis les champs et tu les places où tu veux.' },
      { title: 'Questionnaires en plusieurs étapes', icon: 'sliders', text: 'Une question à la fois : tes prospects répondent plus volontiers, et tu en sais plus.' },
      { title: 'Quiz qui attirent', icon: 'sparkles', text: '« Quel est ton profil ? » : un quiz donne un résultat personnalisé et capte des contacts qualifiés.' },
      { title: 'Logique conditionnelle', icon: 'refresh', text: 'Les questions suivantes s’adaptent aux réponses précédentes.' },
      { title: 'Réponses dans la fiche', icon: 'users', text: 'Chaque réponse s’ajoute à la fiche du contact, prête à relire avant le rendez-vous.' },
      { title: 'Suite automatique', icon: 'zap', text: 'Selon les réponses : proposition de rendez-vous, email adapté, étiquette ou étape du pipeline.' },
    ],
    example: {
      who: 'Une agence qui reçoit beaucoup de demandes',
      story:
        'Son formulaire de devis demande le budget et le délai. Les demandes sérieuses reçoivent tout de suite un lien pour réserver un appel. Les autres reçoivent une ressource utile et restent dans la liste.',
    },
    faq: [
      { q: 'Puis-je intégrer un formulaire sur mon site actuel ?', a: 'Oui, avec un code à copier-coller, sur n’importe quel site.' },
      { q: 'Les réponses sont-elles conformes au RGPD ?', a: 'Tu ajoutes une case de consentement et un lien vers ta politique de confidentialité. Les données restent dans ton compte.' },
      { q: 'Y a-t-il une limite de réponses ?', a: 'Non, les réponses et les formulaires ne sont pas limités.' },
    ],
    related: ['crm', 'prise-de-rendez-vous', 'site-et-tunnels'],
  },
  {
    slug: 'reseaux-sociaux',
    name: 'Réseaux sociaux',
    short: 'Planifie tes posts et lance tes publicités depuis RDV Maker.',
    icon: 'megaphone',
    metaTitle: 'Planifier ses posts réseaux sociaux et ses publicités Meta',
    metaDescription:
      "Crée tes publications avec l'IA, planifie-les sur tes réseaux et lance tes publicités Facebook et Instagram vers ta page de réservation. Essai gratuit 15 jours.",
    h1: 'Communique régulièrement sans y passer tes soirées.',
    intro: [
      'Être visible demande de la régularité, et c’est souvent ce qui manque quand on gère tout seul.',
      'Avec RDV Maker, tu prépares tes publications à l’avance, avec l’aide de l’IA, et tu les programmes sur tes réseaux depuis un seul écran.',
      'Tu peux aussi créer et lancer tes publicités Facebook et Instagram qui renvoient vers ta page de réservation.',
    ],
    image: media.social,
    imageAlt: 'Planificateur de publications réseaux sociaux dans RDV Maker',
    points: [
      { title: 'Planification multi-réseaux', icon: 'calendar', text: 'Facebook, Instagram, LinkedIn, Google Business Profile : une publication, plusieurs réseaux.' },
      { title: 'Rédaction assistée par IA', icon: 'sparkles', text: 'Donne ton idée, l’IA te propose un texte à ajuster à ta façon.' },
      { title: 'Calendrier éditorial', icon: 'clipboard', text: 'Visualise ton mois de publications et repère les trous.' },
      { title: 'Publicités Meta', icon: 'megaphone', text: 'Crée et pilote tes campagnes Facebook et Instagram, reliées à tes pages et à ton CRM.' },
      { title: 'Messages privés réunis', icon: 'inbox', text: 'Les messages Facebook et Instagram arrivent dans ta boîte de réception RDV Maker, avec tes emails et tes SMS.' },
      { title: 'Statistiques de publication', icon: 'chart', text: 'Portée, interactions, meilleurs jours pour publier : tu vois ce que donnent tes posts.' },
    ],
    example: {
      who: 'Un coach qui veut publier 3 fois par semaine',
      story:
        'Le dimanche, il prépare ses 3 posts de la semaine avec l’IA, les programme sur Instagram et LinkedIn, et chaque post renvoie vers son lien de réservation.',
    },
    faq: [
      { q: 'Quels réseaux puis-je connecter ?', a: 'Facebook, Instagram, LinkedIn et Google Business Profile, entre autres. Le support t’indique la liste à jour.' },
      { q: 'Le budget publicitaire est-il inclus ?', a: 'Non, le budget de tes publicités est payé directement à Meta. RDV Maker te sert à les créer, les relier à tes pages et suivre les contacts obtenus.' },
    ],
    related: ['site-et-tunnels', 'avis-clients', 'crm'],
  },
  {
    slug: 'application-mobile',
    name: 'Application mobile',
    short: 'Tout RDV Maker, dans ta poche.',
    icon: 'phone',
    metaTitle: 'Application mobile RDV Maker : tout ton activité dans ta poche',
    metaDescription:
      "Agenda, conversations, fiches clients, pipeline, paiements et avis : toutes les possibilités de RDV Maker sur ton téléphone, avec l'application incluse dans ton abonnement.",
    h1: 'Tout RDV Maker, dans ta poche.',
    intro: [
      'Entre deux rendez-vous, dans le train, chez un client : tu n’as pas toujours ton ordinateur.',
      'L’application RDV Maker, incluse dans ton abonnement, te donne accès à tout : ton agenda, tes conversations, tes fiches clients, ton pipeline, tes paiements et tes avis.',
      'Tu réponds à un prospect dans la minute, au lieu de le laisser filer jusqu’au soir.',
    ],
    mock: 'phone',
    points: [
      { title: 'Ton agenda', icon: 'calendar', text: 'Tes rendez-vous du jour, une notification à chaque réservation, et les créneaux à bloquer en deux gestes.' },
      { title: 'Toutes tes conversations', icon: 'chat', text: 'Emails, SMS, Facebook, Instagram, chat du site : tu réponds à tout depuis ton téléphone.' },
      { title: 'Tes fiches clients', icon: 'users', text: 'L’historique complet d’un client juste avant de le voir : échanges, rendez-vous, notes, paiements.' },
      { title: 'Ton pipeline', icon: 'kanban', text: 'Fais avancer un prospect d’une étape après un appel, où que tu sois.' },
      { title: 'Paiements à la volée', icon: 'card', text: 'À la fin d’un rendez-vous, envoie un lien de paiement depuis ton téléphone.' },
      { title: 'Notifications en temps réel', icon: 'bell', text: 'Nouveau rendez-vous, nouveau message, paiement reçu, nouvel avis : tu es prévenu tout de suite.' },
    ],
    example: {
      who: 'Une indépendante toujours en déplacement',
      story:
        'Une notification lui signale une nouvelle réservation pendant qu’elle est chez un client. Elle envoie un petit message de bienvenue depuis son téléphone. Le prospect se sent pris en charge tout de suite.',
    },
    faq: [
      { q: 'L’application est-elle payante ?', a: 'Non, elle est incluse dans ton abonnement, sur iPhone comme sur Android.' },
      { q: 'Sur quels téléphones fonctionne-t-elle ?', a: 'Sur iPhone et sur Android. Le support t’envoie le lien de téléchargement à l’ouverture de ton compte.' },
      { q: 'Puis-je tout faire depuis l’application ?', a: 'Tout ce qui se fait au quotidien, oui : agenda, conversations, contacts, pipeline, paiements, avis. La création de tes pages et de tes automatisations reste plus confortable sur ordinateur.' },
      { q: 'Mon équipe peut-elle l’utiliser aussi ?', a: 'Oui. Chaque membre se connecte avec son propre accès et ne voit que ce que tu lui autorises.' },
    ],
    related: ['crm', 'prise-de-rendez-vous', 'emails-sms-automatises'],
  },
];

export const featureBySlug = (slug: string) => features.find((f) => f.slug === slug)!;

export const integrations = [
  'Google Agenda',
  'Outlook',
  'Zoom',
  'Google Meet',
  'Stripe',
  'Facebook',
  'Instagram',
  'LinkedIn',
  'Google Business Profile',
  'Zapier',
];
