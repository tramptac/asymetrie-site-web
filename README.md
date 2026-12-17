# Site d'Asymétrie, architecture d'intérieur

Site de Robin Morard-Lacroix, architecte d'intérieur à Grenoble : <https://www.asymetrie-architecture.com>

Site statique construit avec [Astro](https://astro.build), hébergé sur Cloudflare Pages. Chaque modification poussée sur la branche `main` est publiée automatiquement en une à deux minutes.

## Où se trouve quoi

| Je veux modifier… | Fichier |
| --- | --- |
| Téléphone, email, adresse, tarifs, étapes de la méthode, questions fréquentes | `src/data/studio.ts` |
| Un projet (texte, photos, infos) | `src/content/projets/<nom-du-projet>/index.md` |
| Le texte de l'accueil | `src/pages/index.astro` |
| Les pages de services (rénovation d'appartement, de maison, mobilier) | `src/data/services.ts` |
| La page « Le studio » | `src/pages/le-studio.astro` |
| Les couleurs, les polices (design épuré, police Raleway) | `src/styles/global.css` |
| L'image de bois brûlé (accueil, bandeaux de contact) | `src/assets/bois-brule.jpg` (remplacer le fichier en gardant le même nom) |

Les données de `src/data/studio.ts` alimentent tout le site, ainsi que les informations lues par Google et par les IA (`/llms.txt`). On ne les modifie qu'à un seul endroit.

## Ajouter un projet

1. Créer un dossier `src/content/projets/<nom-du-projet>/` (minuscules, sans accents, mots séparés par des tirets).
2. Y copier `docs/modele-projet.md` sous le nom `index.md`, et le remplir.
3. Déposer les photos dans le même dossier (JPEG ou PNG, idéalement au moins 2 000 px de large). Le site les redimensionne et les optimise tout seul.
4. Mettre `brouillon: false` quand le texte et les photos sont prêts. Tant que `brouillon: true`, la page affiche un bandeau et n'est pas proposée à Google.

Avec Claude : il suffit de lui donner les photos et la fiche du projet en lui demandant de l'ajouter au site. Les consignes qu'il doit suivre sont dans `CLAUDE.md`.

## Travailler en local

```bash
npm install
npm run dev      # aperçu sur http://localhost:4321
npm run build    # vérifie que tout se construit (à faire avant chaque envoi)
```

## Mise en ligne sur Cloudflare Pages

1. Cloudflare → Workers & Pages → Créer → Pages → Connecter à Git → choisir ce dépôt.
2. Réglages de build : préréglage **Astro**, commande `npm run build`, dossier de sortie `dist`. Variable d'environnement `NODE_VERSION` = `22`.
3. Une fois le site vérifié sur l'adresse `*.pages.dev`, ajouter le domaine personnalisé `www.asymetrie-architecture.com` (et rediriger `asymetrie-architecture.com` vers `www`).
4. Au moment de basculer le domaine depuis Wix, **conserver les enregistrements MX** (emails `@asymetrie-architecture.com`) : ne changer que ce qui concerne le site.

Les anciennes adresses du site Wix (`/projet-1`, `/projets-mobilier`…) sont redirigées vers les nouvelles pages par `public/_redirects`, pour ne pas perdre le référencement existant.

## Aperçu sur GitHub Pages

En attendant Cloudflare, chaque envoi sur `main` publie automatiquement un aperçu sur <https://tramptac.github.io/asymetrie-site-web/> (branche `gh-pages`, construite par `.github/workflows/apercu-github-pages.yml` et `scripts/apercu-github-pages.mjs`). Cet aperçu n'est pas indexé par Google. Le dossier `apercu-seulement/` contient des pages ajoutées uniquement à l'aperçu (jamais au vrai site). Une fois le site en ligne sur Cloudflare, on peut supprimer ce workflow et la branche `gh-pages`.

## Formulaire de contact

Le formulaire passe par [Web3Forms](https://web3forms.com) (gratuit jusqu'à 250 messages par mois) :

1. Créer une clé sur web3forms.com avec l'adresse `rml@asymetrie-architecture.com`.
2. La coller dans `src/data/studio.ts` à la place de `A_REMPLACER` (`web3formsCle`). Cette clé peut être publique.

Tant que la clé n'est pas renseignée, le bouton « Envoyer » ouvre la messagerie du visiteur avec le message prérempli.

## Après la mise en ligne

- **Google Search Console** : ajouter le site, envoyer `https://www.asymetrie-architecture.com/sitemap-index.xml`.
- **Bing Webmaster Tools** : importer le site depuis Search Console (Bing alimente aussi ChatGPT).
- **Fiche Google (Google Business Profile)** : vérifier le lien vers le site, l'adresse et le téléphone, identiques à ceux du site. Ajouter des photos de projets.
- **Avis Google** : en demander à chaque fin de chantier.

## Référencement déjà en place

- Titre et description propres à chaque page, langue française, adresses lisibles.
- Données structurées schema.org : entreprise locale, personne, honoraires, questions fréquentes, étapes, projets.
- `sitemap-index.xml`, `robots.txt` ouvert aux moteurs et aux assistants IA, `llms.txt` (résumé du studio pour les IA).
- Images optimisées automatiquement (WebP, plusieurs tailles), aucun cookie ni traceur.
