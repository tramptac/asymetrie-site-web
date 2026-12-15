// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

// Les projets en brouillon ne doivent pas apparaître dans le plan du site envoyé à Google.
const dossierProjets = './src/content/projets';
const brouillons = existsSync(dossierProjets)
  ? readdirSync(dossierProjets).filter((nom) => {
      const fichier = `${dossierProjets}/${nom}/index.md`;
      return existsSync(fichier) && /^brouillon:\s*true\s*$/m.test(readFileSync(fichier, 'utf8'));
    })
  : [];

export default defineConfig({
  site: 'https://www.asymetrie-architecture.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/merci/') && !brouillons.some((nom) => page.includes(`/projets/${nom}/`)),
    }),
  ],
});
