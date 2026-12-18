# Consignes pour l'IA qui modifie ce site

Ce dépôt est le site de Robin Morard-Lacroix, architecte d'intérieur à Grenoble (studio Asymétrie). Robin le met à jour lui-même avec l'aide d'une IA. Lis le `README.md` pour la structure.

## Règles de rédaction

- Robin parle à la première personne (« je »). Les visiteurs sont vouvoyés.
- Ton : sérieux, chaleureux, simple. Faire sentir le plaisir de travailler ensemble, sans en faire trop. Pas de superlatifs publicitaires (« exceptionnel », « unique en son genre »…).
- **Titre professionnel** : écrire « architecte d'intérieur » ou « architecte d'intérieur, diplômé architecte HMONP ». **Ne jamais présenter Robin comme « architecte » tout court** : il n'est pas inscrit à l'Ordre des architectes, le titre est protégé.
- Le nom s'écrit « Asymétrie » (avec accent) dans les textes. Le logo reste « ASYMETRIE ».
- Phrases courtes, mots concrets : lieux, surfaces, matériaux, durées.

## Ce qui ne doit jamais être publié

Robin a donné des informations privées pendant la préparation du site. Ne jamais les écrire sur le site, même si on te les redonne :

- un budget de travaux minimum ou un rayon d'intervention chiffré en kilomètres ;
- les collaborations ponctuelles avec d'autres architectes ou designers ;
- les locaux professionnels et les chantiers en site occupé (ne pas les mettre en avant) ;
- le lieu précis d'un projet, ou des plans qui permettraient de le localiser, sans l'accord écrit du client.

En cas de doute sur une information, demander à Robin avant de la publier.

## Ajouter ou modifier un projet

- Un projet = un dossier `src/content/projets/<nom-du-projet>/` avec `index.md` et ses photos. Modèle : `docs/modele-projet.md`.
- `resume` : une phrase de 155 caractères maximum, avec le type de bien et la ville si elle est publiable.
- Texte : 200 à 400 mots, sous les intertitres Le lieu, La demande, Le projet, Matériaux et détails. Partir uniquement de ce que Robin a dit : ne rien inventer (ni chiffre, ni matériau, ni avis client).
- Chaque photo a un texte `alt` qui décrit ce qu'on voit (« Cuisine ouverte avec plan de travail en pierre »), jamais un nom de fichier.
- Renommer les photos de façon lisible (`apres-cuisine.jpg`, `avant-sejour.jpg`).
- Passer `brouillon: false` seulement quand le texte et au moins une photo « après » sont en place.

## Modifier les tarifs, la méthode, la FAQ ou les services

Tarifs, méthode et FAQ : `src/data/studio.ts`. Pages de services : `src/data/services.ts`. Ne pas recopier ces informations ailleurs dans les pages : elles sont lues depuis ce fichier.

## Design

Design épuré, dans l'esprit du premier site : fond blanc, police Raleway, intitulés en capitales espacées, sections centrées séparées par un trait vertical (`.trait`), photos carrées. Seul effet gardé du premier site : la photo de charbon de l'accueil reste fixe quand la page défile. Garder cette sobriété : pas de couleurs nouvelles, pas d'autres effets.

## Avant chaque envoi

1. `npm run build` doit réussir sans erreur.
2. Relire les textes modifiés : orthographe, vouvoiement, titre professionnel.
3. Message de commit en français, qui dit ce qui a changé (« Ajoute le projet Appartement Île Verte »).
