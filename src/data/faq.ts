import { company, pricing } from '../config/site';


export const faqGeneral = [
  {
    q: 'Si j’ai des questions, y a-t-il quelqu’un avec qui échanger ?',
    a: `Oui, bien sûr. Ton compte RDV Maker a une section Support dédiée. Un assistant IA y répond à tes questions 24 h/24 et 7 j/7. Si tu as besoin de moi, tu remplis le formulaire de cette même section, et je te réponds sous ${company.responseTime}.`,
  },
  {
    q: 'Si l’outil ne me convient pas, comment me faire rembourser ?',
    a: `Un simple message depuis la section Support de ton compte suffit : tu es remboursé(e) sous 48 heures. Attention, cela ne s’applique que dans les ${pricing.refundDays} premiers jours suivant la création de ton compte. Au-delà, tu peux résilier ton abonnement à tout moment, sans remboursement, et tu gardes l’accès à l’outil jusqu’à la fin de la période payée.`,
  },
  {
    q: 'Puis-je intégrer RDV Maker avec mes autres outils ?',
    a: 'Oui. RDV Maker se connecte à des centaines d’applications, en intégration directe (Google Agenda, Outlook, Zoom, Stripe, Facebook, Instagram…) ou via Zapier. Et dans la plupart des cas, tu verras que RDV Maker remplace une bonne partie de tes outils actuels, pour une fraction de leur prix.',
  },
  {
    q: 'Comment sont traitées les données de mes clients ?',
    a: 'RDV Maker respecte les normes en vigueur sur la confidentialité et la protection des données (RGPD). Les données générées par ton entreprise t’appartiennent : nous ne les utilisons pas, et nous n’avons aucune interaction avec tes contacts. Nous n’y accédons que sur ta demande explicite, par exemple pour répondre à une demande de support.',
  },
  {
    q: 'Si je supprime mon compte, vais-je perdre mes données ?',
    a: 'Quand tu résilies, tes données deviennent inaccessibles. Mais avant de partir, tu peux télécharger tes contacts et clients en CSV, ou mettre ton compte en pause : nous gardons tout en attendant ton retour.',
  },
];

export const faqPricing = [
  {
    q: 'Comment fonctionne l’essai gratuit ?',
    a: `Tu as ${pricing.trialDays} jours pour tout tester, avec toutes les fonctionnalités. Ta carte bancaire est demandée à l’inscription mais rien n’est prélevé pendant l’essai. Si tu résilies avant la fin, tu ne paies rien ; sinon l’abonnement démarre automatiquement.`,
  },
  {
    q: 'Y a-t-il un engagement ?',
    a: 'Non. L’abonnement mensuel se résilie à tout moment depuis ton compte ; tu gardes l’accès jusqu’à la fin du mois payé.',
  },
  {
    q: 'Que se passe-t-il si je choisis l’annuel ?',
    a: `Tu paies ${pricing.yearly} € TTC pour 12 mois, soit deux mois offerts par rapport au mensuel, et tu reçois en plus la formation RDV Academy (valeur 297 €).`,
  },
  {
    q: 'Le prix augmente-t-il avec le nombre de contacts ou d’utilisateurs ?',
    a: 'Non. Les contacts et les utilisateurs sont illimités, le prix reste le même.',
  },
  {
    q: 'Puis-je me faire aider pour la mise en place ?',
    a: 'Oui. Le support, l’assistant IA et les tutoriels vidéo sont inclus. Si tu préfères que tout soit configuré pour toi, sur mesure, Geoffrey propose une <a href="/accompagnement/" class="font-medium text-brand-700 underline">mise en place personnalisée</a>.',
  },
  ...faqGeneral.slice(1, 2),
];
