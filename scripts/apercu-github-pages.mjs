// Prépare une copie du site construit (dist/) pour l'aperçu GitHub Pages,
// servi dans un sous-dossier (https://tramptac.github.io/asymetrie-site-web/).
// - ajoute le sous-dossier devant les liens et les fichiers (/projets/ → /asymetrie-site-web/projets/)
// - interdit l'indexation de l'aperçu par Google (le vrai site reste asymetrie-architecture.com)
// - ajoute .nojekyll pour que GitHub serve le dossier _astro
// Usage : node scripts/apercu-github-pages.mjs dist /asymetrie-site-web
import { readdirSync, readFileSync, writeFileSync, statSync, cpSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const [dossier = 'dist', prefixeBrut = '/asymetrie-site-web'] = process.argv.slice(2);
const prefixe = '/' + prefixeBrut.replace(/^\/|\/$/g, '');

// Pages réservées à l'aperçu (blagues, essais) : jamais publiées sur le vrai site.
if (existsSync('apercu-seulement')) cpSync('apercu-seulement', dossier, { recursive: true });

function fichiers(d) {
  return readdirSync(d).flatMap((nom) => {
    const chemin = join(d, nom);
    return statSync(chemin).isDirectory() ? fichiers(chemin) : [chemin];
  });
}

const prefixer = (url) => (url.startsWith('/') && !url.startsWith('//') && !url.startsWith(prefixe + '/') ? prefixe + url : url);

let nb = 0;
for (const f of fichiers(dossier)) {
  const ext = extname(f);
  if (!['.html', '.css'].includes(ext)) continue;
  let s = readFileSync(f, 'utf8');
  s = s.replace(/url\((['"]?)(\/[^)'"]*)\1\)/g, (_, q, u) => `url(${q}${prefixer(u)}${q})`);
  if (ext === '.html') {
    s = s.replace(/\b(href|src|action|poster)="(\/[^"]*)"/g, (_, a, u) => `${a}="${prefixer(u)}"`);
    s = s.replace(/\b(srcset|imagesrcset)="([^"]*)"/g, (_, a, v) =>
      `${a}="${v
        .split(',')
        .map((part) => part.trim().replace(/^(\S+)/, (u) => prefixer(u)))
        .join(', ')}"`,
    );
    s = s.replace(/<meta name="robots"[^>]*>/g, '');
    s = s.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">');
  }
  writeFileSync(f, s);
  nb++;
}
writeFileSync(join(dossier, '.nojekyll'), '');
writeFileSync(join(dossier, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
console.log(`Aperçu prêt : ${nb} fichiers adaptés pour ${prefixe}/`);
