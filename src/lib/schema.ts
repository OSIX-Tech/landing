// schema.org JSON-LD. The Organization and WebSite nodes are emitted once per page by
// BaseLayout; page builders reference them by @id instead of repeating them.
import { org, founders, ORG_ID, WEBSITE_ID, SITE_URL, absolute } from '../site';
import type { Faq } from './content';
import { plain } from './content';

export type JsonLd = Record<string, unknown>;

export function siteGraph(): JsonLd[] {
  return [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG_ID,
      name: org.name,
      legalName: org.legalName,
      url: `${SITE_URL}/`,
      // Square, opaque and 512 px: the format answer engines and knowledge panels read.
      // The white header wordmark (logo_w.png) is invisible on light surfaces, so it is
      // never declared here.
      logo: {
        '@type': 'ImageObject',
        '@id': `${SITE_URL}/#logo`,
        url: absolute('/brand-logo-512.png'),
        contentUrl: absolute('/brand-logo-512.png'),
        width: 512,
        height: 512,
        caption: org.name,
      },
      image: absolute('/og-image.png'),
      description: org.description,
      email: org.email,
      telephone: org.phone,
      foundingDate: org.foundingDate,
      address: {
        '@type': 'PostalAddress',
        streetAddress: org.address.street,
        addressLocality: org.address.locality,
        addressRegion: org.address.region,
        postalCode: org.address.postalCode,
        addressCountry: org.address.country,
      },
      geo: { '@type': 'GeoCoordinates', ...org.geo },
      areaServed: [
        { '@type': 'Country', name: 'España' },
        { '@type': 'AdministrativeArea', name: 'Galicia' },
      ],
      knowsAbout: org.knowsAbout,
      sameAs: org.sameAs,
      founder: founders.map((f) => ({ '@id': `${absolute('/nosotros/')}#${f.id}` })),
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: org.email,
        telephone: org.phone,
        availableLanguage: ['es', 'gl'],
        url: absolute('/contacto/'),
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: org.name,
      url: `${SITE_URL}/`,
      inLanguage: 'es',
      publisher: { '@id': ORG_ID },
    },
    ...founders.map((f) => ({
      '@type': 'Person',
      '@id': `${absolute('/nosotros/')}#${f.id}`,
      name: f.name,
      jobTitle: f.jobTitle,
      url: `${absolute('/nosotros/')}#${f.id}`,
      worksFor: { '@id': ORG_ID },
      sameAs: f.sameAs,
    })),
  ];
}

export function breadcrumbs(items: { name: string; path: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function faqPage(path: string, faqs: Faq[]): JsonLd | null {
  if (!faqs.length) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${absolute(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: plain(f.question),
      acceptedAnswer: { '@type': 'Answer', text: plain(f.answer) },
    })),
  };
}

export const personId = (memberId: string) => `${absolute('/nosotros/')}#${memberId}`;

export function article(opts: {
  path: string;
  headline: string;
  description: string;
  published: string;
  modified: string;
  section?: string;
  authorId?: string;
  image?: string;
}): JsonLd {
  const url = absolute(opts.path);
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: opts.headline,
    description: opts.description,
    url,
    mainEntityOfPage: url,
    inLanguage: 'es',
    datePublished: opts.published,
    dateModified: opts.modified,
    articleSection: opts.section,
    image: opts.image ?? absolute('/og-image.png'),
    author: opts.authorId ? { '@id': opts.authorId } : { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };
}

export function webPage(opts: { path: string; name: string; description: string; type?: string; modified?: string }): JsonLd {
  const url = absolute(opts.path);
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: 'es',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    ...(opts.modified ? { dateModified: opts.modified } : {}),
  };
}

/** HowTo markup for guides whose body walks through numbered steps. The step names and
 *  texts mirror the visible ordered list, so the markup never says more than the page. */
export function howTo(opts: {
  path: string;
  name: string;
  description: string;
  steps: { name: string; text: string }[];
}): JsonLd {
  const url = absolute(opts.path);
  return {
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name: opts.name,
    description: opts.description,
    step: opts.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
      url: `${url}#howto-${i + 1}`,
    })),
  };
}

/** A Service node for a city page: the same provider as the site-wide Organization, but
 *  scoped to one city or region, so the page reads as a provider entry for that place
 *  instead of a generic guide. `areaServed` mirrors what the visible copy promises. */
export function cityService(opts: {
  path: string;
  name: string;
  description: string;
  serviceType: string;
  city: string;
  region?: string;
}): JsonLd {
  const url = absolute(opts.path);
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url,
    provider: { '@id': ORG_ID },
    areaServed: [
      { '@type': 'City', name: opts.city },
      ...(opts.region ? [{ '@type': 'AdministrativeArea', name: opts.region }] : []),
      { '@type': 'Country', name: 'España' },
    ],
  };
}

/** The Dataset that describes the study behind a page. Only emit it where the page itself
 *  carries the dataset (the study guide): every variable here is shown on the page, and
 *  `includedInDataCatalog` stays unset until a real catalog exists. */
export function studyDataset(opts: {
  path: string;
  name: string;
  description: string;
  modified: string;
  pageUrl: string;
  distributionUrl: string;
}): JsonLd {
  const url = absolute(opts.path);
  return {
    '@type': 'Dataset',
    '@id': `${url}#dataset`,
    name: opts.name,
    description: opts.description,
    url,
    inLanguage: 'es',
    creator: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isAccessibleForFree: true,
    license: 'https://creativecommons.org/licenses/by/4.0/',
    dateModified: opts.modified,
    temporalCoverage: '2026-02-09/2026-09-08',
    spatialCoverage: { '@type': 'Country', name: 'España' },
    variableMeasured: [
      'Tiempo por documento desde la foto al Excel (mediana, segundos)',
      'Tiempo por correo comercial hasta la propuesta lista (mediana, segundos)',
      'Volumen de ficheros y correos procesados',
      'Error técnico del flujo y fallos de lectura de adjuntos',
      'Coste de IA por alumno y curso',
      'Adopción de IA en empresas españolas según EBAE, ONTSI y OCDE',
    ],
    measurementTechnique: 'Agregados de producción, logs y metadatos de los sistemas, revisados en solo lectura y sin datos personales',
    isPartOf: { '@id': `${opts.pageUrl}#article` },
    distribution: {
      '@type': 'DataDownload',
      encodingFormat: 'application/pdf',
      contentUrl: opts.distributionUrl,
    },
  };
}
