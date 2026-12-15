// Informations du studio : une seule source pour tout le site
// (pages, pied de page, données pour Google et les IA, llms.txt).
// Modifier ici met à jour le site partout.

export const studio = {
  nom: 'Asymétrie',
  denomination: "Asymétrie, Architecture d'intérieur",
  personne: 'Robin Morard-Lacroix',
  // Ne jamais écrire « architecte » seul : Robin n'est pas inscrit à l'Ordre des architectes.
  titre: "Architecte d'intérieur, diplômé architecte HMONP",
  url: 'https://www.asymetrie-architecture.com',
  email: 'rml@asymetrie-architecture.com',
  telephone: '06 33 34 63 57',
  telephoneIntl: '+33633346357',
  horairesTelephone: 'de préférence entre 8 h 30 et 18 h 30',
  adresse: {
    rue: '19 rue Colonel Dumont',
    codePostal: '38000',
    ville: 'Grenoble',
    departement: 'Isère',
    region: 'Auvergne-Rhône-Alpes',
    pays: 'FR',
  },
  zone: 'Grenoble et ses environs, en Isère',
  creation: '2021-07',
  siren: '901 274 019',
  tva: 'FR31901274019',
  reseaux: {
    instagram: 'https://www.instagram.com/asymetriearchitecture/',
    linkedin: 'https://www.linkedin.com/in/robin-morard-lacroix-3746a7113/',
  },
  // Clé du service d'envoi du formulaire de contact (https://web3forms.com).
  // Elle peut être publique. Tant qu'elle vaut 'A_REMPLACER', le formulaire renvoie vers l'email.
  web3formsCle: 'A_REMPLACER',
};

export const formation = [
  { annee: 2015, intitule: "Diplôme d'État d'architecte", ecole: "École nationale supérieure d'architecture de Grenoble (ENSAG)" },
  { annee: 2018, intitule: 'Habilitation à la maîtrise d’œuvre en son nom propre (HMONP)', ecole: 'ENSAG' },
];

export type Tarif = {
  nom: string;
  prix: string;
  // valeurs numériques pour les données structurées (en euros HT)
  min?: number;
  max?: number;
  detail: string;
  plus?: string;
};

export const tarifs: Tarif[] = [
  {
    nom: 'Premier rendez-vous',
    prix: 'Gratuit',
    min: 0,
    max: 0,
    detail:
      "Environ une heure, chez vous ou à l'agence, pour faire connaissance et parler de votre projet. Aucun plan ni compte rendu n'est produit à ce stade.",
  },
  {
    nom: 'Visite-conseil',
    prix: '250 à 450 € HT',
    min: 250,
    max: 450,
    detail:
      "Une visite d'une heure à une heure et demie sur place, suivie d'un rapport de visite synthétique. Le prix dépend de la complexité du projet et de la distance.",
  },
  {
    nom: 'Esquisse',
    prix: '800 à 2 500 € HT',
    min: 800,
    max: 2500,
    detail:
      "Forfait comprenant le relevé de l'existant, les plans de l'état actuel et deux à trois propositions d'aménagement en plan. Selon votre besoin, une estimation du coût des travaux poste par poste. Le montant dépend de la surface, de la complexité du projet et de la nécessité d'un chiffrage.",
    plus: "Option croquis à la main : 10 % du montant de l'esquisse.",
  },
  {
    nom: 'Mission complète',
    prix: '10 à 15 % du montant HT des travaux',
    detail:
      "Après l'esquisse : avant-projet, dossier de consultation des entreprises, analyse et négociation des devis, marchés de travaux, planning, puis suivi du chantier jusqu'à la réception et la levée des réserves.",
    plus:
      'Exemple : pour 100 000 € HT de travaux à 12 %, les honoraires sont de 12 000 € HT, dont environ 60 % pour la conception et la consultation des entreprises, et 40 % pour le suivi de chantier.',
  },
  {
    nom: 'Mobilier sur mesure',
    prix: 'Compris dans la mission complète',
    detail:
      'Le mobilier dessiné sur mesure est ajouté au montant des travaux et suit le même pourcentage. Seule une pièce exceptionnellement complexe peut faire l’objet d’un supplément, annoncé à l’avance.',
  },
  {
    nom: 'Déclaration préalable',
    prix: '500 à 1 000 € HT',
    min: 500,
    max: 1000,
    detail:
      "Plans et dossier administratif à déposer en mairie, lorsque les travaux modifient l'aspect extérieur : façade, ouvertures, toiture. Proposée dans le cadre d'un projet.",
  },
];

export type Etape = { titre: string; duree?: string; texte: string; recu: string };

