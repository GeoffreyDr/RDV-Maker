/** Programme RDV Academy (source : page de la formation, déc. 2026). */
export const situations = [
  { t: 'Ton agenda est trop vide', d: 'Tu as une belle expertise, mais pas assez de rendez-vous pour en vivre sereinement.' },
  { t: 'Tu perds des clients en route', d: 'Oublis, absences, prospects qui ne rappellent pas : tes rendez-vous fuient.' },
  { t: 'Tu pars de zéro', d: 'Jamais utilisé d’outil en ligne, jamais fait de marketing ? On avance pas à pas, sans jargon.' },
  { t: 'Tu veux être autonome', d: 'Tu préfères comprendre et maîtriser ton système plutôt que dépendre de quelqu’un.' },
];
export const pillars = [
  { n: 'L’offre', icon: 'sparkles', d: 'Une offre claire, pensée pour ta cible.', r: 'Tes prospects comprennent tout de suite ce que tu proposes.' },
  { n: 'La page', icon: 'layout', d: 'Une page de rendez-vous qui convertit, faite avec l’éditeur IA.', r: 'Tes visiteurs deviennent des rendez-vous.' },
  { n: 'Les automatisations', icon: 'zap', d: 'Confirmations, rappels et relances qui partent seuls.', r: 'Moins d’absences, plus aucun oubli.' },
  { n: 'La publicité', icon: 'megaphone', d: 'Des publicités Facebook et Instagram pour remplir ton agenda de façon prévisible.', r: 'Un flux régulier de nouveaux prospects.' },
];
export const program = [
  { step: 'Préparer', sub: 'Ton état d’esprit et ton offre : les fondations.', modules: [
    { n: 'Intro', t: 'Bien démarrer', d: 'Qui je suis, ce qu’on va construire ensemble et comment obtenir de l’aide.', m: 20 },
    { n: '01', t: 'Adopter le bon état d’esprit', d: 'Les 10 principes pour aller au bout en 14 jours, sans viser la perfection.', m: 35 },
    { n: '02', t: 'Créer une offre qui donne envie', d: 'La formule d’une offre qui fait réserver, des exemples décortiqués, puis la tienne.', m: 31 },
    { n: '03', t: 'Comprendre le parcours qui fait réserver', d: 'Les 4 étapes qui transforment un visiteur en rendez-vous.', m: 4 },
  ] },
  { step: 'Construire', sub: 'Ton compte, ta page et tes automatisations.', modules: [
    { n: '04', t: 'Découvrir ton outil', d: 'Le tour de RDV Maker : tout est déjà préinstallé pour toi.', m: 20 },
    { n: '05', t: 'Configurer ton compte', d: 'Profil, notifications, Google, Facebook, ton nom de domaine et ton email pro.', m: 35 },
    { n: '06', t: 'Créer ta page de rendez-vous', d: 'Ton calendrier, ta page faite avec l’éditeur IA et ta vidéo de présentation.', m: 48 },
    { n: '07', t: 'Automatiser confirmations et relances', d: 'Les automatisations prêtes à l’emploi, et tes emails et SMS personnalisés.', m: 38 },
  ] },
  { step: 'Attirer', sub: 'Tes publicités, pour remplir ton agenda.', modules: [
    { n: '08', t: 'Créer des publicités qui attirent', d: 'Ton budget, les règles d’or, des visuels et des textes qui donnent envie de cliquer.', m: 52 },
    { n: '09', t: 'Lancer tes publicités', d: 'Le gestionnaire de publicités, le pixel installé sans bug, et le lancement pas à pas.', m: 57 },
    { n: '10', t: 'Améliorer tes résultats', d: 'Ce que personne n’enseigne : lire les bons chiffres, corriger ce qui bloque, comparer deux versions de ta page.', m: 65, unique: true },
  ] },
  { step: 'Aller plus loin', sub: 'Pour gagner plus et passer à l’étape suivante.', modules: [
    { n: '11', t: 'Gagner de l’argent en recommandant', d: 'Le programme d’affiliation, pour être payé quand tu recommandes la formation.', m: 8 },
    { n: '12', t: 'Passer au niveau supérieur', d: 'Les fonctionnalités avancées de RDV Maker pour vendre ta formation et lancer ton affiliation.', m: 20 },
    { n: 'Bonus', t: 'Ma boîte à outils', d: 'Mon top des outils, testés et expérimentés pour toi.', m: 0 },
  ] },
];
export const living = [
  { t: 'Des vidéos courtes', d: 'La plupart durent quelques minutes. Tu avances même avec un agenda chargé.' },
  { t: 'Quiz et « à retenir »', d: 'Chaque section se termine par l’essentiel à retenir, pour ancrer ce que tu apprends.' },
  { t: 'Des pauses qui font du bien', d: 'Des moments pour souffler et repartir avec de l’énergie. Apprendre peut être agréable.' },
  { t: 'À ton rythme', d: 'Objectif conseillé : 14 jours, un peu chaque jour. Mais c’est toi qui décides.' },
  { t: 'Tu sautes ce que tu as déjà', d: 'Tu as déjà une page que tu veux garder ? Passe directement à la suite.' },
  { t: 'De l’aide quand tu bloques', d: 'Tu peux faire revoir ton tunnel et réserver un créneau d’accompagnement.' },
];
export const academyFaq = [
  { q: 'Je débute complètement. C’est pour moi ?', a: 'Oui. Le parcours complet ne suppose aucun prérequis : chaque notion est expliquée, montrée, puis mise en pratique dans ton propre compte, sans jargon.' },
  { q: 'J’ai déjà de bonnes bases. Je vais perdre mon temps ?', a: 'Non : le Fast Pass, inclus sans supplément, te fait suivre un parcours resserré sur l’essentiel. Ce qu’il faut faire, dans quel ordre, sans les explications que tu connais déjà.' },
  { q: 'Combien de temps faut-il pour la suivre ?', a: 'Environ 7 heures de vidéos. L’objectif conseillé est de 14 jours, un peu chaque jour, mais tu avances à ton rythme.' },
  { q: 'Je peux sauter des parties ?', a: 'Oui. Si tu as déjà une offre claire ou une page que tu veux garder, tu passes directement à l’étape suivante.' },
  { q: 'J’ai besoin d’un compte RDV Maker ?', a: 'La formation s’appuie sur RDV Maker, où tout est déjà préinstallé. Un mois d’abonnement est offert avec la formation, et la formation est elle-même offerte avec l’abonnement annuel.' },
  { q: 'Et le budget publicité ?', a: 'Il n’est pas inclus : il se paie directement à Meta (Facebook et Instagram). La formation t’indique le budget minimum à prévoir et comment l’utiliser au mieux.' },
  { q: 'Et si je bloque en cours de route ?', a: 'Tu peux faire revoir ton tunnel de rendez-vous et réserver un créneau d’accompagnement. Le support RDV Maker reste aussi à ta disposition pour toutes les questions sur l’outil.' },
  { q: 'L’accès est-il vraiment à vie ?', a: 'Oui : un paiement unique, un accès à vie, et les mises à jour de la formation incluses.' },
  { q: 'Et si je préfère qu’on le fasse pour moi ?', a: 'C’est possible : avec la <a href="/accompagnement/" class="font-medium text-brand-700 underline">mise en place sur mesure</a>, Geoffrey construit tout ton système à ta place.' },
];
export const guarantee = [
  { t: 'Tu appliques la méthode', d: 'Tu suis les modules et tu mets en place chaque étape dans ton compte, avec ta campagne diffusée 30 jours au budget minimum recommandé.' },
  { t: 'On fait le point ensemble', d: 'Ton agenda ne se remplit pas ? On regarde en visio ce qui bloque, et je t’accompagne pendant 30 jours jusqu’à ce que ça fonctionne.' },
  { t: 'Toujours rien ? Remboursé.', d: 'Si malgré tout ton agenda reste vide, je te rembourse la formation sous 14 jours.' },
];
