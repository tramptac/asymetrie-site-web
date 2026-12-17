// Résumé du site pour les assistants IA (ChatGPT, Claude, Perplexity…), généré à partir des données du site.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { studio, tarifs, etapes, faq, formation } from '../data/studio';
import { services } from '../data/services';

export const GET: APIRoute = async () => {
  const projets = (await getCollection('projets', (p) => !p.data.brouillon)).sort((a, b) => a.data.ordre - b.data.ordre);
  const u = studio.url;
  const lignes = [
    `# ${studio.denomination}`,
    '',
    `> Studio d'architecture d'intérieur à Grenoble (Isère), fondé en 2021 par ${studio.personne}, architecte d'intérieur diplômé architecte HMONP. Rénovation d'appartements et de maisons, de l'esquisse au suivi de chantier, et mobilier sur mesure.`,
    '',
    '## Le studio',
    '',
    `- Fondateur : ${studio.personne}. ${formation.map((f) => `${f.intitule}, ${f.ecole}, ${f.annee}`).join(' ; ')}. Plus de trois ans en agence d'architecture à Grenoble (Aktis Architecture). Non inscrit à l'Ordre des architectes : il exerce comme architecte d'intérieur.`,
    `- Adresse : ${studio.adresse.rue}, ${studio.adresse.codePostal} ${studio.adresse.ville}. Reçoit sur rendez-vous.`,
    `- Zone d'intervention : ${studio.zone}.`,
    `- Contact : ${studio.telephone}, ${studio.email}.`,
    "- Approche : architecture contemporaine, matériaux bruts et chaleureux, respect de l'existant, soin du détail. Interlocuteur unique, artisans locaux choisis librement.",
    '- Assurances : responsabilité civile professionnelle, et décennale souscrite pour chaque projet.',
    '',
    '## Honoraires (indicatifs, hors taxes)',
    '',
    ...tarifs.map((t) => `- ${t.nom} : ${t.prix}. ${t.detail}${t.plus ? ' ' + t.plus : ''}`),
    '',
    "## Déroulé d'un projet",
    '',
    ...etapes.map((e, i) => `${i + 1}. ${e.titre}${e.duree ? ` (${e.duree.toLowerCase()})` : ''} : ${e.texte}`),
    '',
    '## Questions fréquentes',
    '',
    ...faq.flatMap((f) => [`### ${f.q}`, '', f.r, '']),
    '## Pages',
    '',
    `- [Projets](${u}/projets/)`,
    ...projets.map((p) => `  - [${p.data.titre}](${u}/projets/${p.id}/) : ${p.data.resume}`),
    `- [Services](${u}/services/)`,
    ...services.map((s) => `  - [${s.h1}](${u}/services/${s.slug}/) : ${s.chapeau}`),
    `- [Le studio](${u}/le-studio/)`,
    `- [Méthode](${u}/methode/)`,
    `- [Honoraires](${u}/honoraires/)`,
    `- [Questions fréquentes](${u}/questions-frequentes/)`,
    `- [Contact](${u}/contact/)`,
    '',
  ];
  return new Response(lignes.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