export const etapes: Etape[] = [
  {
    titre: 'Premier rendez-vous',
    duree: 'Environ une heure, gratuit',
    texte:
      "Nous faisons connaissance. Vous me parlez de votre projet, de vos envies ou du problème que vous n'arrivez pas à résoudre, et je vous explique comment je peux vous aider.",
    recu: 'Une proposition d’honoraires adaptée à votre demande. Aucun travail ne commence sans contrat signé.',
  },
  {
    titre: 'Relevé et esquisse',
    duree: '2 à 3 semaines',
    texte:
      "Je relève l'existant sur place, en une à trois heures, et je vous envoie rapidement les plans de l'état actuel. Je dessine ensuite une à trois propositions d'aménagement. Un ou deux allers-retours suffisent en général pour trouver la bonne piste.",
    recu: "Les plans de l'existant, une à trois propositions en plan au 1/100 et, si vous le souhaitez, une estimation du coût des travaux poste par poste.",
  },
  {
    titre: 'Avant-projet',
    duree: 'Environ un mois',
    texte:
      "Nous précisons tout : dimensions, aménagements, matériaux, teintes. À la fin de cette phase, les plans sont arrêtés et le projet est prêt à être chiffré par les entreprises.",
    recu: 'Des plans détaillés avec les premiers détails de conception, un budget estimatif détaillé, un premier planning des travaux et, selon le projet, des croquis.',
  },
  {
    titre: 'Consultation des entreprises',
    duree: 'Environ deux mois',
    texte:
      "Je prépare le dossier de consultation : plans détaillés, descriptif lot par lot, planning et diagnostics nécessaires (amiante, structure). Je consulte des artisans de confiance, je fais corriger les devis et je les compare de façon impartiale.",
    recu: 'Une synthèse des offres, le prix lot par lot et un budget global précis, puis les marchés de travaux à signer.',
  },
  {
    titre: 'Chantier',
    duree: 'De deux mois à un an selon les travaux',
    texte:
      'Je coordonne les artisans et je suis le chantier jusqu’au bout, pour que ce qui a été dessiné soit réalisé avec soin.',
    recu: 'Un compte rendu de chantier chaque semaine.',
  },
  {
    titre: 'Réception des travaux',
    duree: 'Une visite d’environ deux heures',
    texte:
      "Nous faisons ensemble le tour complet du chantier et nous notons chaque réserve : une finition de plinthe, une reprise de peinture, un meuble à ajuster. Les entreprises ont ensuite deux à trois semaines pour les lever.",
    recu: 'Le procès-verbal de réception. Les garanties de parfait achèvement, biennale et décennale démarrent à cette date.',
  },
];

export type Question = { q: string; r: string };

export const faq: Question[] = [
  {
    q: "Combien coûte un architecte d'intérieur à Grenoble ?",
    r: "Mes honoraires se font en deux temps. L'esquisse (relevé, plans de l'existant et propositions d'aménagement) est un forfait de 800 à 2 500 € HT selon la surface et la complexité. Pour une mission complète, je suis ensuite rémunéré au pourcentage du montant hors taxe des travaux, généralement entre 10 et 15 %. Ce coût est souvent compensé par les économies réalisées : un projet bien préparé et des devis vérifiés limitent les mauvaises surprises et les suppléments en cours de chantier.",
  },
  {
    q: 'Quelle différence entre un architecte, un architecte d’intérieur et un décorateur ?',
    r: "L'architecte conçoit des bâtiments, du neuf à la réhabilitation, et intervient surtout sur les projets soumis à permis de construire. L'architecte d'intérieur se concentre sur l'intérieur : il repense l'agencement d'un lieu de vie dans le détail et suit les travaux. Le décorateur s'occupe de la décoration et du choix du mobilier. Diplômé architecte HMONP, je peux aussi intervenir ponctuellement sur la structure, par exemple pour ouvrir un mur porteur ou créer une baie, et déposer les autorisations nécessaires, tant que le projet ne demande pas de permis de construire. Je ne fais pas de décoration.",
  },
  {
    q: 'Faut-il une autorisation pour mes travaux ?',
    r: "Cela dépend des travaux. En copropriété, toute intervention sur la structure doit être votée en assemblée générale. Si les travaux modifient l'aspect extérieur (façade, fenêtres, toiture), une déclaration préalable en mairie est au minimum nécessaire. Je peux préparer ce dossier dans le cadre de votre projet.",
  },
  {
    q: 'Combien de temps dure la rénovation d’un appartement ?',
    r: "Le chantier dure d'un mois pour un rafraîchissement sur une petite surface jusqu'à un an pour une rénovation lourde. Il faut y ajouter les phases de conception et de consultation des entreprises, dont la durée dépend de l'ampleur du projet et du rythme de vos décisions.",
  },
  {
    q: 'Peut-on vous confier seulement les plans ?',
    r: "Oui. Vous pouvez me confier uniquement l'esquisse : relevé, plans de l'existant et propositions d'aménagement. La mission peut ensuite être prolongée, au cas par cas.",
  },
  {
    q: 'Travaillez-vous avec vos artisans ou avec les miens ?',
    r: "Je n'ai aucun lien commercial avec les artisans : je les choisis librement. Au fil des projets, j'ai constitué une équipe fidèle d'artisans locaux fiables, soigneux et réactifs. Si vous connaissez des artisans, nous pouvons aussi travailler avec eux.",
  },
  {
    q: 'Comment se passe le premier rendez-vous ?',
    r: "C'est avant tout une rencontre. Pendant environ une heure, chez vous ou à l'agence, vous me présentez votre projet ou le problème à résoudre, et je vous explique comment je peux y répondre. Ce premier rendez-vous est gratuit et sans engagement.",
  },
  {
    q: 'Intervenez-vous en dehors de Grenoble ?',
    r: "Oui, régulièrement. J'interviens à Grenoble et dans ses environs, en Isère. Pour un projet plus éloigné, contactez-moi : nous en parlerons, en tenant compte des frais de déplacement.",
  },
  {
    q: 'Êtes-vous assuré ?',
    r: "Oui. J'ai une assurance de responsabilité civile professionnelle, et une assurance de responsabilité décennale est souscrite pour chaque projet.",
  },
  {
    q: 'Dans quels délais pouvez-vous commencer ?',
    r: "Je peux généralement réaliser le relevé et démarrer une esquisse sous deux semaines. Pour une mission complète, comptez environ un mois avant le démarrage, selon les périodes.",
  },
];
