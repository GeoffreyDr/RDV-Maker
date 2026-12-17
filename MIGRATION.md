# Migration de www.rdvmaker.io

## État : bascule faite le 17/12/2026 (≈ 19:15–20:15)

- Zone `rdvmaker.io` active chez Cloudflare (serveurs de noms changés chez IONOS), 74 enregistrements importés, tous en DNS uniquement sauf l'apex.
- `www.rdvmaker.io` servi par le Worker `rdvmaker` (dépôt GeoffreyDr/RDV-Maker, branche `site-source`, commit `be3006a`). `nouveau.rdvmaker.io` gardé quelques semaines.
- Les 34 produits de la plateforme sur `www` déplacés vers `pages.rdvmaker.io` : 31 tunnels, 2 sites (RDV Maker, Support RDV Maker), 1 boutique (LinkTree). Chemins conservés ; seuls quelques chemins « racine » de tunnels ont été renommés par la plateforme pour conflit, sans effet sur les pages.
- Apex `rdvmaker.io` : A 192.0.2.1 proxifié + règle de redirection 301 vers `https://www.rdvmaker.io/${1}` (chaîne de requête conservée).
- Vérifié : pages du site 200, anciennes adresses 301, tunnels et bons de commande 200 via `www` (dont `/finalise-ton-inscription-4317-4689`, `/support`, `/pack-pubs-premium`), page inconnue 404, apex redirigé.
- Lien Support de l'interface client : `www.rdvmaker.io/support` répond toujours (relais) — rien à changer.
- `www.rdvmaker.io` est laissé dans les domaines de la plateforme pour un retour arrière rapide ; à retirer dans quelques semaines.
- Reste : paiement de test sur un bon de commande (Geoffrey), sitemap dans Search Console, suppression du tunnel « TEST migration », HSTS (tâche du 18/01/2027).

Objectif : le nouveau site remplace la page d'accueil actuelle, **sans casser** les tunnels, bons de commande et pages créés dans l'éditeur de tunnels de la plateforme, qui doivent rester accessibles à la même adresse `www.rdvmaker.io/...` et continuer à se gérer dans l'éditeur.

## Le choix : www reste l'adresse principale, la plateforme passe en coulisses

| Adresse | Ce qu'elle sert | Où c'est géré |
|---|---|---|
| `www.rdvmaker.io` | Le nouveau site **et**, de façon transparente, toutes les pages de tunnels | Cloudflare Worker `rdvmaker` (dépôt GitHub) |
| `pages.rdvmaker.io` | Les tunnels et pages de l'éditeur (adresse technique, jamais montrée aux visiteurs) | Éditeur de tunnels, comme aujourd'hui |
| `rdvmaker.io` | Redirection 301 vers `www.rdvmaker.io` | Règle de redirection Cloudflare |
| `app.rdvmaker.io`, `link.rdvmaker.io`, domaines d'envoi d'emails | **Inchangés** | DNS uniquement (nuage gris) |

Pourquoi garder `www` pour le site plutôt que de séparer « site sur la racine, tunnels sur www » :
- toutes les adresses existantes (publicités, emails déjà envoyés, liens depuis gomaxlevel.fr, comme le bon de commande RDV Academy) continuent de marcher **à l'identique** ;
- `www.rdvmaker.io` est déjà l'adresse connue de Google : on garde l'historique de référencement ;
- une seule adresse publique, donc pas de doublon de contenu ni de confusion pour les visiteurs.

## Comment ça marche

1. Un visiteur demande `www.rdvmaker.io/une-page`.
2. Si la page existe dans le nouveau site (`/tarifs/`, `/fonctionnalites/crm/`…), Cloudflare la sert directement.
3. Si c'est une ancienne adresse du site (CGV, cookies…), elle est redirigée (301) vers la nouvelle page : voir `public/_redirects`.
4. Sinon, le Worker (`worker/index.js`) va chercher la page sur `pages.rdvmaker.io` et la renvoie telle quelle, **sans changer l'adresse affichée**. Formulaires, calendriers, paiements et cookies suivent.
5. Si la plateforme répond « page introuvable », le visiteur voit la page 404 du nouveau site.

