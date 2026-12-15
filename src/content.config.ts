import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un projet = un dossier dans src/content/projets/<nom-du-projet>/
// contenant index.md et ses photos. Voir README.md.
const projets = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      // Une phrase : sert de résumé dans la liste des projets et de description pour Google.
      resume: z.string(),
      lieu: z.string().optional(),
      typeBien: z.string().optional(),
      surface: z.string().optional(),
      mission: z.string().optional(),
      duree: z.string().optional(),
      budget: z.string().optional(),
      annee: z.number().optional(),
      couverture: image().optional(),
      couvertureAlt: z.string().optional(),
      photos: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            legende: z.string().optional(),
            categorie: z.enum(['avant', 'croquis', 'plan', '3d', 'chantier', 'apres', 'detail']).default('apres'),
          }),
        )
        .default([]),
      // Tant que brouillon vaut true, la page n'est pas indexée par Google et affiche un bandeau.
      brouillon: z.boolean().default(false),
      // Ordre d'affichage dans la liste (plus petit = plus haut).
      ordre: z.number().default(100),
    }),
});

export const collections = { projets };
