/** Compléments des pages fonctionnalités : mise en route en 3 étapes et avant/après. */
type Extra = { how: { t: string; d: string }[]; ba: { t: string; before: string; after: string }[]; stat?: { v: string; l: string } };

export const featureExtras: Record<string, Extra> = {
  'prise-de-rendez-vous': {
    how: [
      { t: 'Tu fixes tes règles', d: 'Tes horaires, la durée de chaque rendez-vous, les pauses entre deux créneaux. Tu connectes ton agenda personnel.' },
      { t: 'Tu partages ton lien', d: 'Sur ton site, dans ta bio, en signature d’email ou dans une publicité. La page de réservation est déjà prête.' },
      { t: 'RDV Maker fait le reste', d: 'Confirmation, rappels, lien de visio, fiche contact créée : tu n’as plus qu’à te présenter.' },
    ],
    ba: [
      { t: 'Caler un créneau', before: 'Cinq messages pour trouver une date qui convient à tout le monde.', after: 'Ton client réserve en trente secondes, à l’heure qui lui va.' },
      { t: 'Les absences', before: 'Des clients qui oublient, et une heure de perdue à chaque fois.', after: 'Rappels par email et SMS : 95 % de présence en moyenne chez nos utilisateurs.' },
      { t: 'Ton agenda', before: 'Des doubles réservations et des trous dans ta journée.', after: 'Un seul agenda à jour, synchronisé avec ton téléphone.' },
    ],
    stat: { v: '95 %', l: 'de présence aux rendez-vous chez nos utilisateurs' },
  },
  crm: {
    how: [
      { t: 'Tes contacts arrivent seuls', d: 'Chaque réservation, formulaire ou message crée ou met à jour une fiche, avec sa source.' },
      { t: 'Tu les fais avancer', d: 'Un glisser-déposer pour changer d’étape. Les tâches et rappels te disent qui relancer aujourd’hui.' },
      { t: 'Tu pilotes', d: 'Le tableau de bord te montre ce qui avance, ce qui coince, et d’où viennent tes clients.' },
    ],
    ba: [
      { t: 'Tes prospects', before: 'Éparpillés entre ta boîte mail, ton téléphone et un tableur.', after: 'Chaque contact a sa fiche, son étape et sa prochaine action.' },
      { t: 'Tes messages', before: 'Cinq applications ouvertes pour répondre à tout le monde.', after: 'Une seule boîte de réception pour les emails, SMS et réseaux sociaux.' },
      { t: 'Tes relances', before: 'Tu relances quand tu y penses, c’est-à-dire rarement.', after: 'Le système te rappelle qui relancer, ou relance pour toi.' },
    ],
  },
  'emails-sms-automatises': {
    how: [
      { t: 'Tu choisis un scénario', d: 'Les 11 automatisations fournies couvrent les cas les plus courants : réservation, rappel, absence, relance, avis.' },
      { t: 'Tu adaptes les messages', d: 'Les 35 emails et messages sont déjà rédigés. Tu y mets ton ton et ton prénom, l’IA peut t’aider.' },
      { t: 'Tu actives', d: 'Les messages partent au bon moment, pour chaque contact, sans que tu y penses.' },
    ],
    ba: [
      { t: 'Ton suivi client', before: 'Des emails écrits un par un, le soir, quand il reste du temps.', after: 'Une séquence qui part toute seule, au bon moment.' },
      { t: 'Tes prospects silencieux', before: 'Ceux qui ne répondent pas finissent oubliés.', after: 'Ils reçoivent des relances espacées jusqu’à ce qu’ils se décident.' },
      { t: 'Ta newsletter', before: 'Un outil d’emailing de plus, avec sa propre liste à tenir à jour.', after: 'Tes campagnes partent depuis la même base que tes rendez-vous.' },
    ],
    stat: { v: '35 + 11', l: 'emails et messages rédigés, automatisations branchées' },
  },
  'paiements-devis-contrats': {
    how: [
      { t: 'Tu connectes Stripe', d: 'Une seule fois, en quelques minutes. L’argent arrive directement sur ton compte.' },
      { t: 'Tu prépares tes modèles', d: 'Un devis type, un contrat par prestation : les infos du client se remplissent toutes seules.' },
      { t: 'Ton client paie et signe', d: 'Il réserve, accepte, signe en ligne. Tout s’ajoute à sa fiche.' },
    ],
    ba: [
      { t: 'Les rendez-vous payants', before: 'Des réservations non honorées, et du temps perdu.', after: 'Le client paie en réservant : il vient.' },
      { t: 'Tes devis', before: 'Un document Word, un PDF, un email, puis l’attente.', after: 'Un devis en ligne que ton client accepte d’un clic.' },
      { t: 'Tes contrats', before: 'Imprimer, signer, scanner, renvoyer, relancer.', after: 'Un modèle rempli tout seul, signé en ligne en deux minutes.' },
    ],
  },
  'avis-clients': {
    how: [
      { t: 'Tu connectes ta fiche Google', d: 'Tes avis remontent dans RDV Maker, et tu peux y répondre directement.' },
      { t: 'Tu choisis le bon moment', d: 'Après un rendez-vous, un paiement ou la fin d’une mission : c’est toi qui décides du déclencheur.' },
      { t: 'Les demandes partent seules', d: 'Un message court, avec le lien direct vers ta fiche. Laisser un avis prend 30 secondes.' },
    ],
    ba: [
      { t: 'Tes avis Google', before: 'Des clients contents, mais une fiche presque vide.', after: 'Une demande envoyée à chaque client, au bon moment.' },
      { t: 'Ta visibilité', before: 'Tes concurrents mieux notés passent devant toi.', after: 'Ta note et ton nombre d’avis progressent, ta fiche remonte.' },
      { t: 'Un avis mitigé', before: 'Tu le découvres trois semaines plus tard, et il reste sans réponse.', after: 'Tu es prévenu tout de suite, et l’IA te propose une réponse posée.' },
    ],
  },
  'site-et-tunnels': {
    how: [
      { t: 'Tu pars d’un modèle', d: 'Les pages de présentation, de réservation et de remerciement existent déjà dans ton compte.' },
      { t: 'Tu personnalises', d: 'Tes textes, tes photos, tes couleurs, à la souris. L’éditeur IA peut te proposer une première version.' },
      { t: 'Tu publies', d: 'Sur ton propre nom de domaine. Chaque visiteur intéressé devient un contact suivi.' },
    ],
    ba: [
      { t: 'Ta page de présentation', before: 'Des semaines à monter un site, ou un développeur à payer.', after: 'Une page en ligne le jour même, reliée à ton agenda.' },
      { t: 'Tes outils', before: 'Un site, un formulaire et un agenda qui ne se parlent pas.', after: 'Une page, un formulaire et un agenda reliés à ton CRM.' },
      { t: 'Un texte à modifier', before: 'Un message au développeur, puis une semaine d’attente.', after: 'Tu changes le texte toi-même, en deux minutes.' },
    ],
  },
  'espace-de-formation': {
    how: [
      { t: 'Tu crées tes modules', d: 'Tu ajoutes tes vidéos, tes textes et tes documents, leçon par leçon.' },
      { t: 'Tu relies ton offre', d: 'Ta page de vente et ton paiement ouvrent l’accès automatiquement.' },
      { t: 'Tes élèves avancent', d: 'Ils suivent les leçons à leur rythme, tu suis leur progression.' },
    ],
    ba: [
      { t: 'Tes accès', before: 'Tu crées chaque compte à la main après le paiement.', after: 'L’accès part tout seul, dans la minute.' },
      { t: 'Tes outils', before: 'Une plateforme de cours, un outil de paiement, un outil d’emailing.', after: 'Tout est relié dans RDV Maker.' },
      { t: 'Tes élèves', before: 'Tu ne sais pas qui suit vraiment la formation.', after: 'Tu vois qui avance, et tu relances ceux qui décrochent.' },
    ],
  },
  'communaute': {
    how: [
      { t: 'Tu crées ton espace', d: 'Ton nom, ton logo, tes canaux : annonces, questions, réussites.' },
      { t: 'Tu relies tes offres', d: 'Chaque achat ouvre l’accès au bon groupe, automatiquement.' },
      { t: 'Tu animes', d: 'Publications, lives, questions-réponses : tes membres échangent entre eux.' },
    ],
    ba: [
      { t: 'Ta visibilité', before: 'L’algorithme de Facebook décide qui voit tes messages.', after: 'Tous tes membres sont prévenus.' },
      { t: 'Tes accès', before: 'Tu acceptes les demandes une par une.', after: 'L’accès suit l’achat, sans intervention.' },
      { t: 'Ton contenu', before: 'Des posts perdus dans un fil sans fin.', after: 'Des canaux rangés par thème, faciles à retrouver.' },
    ],
  },
  'formulaires-et-quiz': {
    how: [
      { t: 'Tu choisis tes questions', d: 'Champs, étapes, conditions : tu construis ton formulaire en quelques minutes.' },
      { t: 'Tu le partages', d: 'Sur ta page, sur ton site actuel, dans un email ou un post.' },
      { t: 'RDV Maker trie pour toi', d: 'Chaque réponse remplit la fiche du contact et déclenche la bonne suite.' },
    ],
    ba: [
      { t: 'Tes rendez-vous', before: 'Des appels avec des prospects qui ne sont pas faits pour ton offre.', after: 'Tu ne parles qu’aux prospects qualifiés.' },
      { t: 'Tes informations', before: 'Les réponses dispersées dans ta boîte mail.', after: 'Tout est dans la fiche du contact.' },
      { t: 'Ta liste', before: 'Un simple formulaire « inscris-toi ».', after: 'Un quiz qui donne envie de répondre et de te contacter.' },
    ],
  },
  'reseaux-sociaux': {
    how: [
      { t: 'Tu connectes tes comptes', d: 'Facebook, Instagram, LinkedIn, Google Business Profile : une fois pour toutes.' },
      { t: 'Tu prépares tes posts', d: 'Seul(e) ou avec l’IA, tu prépares la semaine ou le mois en une fois.' },
      { t: 'Ils sont publiés seuls', d: 'Chaque post part à l’heure prévue, avec le lien vers ta page de réservation.' },
    ],
    ba: [
      { t: 'Ta régularité', before: 'Tu publies quand tu as le temps, donc pas souvent.', after: 'Un calendrier éditorial préparé à l’avance.' },
      { t: 'Tes publicités', before: 'Des campagnes lancées à part, sans savoir lesquelles rapportent.', after: 'Des publicités reliées à tes pages et à ton CRM : tu vois ce qui convertit.' },
      { t: 'Tes messages privés', before: 'Tu jongles entre trois applications pour répondre.', after: 'Facebook et Instagram arrivent dans la même boîte que tes emails et tes SMS.' },
    ],
  },
  'intelligence-artificielle': {
    how: [
      { t: 'Tu présentes ton activité', d: 'Tes prestations, tes tarifs, tes horaires et les questions qu’on te pose le plus.' },
      { t: 'Tu fixes le cadre', d: 'Ce que l’agent peut dire, les rendez-vous qu’il peut réserver, quand il doit te passer la main.' },
      { t: 'Il répond à ta place', d: 'Jour et nuit, il répond, qualifie et réserve. Tu relis les conversations quand tu veux.' },
    ],
    ba: [
      { t: 'Un message le soir', before: 'Il attend le lendemain matin, le prospect a déjà réservé ailleurs.', after: 'Une réponse en quelques secondes et un rendez-vous dans ton agenda.' },
      { t: 'Le téléphone en rendez-vous', before: 'Un appel manqué, un prospect qui ne rappelle pas.', after: 'L’agent vocal décroche, prend le rendez-vous et t’envoie le résumé.' },
      { t: 'Un avis Google à traiter', before: 'Il reste sans réponse, faute de temps.', after: 'L’IA te propose une réponse personnalisée, tu valides en un clic.' },
    ],
  },
  'application-mobile': {
    how: [
      { t: 'Tu installes l’application', d: 'Sur iPhone ou Android, avec tes identifiants RDV Maker.' },
      { t: 'Tu actives les notifications', d: 'Nouvelle réservation, nouveau message, nouveau paiement : tu es prévenu(e) tout de suite.' },
      { t: 'Tu réponds où que tu sois', d: 'Agenda, messages et fiches clients sont à portée de pouce.' },
    ],
    ba: [
      { t: 'Tes réponses', before: 'Un prospect qui attend jusqu’au soir, et qui part ailleurs.', after: 'Une réponse dans la minute, depuis ton téléphone.' },
      { t: 'Tes rendez-vous', before: 'Tu ouvres ton ordinateur pour vérifier ta journée.', after: 'Ton agenda du jour s’affiche en un coup d’œil.' },
      { t: 'Un paiement reçu', before: 'Tu le vois en ouvrant ton ordinateur le soir.', after: 'Une notification sur ton téléphone, au moment où ton client paie.' },
    ],
  },
};
