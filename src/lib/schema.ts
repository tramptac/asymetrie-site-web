// Données structurées (schema.org) lues par Google et par les IA.
import { studio, formation, tarifs, faq } from '../data/studio';

const base = studio.url;
export const ids = {
  site: `${base}/#site`,
  studio: `${base}/#studio`,
  robin: `${base}/le-studio/#robin`,
};

export function siteWeb() {
  return {
    '@type': 'WebSite',
    '@id': ids.site,
    url: `${base}/`,
    name: studio.nom,
    inLanguage: 'fr-FR',
    publisher: { '@id': ids.studio },
  };
}

export function entreprise() {
  return {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': ids.studio,
    name: studio.denomination,
    alternateName: studio.nom,
    description:
      "Studio d'architecture d'intérieur à Grenoble : rénovation d'appartements et de maisons, de l'esquisse au suivi de chantier, et mobilier sur mesure.",
    url: `${base}/`,
    logo: `${base}/favicon.svg`,
    image: `${base}/og-asymetrie.jpg`,
    telephone: studio.telephoneIntl,
    email: studio.email,
    foundingDate: studio.creation,
    founder: { '@id': ids.robin },
    address: {
      '@type': 'PostalAddress',
      streetAddress: studio.adresse.rue,
      postalCode: studio.adresse.codePostal,
      addressLocality: studio.adresse.ville,
      addressRegion: studio.adresse.region,
      addressCountry: studio.adresse.pays,
    },
    areaServed: [
      { '@type': 'City', name: 'Grenoble' },
      { '@type': 'AdministrativeArea', name: 'Isère' },
    ],
    knowsAbout: [
      "Architecture d'intérieur",
      "Rénovation d'appartement",
      'Rénovation de maison',
      'Réhabilitation de bâtiments anciens',
      'Mobilier sur mesure',
      'Suivi de chantier',
    ],
    sameAs: Object.values(studio.reseaux),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Honoraires',
      itemListElement: tarifs.map((t) => ({
        '@type': 'Offer',
        name: t.nom,
        description: `${t.prix}. ${t.detail}`,
        ...(t.min !== undefined
          ? {
              priceSpecification: {
                '@type': 'PriceSpecification',
                priceCurrency: 'EUR',
                minPrice: t.min,
                maxPrice: t.max,
                valueAddedTaxIncluded: false,
              },
            }
          : {}),
      })),
    },
  };
}

export function personne() {
  return {
    '@type': 'Person',
    '@id': ids.robin,
    name: studio.personne,
    jobTitle: "Architecte d'intérieur",
    description: `${studio.titre}, fondateur du studio ${studio.nom} à Grenoble.`,
    worksFor: { '@id': ids.studio },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: "École nationale supérieure d'architecture de Grenoble",
      alternateName: 'ENSAG',
    },
    hasCredential: formation.map((f) => ({
      '@type': 'EducationalOccupationalCredential',
      name: f.intitule,
      dateCreated: String(f.annee),
    })),
    sameAs: [studio.reseaux.linkedin],
  };
}

export function questions() {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.r },
    })),
  };
}

export function filAriane(etapes: { nom: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: etapes.map((e, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: e.nom,
      item: `${base}${e.url}`,
    })),
  };
}
