// Pages de services : une page par besoin que les clients tapent dans Google.
// Textes écrits à partir des réponses de Robin (questionnaire de décembre 2026) : ne rien inventer.

export type Service = {
  slug: string;
  nom: string; // intitulé court (menus, cartes)
  titreSeo: string; // balise <title>, 60 caractères max
  description: string; // description Google, 155 caractères max
  h1: string;
  chapeau: string;
  sections: { titre: string; paragraphes?: string[]; liste?: string[] }[];
  projets: string[]; // dossiers de src/content/projets
  questions: number[]; // index dans faq (src/data/studio.ts)
};

const missions = [
  "Relevé de l'existant et plans de l'état actuel",
  "Propositions d'aménagement (esquisse), puis avant-projet détaillé",
  'Estimation du coût des travaux, poste par poste',
  "Dossier de consultation, choix des artisans et comparaison des devis",
  'Suivi du chantier, avec un compte rendu chaque semaine, jusqu’à la réception',
  'Mobilier dessiné sur mesure',
];

export const services: Service[] = [
  {
    slug: 'renovation-appartement',
    nom: "Rénovation d'appartement",
    titreSeo: "Rénovation d'appartement à Grenoble · Asymétrie",
    description:
      "Rénovation d'appartements anciens à Grenoble : relevé, plans, choix des artisans et suivi de chantier par un architecte d'intérieur.",
    h1: "Rénovation d'appartement à Grenoble",
    chapeau:
      "Je repense l'agencement de votre appartement et je suis les travaux jusqu'à la réception, avec une attention particulière pour les appartements anciens.",
    sections: [
      {
        titre: 'Révéler un appartement ancien',
        paragraphes: [
          "Parquet, cheminée en marbre, moulures, colonne en fonte : un appartement ancien a souvent un caractère qu'il serait dommage d'effacer. Une rénovation, même globale, commence par comprendre le lieu, ses volumes, sa lumière et ses matériaux.",
          "On garde ce qui fait sa valeur, on transforme le reste : une cuisine qui s'ouvre, des rangements qui disparaissent dans les murs, une salle de bain repensée.",
        ],
      },
      {
        titre: 'Ce que je prends en charge',
        liste: [...missions.slice(0, 5), 'Ouverture ponctuelle d’un mur porteur ou création d’une baie, avec les autorisations nécessaires'],
      },
      {
        titre: 'En copropriété',
        paragraphes: [
          "Toute intervention sur la structure d'un immeuble doit être votée en assemblée générale. Je vous accompagne dans ces démarches, et je prépare les plans nécessaires.",
        ],
      },
    ],
    projets: ['appartement-haussmannien', 'ancien-office-notarial', 'division-appartement', 'reamenagement-appartement'],
    questions: [2, 3, 5],
  },
  {
    slug: 'renovation-maison',
    nom: 'Rénovation de maison',
    titreSeo: 'Rénovation intérieure de maison en Isère · Asymétrie',
    description:
      "Rénovation intérieure de maisons à Grenoble et en Isère : nouveaux volumes, cuisine ouverte, déclaration préalable et suivi de chantier.",
    h1: 'Rénovation intérieure de maison',
    chapeau:
      "Maison des années 70 ou plus ancienne : je repense les volumes et l'agencement intérieur, de l'esquisse au suivi du chantier.",
    sections: [
      {
        titre: 'Redonner de l’espace et de la lumière',
        paragraphes: [
          "Pièces cloisonnées, cuisine fermée, couloirs sombres : beaucoup de maisons ne correspondent plus à la façon dont on y vit. Ouvrir une cuisine sur le séjour, créer une baie, redistribuer les pièces : chaque transformation se dessine d'abord, se chiffre ensuite.",
        ],
      },
      {
        titre: 'Ce que je prends en charge',
        liste: missions,
      },
      {
        titre: 'Les autorisations',
        paragraphes: [
          "Si les travaux modifient l'aspect extérieur de la maison (façade, fenêtres, toiture), une déclaration préalable en mairie est au minimum nécessaire. Je peux préparer ce dossier dans le cadre du projet. Les projets soumis à permis de construire ne font pas partie de mes missions.",
        ],
      },
    ],
    projets: ['maison-annees-70'],
    questions: [2, 3, 7],
  },
  {
    slug: 'mobilier-sur-mesure',
    nom: 'Mobilier sur mesure',
    titreSeo: 'Mobilier sur mesure à Grenoble · Asymétrie',
    description:
      "Bibliothèques, bureaux, tables, rangements : du mobilier dessiné sur mesure par un architecte d'intérieur à Grenoble, fabriqué par des artisans.",
    h1: 'Mobilier sur mesure',
    chapeau:
      "Des pièces uniques, dessinées pour votre espace, qui donnent une touche personnelle à votre projet d'architecture d'intérieur.",
    sections: [
      {
        titre: 'Des pièces dessinées pour un lieu',
        paragraphes: [
          "Bibliothèque encastrée, bureau, table, rangements : le mobilier prolonge l'architecture. Je le dessine au millimètre, en même temps que le reste du projet, pour qu'il trouve exactement sa place.",
          "Chaque pièce est fabriquée par des artisans, puis suivie jusqu'à la pose. Acier brut plié, béton, bois ancien : des matériaux bruts et chaleureux, bien mis en œuvre.",
        ],
      },
      {
        titre: 'Combien ça coûte ?',
        paragraphes: [
          "Dans une mission complète, le mobilier sur mesure est ajouté au montant des travaux et suit le même pourcentage d'honoraires. Seule une pièce exceptionnellement complexe peut faire l'objet d'un supplément, annoncé à l'avance.",
        ],
      },
    ],
    projets: ['chateau-trois-chambres', 'mobilier-sur-mesure', 'appartement-haussmannien'],
    questions: [0, 5],
  },
];