Règle à retenir ensuite : **une nouvelle page de tunnel se crée sur le domaine `pages.rdvmaker.io` dans l'éditeur**, et elle est automatiquement accessible sur `www.rdvmaker.io/son-chemin`. Seule précaution : ne pas réutiliser un chemin déjà pris par le site (liste en fin de document).

Solution de repli : si une page ne fonctionne pas bien en relais (cas possible d'un bon de commande avec paiement), on ajoute son chemin à `REDIRECT_TO_ORIGIN` dans `wrangler.jsonc`. Elle est alors redirigée vers `pages.rdvmaker.io/son-chemin` : l'adresse change, mais tout fonctionne.

## Plan de redirection

| Ancienne adresse | Après la bascule | Type |
|---|---|---|
| `/` | Nouvel accueil | servi par le site |
| `/mentions-legales` | `/mentions-legales/` | servi par le site |
| `/conditions-generales-de-vente` | `/cgv/` | 301 |
| `/politique-de-confidentialite` | `/confidentialite/` | 301 |
| `/politique-cookies` | `/cookies/` | 301 |
| `/ta-demonstration-rdvmaker` | `/demo/` (nouvelle page démo du site, 17/12) | 301 |
| `/deviens-ambassadeur` | `/ambassadeurs/` | 301 |
| `/on-genere-tes-rdv` (tunnel « LM Agence », offre arrêtée) | `/accompagnement/` | 301 |
| `/remplis-ton-agenda-clients` (ancienne page RDV Academy) | `/rdv-academy/` | 301, à retirer de `_redirects` si tu veux la garder |
| `/finalise-ton-inscription-4317-4689` (bon de commande RDV Academy) | inchangée | relais vers la plateforme, **paiement à tester** |
| `/login/`, `/thank-you/` et toutes les autres pages de tunnels | inchangées | relais vers la plateforme |
| `link.rdvmaker.io/...`, `app.rdvmaker.io` | inchangées | aucun changement |

## Étapes

### 1. Inventaire — fait le 16/12/2026
Relevé dans Paramètres › Domaines › rdvmaker.io et dans Sites. **Les DNS de rdvmaker.io sont chez IONOS** : l'étape 2 (zone Cloudflare) est donc indispensable.

**Sur `www.rdvmaker.io` : 34 produits** (2 sites, 31 tunnels, 1 boutique). Le jour J, **tous** passent sur `pages.rdvmaker.io` ; le Worker les sert ensuite à la même adresse.
Aucun chemin de tunnel ne tombe sur un chemin du nouveau site (vérifié page par page le 16/12 : toutes les adresses du nouveau site renvoient 404 sur l'ancien, sauf `/` et `/mentions-legales`, remplacées volontairement).

| Produit | Type | Chemins relevés |
|---|---|---|
| RDV Maker (accueil actuel) | Site | `/`, `/mentions-legales`, `/conditions-generales-de-vente`, `/politique-de-confidentialite`, `/politique-cookies`, `/ta-demonstration-rdvmaker`, `/thank-you`, `/programme-ambassadeur` |
| Support RDV Maker | Site | `/support` (**lien affiché aux clients dans leur interface RDV Maker : à mettre à jour après la bascule**, voir étape 6) |
| LinkTree | Boutique | à relever |
| Essai gratuit - Plan illimité | Tunnel | `/commencer-essai-gratuit-plan-illimite895395`, `/bienvenue-dans-rdvmaker` (**produits 67 €/670 € : ancienne grille**) |
| Essai gratuit - Plan ARG Consulting | Tunnel | `/commencer-essai-gratuit-arg-consulting985727`, `/bienvenue-dans-rdvmaker-pro-3342` |
| Essai gratuit - Plan Cabinet Magnétique Mensuel | Tunnel | `/formulaire-de-commande-paiement-mensuel`, `/bienvenue-dans-rdvmaker-cmm` |
| Essai gratuit - Plan Cabinet Magnétique Annuel | Tunnel | `/formulaire-de-commande-paiement-annuel`, `/bienvenue-dans-rdvmaker-cma` |
| LM Agence - Offre Funnel + pubs sur mesure | Tunnel | `/on-genere-tes-rdv`, `/remerciement-rendez-vous-9582-1114` |
| LP - Coachs et Professionnels du Bien-Être - Hors CM | Tunnel | `/offre-therapeute`, `/bienvenue-dans-rdvmaker-therapeute` |
| LP - RDV Maker x Cabinet Magnétique | Tunnel | `/offre-speciale-cabinet-magnetique` (+ page de bienvenue) |
| LP - RDV Maker x Cabinet Magnétique - Année 2 - Formule Replay | Tunnel | `/formule-replay`, `/bienvenue-dans-rdvmaker-cm-7633` |
| Configuration de compte et entonnoir sur mesure - CM | Tunnel | `/votre-configuration-sur-mesure-cm`, `/demande-de-numero-remerciement-3618` |
| A SUPPRIMER - RDV Maker - Lead Magnet Réseaux Sociaux | Tunnel | `/objectif-20-rendez-vous-clients` (+ 2 étapes) |
| RDV Maker - Lead Magnet Meta Ads | Tunnel | `/objectif-20-rendez-vous-clients-video-offerte-ma`, `/objectif-20-rendez-vous-clients-video-demo-ma` |
| Jour 1 à Jour 6 (challenge) | 6 tunnels | `/presentation-de-rdv-maker`, `/parametrer-son-entreprise`, `/parametrer-son-profil`, `/parametrer-et-integrer-son-compte-stripe`, `/gerer-ses-parametres-de-facturation`, `/je-n-ai-pas-de-nom-de-domaine-professionnel`, `/j-ai-un-nom-de-domaine-professionnel`, `/obtenir-un-numero-de-telephone`, `/creer-et-partager-des-calendriers`, `/presentation-des-automatisations-dans-l-outil`, `/comment-ajouter-vous-meme-un-nouveau-service`, `/les-fonctionnalites-de-gestion-des-contacts` (+ jour 5) |
| Promotion RDV Maker & Formation RDV Academy (197 €, 950 € DFY 3 mois, CrossFit 950 € 6 mois, Martine 297 €) | 4 tunnels | `/remplis-ton-agenda`, `/remplis-ton-agenda-clients`, `/finalise-ton-inscription-4317-4689`, `/on-met-en-place-ton-systeme-197`, `/rdv-maker-formation-dfy`, `/nos-modeles-pubs-dfy`, `/page-de-remerciement-dfy`, `/rdv-maker-formation-4099-5428`, `/rdv-maker-formulaire-de-paiement-8880-7485`, pages de remerciement |
| Demo relation client - Formulaire rempli | Tunnel | `/formulaire-rempli`, `/remerciement-rendez-vous-9582-1114-2532` |
| Modèle entonnoir prise de rdv Copy, Modèle Vierge - Funnel RDV, Numéro de Téléphone, LM - Vidéo Rapide pour groupes FB, Promotion … - V1, LP CM Année 2 - Formules Magnétique et Super Magnétique, RDV Academy - Pack Pubs, RDV Academy - 297 - form simple - Site GML, RDV Maker - Vidéo Démo | 9 tunnels | chemins à relever dans chaque tunnel (la recherche de la plateforme ne les trouve pas) ; ils restent servis par le relais |

Autres sous-domaines de rdvmaker.io, **non concernés** par la bascule : `formations.` (portail client), `reponse.` (emails), `frenchtouch.`, `bien-etre.` et les sites clients du Studio IA (`annie-jeanneau.`, `justine-breton.`, `emilie-chaix.`, `capsules-de-lila.`, `exemple-cassandra.`). Ils doivent être recopiés à l'identique dans la zone Cloudflare (étape 2).

Tunnels marqués « A SUPPRIMER » et anciennes offres (Cabinet Magnétique, 67 €) : **décision du 17/12, on les laisse en l'état pour la bascule** (ils restent servis par le relais). Tri à faire plus tard ; si certains sont supprimés, ajouter une redirection 301 vers `/tarifs/` pour leurs chemins.

### 2. DNS chez Cloudflare (si ce n'est pas déjà le cas)
- Ajouter la zone `rdvmaker.io` au compte Cloudflare (offre gratuite).
- Vérifier que **tous** les enregistrements sont importés : `app`, `link`, messagerie (MX, SPF, DKIM, DMARC), sous-domaines d'envoi d'emails de la plateforme. Tous en **DNS uniquement** (nuage gris).
- Changer les serveurs de noms chez le registraire. Rien ne change pour les visiteurs.

### 3. Connecter `pages.rdvmaker.io` à la plateforme
Paramètres › Domaines : ajouter `pages.rdvmaker.io`, créer l'enregistrement DNS demandé (nuage gris), attendre la validation SSL.
Ne **pas** encore déplacer les tunnels : dupliquer seulement un tunnel de test sur ce domaine.

### 4. Mettre le site en ligne en préproduction
- Créer le dépôt GitHub (ex. `GeoffreyDr/rdvmaker-site`) avec ce projet.
- Cloudflare › Workers › Créer › Importer depuis GitHub. Commande de build : `npm run build`. Commande de déploiement : `npx wrangler deploy`.
- La route de départ est `nouveau.rdvmaker.io` (voir `wrangler.jsonc`) : le site y est visible sans toucher à `www`.

### 5. Tests sur `nouveau.rdvmaker.io`
- [ ] Toutes les pages du site s'affichent, menus et liens fonctionnent
- [ ] Les anciennes adresses redirigent (`/politique-cookies` → `/cookies/`…)
- [ ] Le tunnel de test s'affiche via `nouveau.rdvmaker.io/son-chemin`
- [ ] Un formulaire du tunnel crée bien le contact dans la plateforme
- [ ] Une réservation via un calendrier du tunnel fonctionne
- [ ] Un paiement de test passe sur un bon de commande (sinon : `REDIRECT_TO_ORIGIN`)
- [ ] La page de remerciement s'affiche après paiement
- [ ] Le pixel Meta et Google Analytics se déclenchent sur les pages de tunnel
- [ ] Tout s'affiche correctement sur téléphone

### 6. Jour J (à faire d'un bloc, en heure creuse, environ 30 min)
1. Dans la plateforme : passer chaque tunnel et le site de `www.rdvmaker.io` à `pages.rdvmaker.io` (les chemins sont conservés), puis retirer `www.rdvmaker.io` des domaines.
2. Dans `wrangler.jsonc` : remplacer la route `nouveau.rdvmaker.io` par `www.rdvmaker.io`, pousser sur GitHub. Supprimer l'ancien enregistrement DNS `www` qui pointait vers la plateforme si Cloudflare le demande.
3. Cloudflare › Règles › Redirection : `rdvmaker.io/*` → `https://www.rdvmaker.io/$1` (301).
4. Refaire la liste de tests de l'étape 5 sur `www.rdvmaker.io`.
5. Search Console : déclarer `https://www.rdvmaker.io/sitemap-index.xml`.
6. **Lien Support dans l'interface des clients** : mettre à jour le lien vers la page Support (`/support`) affiché dans l'interface RDV Maker des clients (menu personnalisé de l'agence), puis vérifier qu'il ouvre bien la page depuis un compte client.

**Retour arrière** (10 min) : remettre `www.rdvmaker.io` comme domaine des tunnels dans la plateforme et l'enregistrement DNS d'origine.

### 7. Les semaines suivantes
- Surveiller les erreurs 404 (Cloudflare) et la couverture dans Search Console.
- Activer HSTS après 2 à 3 semaines sans incident.
- Retirer `nouveau.rdvmaker.io`.

## Chemins réservés par le nouveau site
`/`, `/fonctionnalites/…`, `/pour-qui/…`, `/tarifs/`, `/temoignages/`, `/comparatif/…`, `/rdv-academy/`, `/accompagnement/`, `/demo/`, `/ambassadeurs/`, `/a-propos/`, `/contact/`, `/mentions-legales/`, `/cgv/`, `/confidentialite/`, `/cookies/`, `/404`, `/img/…`, `/_astro/…`, `/favicon.svg`, `/robots.txt`, `/llms.txt`, `/sitemap-index.xml`, `/sitemap-0.xml`.
