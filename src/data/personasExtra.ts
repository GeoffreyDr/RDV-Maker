/** Une semaine type avec RDV Maker, par métier (scénarios illustratifs). */
export const weeks: Record<string, { when: string; what: string }[]> = {
  coachs: [
    { when: 'Lundi, 7 h 30', what: 'Pendant que tu prends ton café, deux appels découverte ont été réservés depuis ta bio Instagram. Chaque prospect a déjà répondu à ton questionnaire.' },
    { when: 'Mardi', what: 'Ton post de la semaine part tout seul sur Instagram et LinkedIn, avec le lien de réservation.' },
    { when: 'Mercredi', what: 'Un client oublie son rendez-vous ? Il reçoit automatiquement un lien pour en réserver une autre.' },
    { when: 'Vendredi', what: 'Fin d’accompagnement pour une cliente : la demande d’avis Google part, et le programme suivant lui est proposé.' },
  ],
  consultants: [
    { when: 'Lundi', what: 'Trois demandes arrivent par ton site. Elles sont qualifiées par formulaire avant même que tu les lises.' },
    { when: 'Mardi', what: 'Après ton rendez-vous, tu envoies la proposition depuis la fiche du prospect, en deux clics.' },
    { when: 'Jeudi', what: 'La proposition n’a pas de réponse : une relance polie part toute seule, et une tâche te rappelle d’appeler.' },
    { when: 'Vendredi', what: 'Le devis est accepté en ligne, l’acompte encaissé. Ton pipeline est à jour sans que tu y touches.' },
  ],
  formateurs: [
    { when: 'Lundi', what: 'Les inscriptions à ta session du mois arrivent, payées en ligne, avec la confirmation envoyée automatiquement.' },
    { when: 'Mercredi', what: 'Chaque inscrit reçoit le programme et le lien d’accès, sans que tu envoies un seul email.' },
    { when: 'Veille de session', what: 'Un SMS rappelle l’heure et l’adresse à chacun. Moins d’absents, plus d’énergie dans la salle.' },
    { when: 'Après la session', what: 'Remerciement, support de cours, demande d’avis et proposition de la formation suivante.' },
  ],
  'prestataires-de-services': [
    { when: 'Lundi, 21 h', what: 'Une demande de devis arrive pendant que tu dînes. Elle est enregistrée, et le client reçoit un accusé de réception.' },
    { when: 'Mardi matin', what: 'Tu rappelles depuis l’application mobile, tu planifies l’intervention dans ton agenda.' },
    { when: 'Mercredi', what: 'Ton client reçoit un rappel la veille : il est là quand tu arrives.' },
    { when: 'Jeudi', what: 'Intervention terminée : le lien de paiement du solde et la demande d’avis partent tout seuls.' },
  ],
};
