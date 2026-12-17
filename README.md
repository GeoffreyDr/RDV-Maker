# Site RDV Maker (multipages)

Site vitrine statique : 31 pages, généré avec Astro et Tailwind.
Chaque page est livrée en HTML complet (lisible par Google et par les IA), avec ses balises SEO, ses données structurées, un sitemap, `robots.txt` et `llms.txt`.

## Ce qu'il faut modifier, et où

**Un seul fichier : `src/config/site.ts`.**
Liens (essai, démo, ambassadeur, prestations), tarif, coordonnées, identifiants de suivi, chiffres de preuve, code promo, hébergeur.
Après chaque build, la liste des valeurs encore vides s'affiche dans le terminal.

Les contenus sont rangés par thème dans `src/data/` :

| Fichier | Contenu |
| --- | --- |
| `features.ts` | Les 8 pages fonctionnalités (textes, points clés, FAQ) |
| `personas.ts` | Les 4 pages métiers |
| `comparisons.ts` | Les comparatifs (Calendly, Systeme.io) et la date de relevé des prix |
| `people.ts` | L'équipe et les témoignages |
| `faq.ts` | La FAQ générale et celle du tarif |
| `media.ts` | Les adresses des images |

Ajouter une fonctionnalité, un métier ou un comparatif = ajouter une entrée dans le fichier correspondant ; la page, le menu, le pied de page, le sitemap et `llms.txt` suivent automatiquement.

## Commandes

```
npm install          # une seule fois
npm run dev          # aperçu local sur http://localhost:4321
npm run build        # génère le site dans dist/
```

## Mise en ligne

Le dossier `dist/` se dépose tel quel sur n'importe quel hébergeur statique (Cloudflare Pages, Netlify, Vercel, un VPS…).
Le fichier `_redirects` redirige les anciennes adresses de rdvmaker.io vers les nouvelles pages.

⚠️ Avant de faire pointer www.rdvmaker.io vers ce site : les pages encore hébergées sur la plateforme à cette adresse (par exemple `/remplis-ton-agenda-clients`) cesseront d'exister. Déplace-les d'abord sur un sous-domaine (ex. `link.rdvmaker.io`) et mets à jour les liens dans `src/config/site.ts`.

## Suivi et cookies

Google Analytics 4 et le Pixel Meta ne se chargent qu'après consentement (bannière conforme aux recommandations de la CNIL).
Événements envoyés : `cta_trial_click`, `cta_demo_click`, `pricing_toggle`, `video_play`, `faq_open`, `contact_form_submit`, avec l'emplacement du clic.
Les paramètres UTM, `gclid` et `fbclid` de la page d'arrivée sont transmis aux liens d'essai et de démo.

## Hébergement et tunnels

Le site est prévu pour Cloudflare Workers (`wrangler.jsonc`), comme gomaxlevel.fr.
Le script `worker/index.js` relaie vers la plateforme toutes les adresses que le site ne connaît pas : les tunnels restent gérés dans l'éditeur et accessibles sur `www.rdvmaker.io`.
Le plan complet de bascule et de redirection est dans **`MIGRATION.md`**.
