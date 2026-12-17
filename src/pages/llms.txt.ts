import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, pricing, proof, company } from '../config/site';
import { features } from '../data/features';
import { personas } from '../data/personas';
import { comparisons } from '../data/comparisons';
export const GET: APIRoute = async () => {
  const u = (p: string) => `${site.url}${p}`;
  const body = `# RDV Maker

> RDV Maker est un logiciel français tout-en-un pour les indépendants et les entreprises de service dont l'activité repose sur des rendez-vous (coachs, consultants, formateurs, prestataires). Il réunit prise de rendez-vous en ligne, rappels email et SMS, CRM, automatisations, paiements, devis et contrats signés en ligne, demandes d'avis, site et application mobile. Chaque compte est livré avec un tunnel prêt à l'emploi : landing pages, ${proof.templates} emails et messages, ${proof.automations} automatisations.

- Tarif : ${pricing.monthly} € TTC par mois ou ${pricing.yearly} € TTC par an, tout inclus (contacts, utilisateurs et rendez-vous illimités).
- Essai gratuit de ${pricing.trialDays} jours ; satisfait ou remboursé pendant ${pricing.refundDays} jours.
- Plus de ${proof.appointments} rendez-vous générés pour les clients, ${proof.attendance} de présence aux rendez-vous.
- Support dans l'outil (section Support du compte) : assistant IA 24/7 et réponse humaine en français sous 48 h. Éditeur : ${company.legalName}, ${company.address}. Contact : ${company.email}.

## Pages principales
- [Accueil](${u('/')})
- [Tarif](${u('/tarifs/')})
- [Fonctionnalités](${u('/fonctionnalites/')})
- [Témoignages clients](${u('/temoignages/')})
- [Mise en place sur mesure](${u('/accompagnement/')})
- [Contact et démonstration](${u('/contact/')})

## Fonctionnalités
${features.map((f) => `- [${f.name}](${u(`/fonctionnalites/${f.slug}/`)}) : ${f.short}`).join('\n')}

## Pour qui
${personas.map((p) => `- [${p.plural}](${u(`/pour-qui/${p.slug}/`)})`).join('\n')}

## Blog (guides)
${(await getCollection('blog')).sort((a, b) => a.data.order - b.data.order).map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}) : ${p.data.description}`).join('\n')}

## Comparatifs
${comparisons.map((c) => `- [RDV Maker ${c.complement ? 'et' : 'ou'} ${c.competitor}](${u(`/comparatif/${c.slug}/`)})`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
