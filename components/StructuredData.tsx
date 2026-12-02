// Server component. Emits JSON-LD so search and answer engines can read
// what Prosaria is, what it owns and what it buys, without parsing prose.

type Json = Record<string, unknown>

export default function StructuredData({ data }: { data: Json | Json[] }) {
  return (
    <script
      type="application/ld+json"
      // Content is authored here, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

const BASE = 'https://www.prosaria.co.uk'

export const organisationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${BASE}/#organisation`,
  name: 'Prosaria',
  legalName: 'South Thames Trading Company Limited',
  url: BASE,
  logo: `${BASE}/logo.png`,
  email: 'hello@prosaria.co.uk',
  telephone: '+44-20-3026-7906',
  description:
    'Prosaria owns and acquires businesses in the hobby and collectables industry in the United Kingdom, including trading cards, anime figures, statues, model kits and collectibles.',
  founder: { '@type': 'Person', name: 'Nathan Powell' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '66 Paul Street',
    addressLocality: 'London',
    postalCode: 'EC2A 4NA',
    addressCountry: 'GB',
  },
  areaServed: { '@type': 'Country', name: 'United Kingdom' },
  subOrganization: {
    '@type': 'Organization',
    name: 'Sultan of Statues',
    url: 'https://www.sultanofstatues.com',
    description:
      'UK dealer in pre-owned collectible resin and polystone statues. Owned and operated by Prosaria.',
  },
  knowsAbout: [
    'Trading card shops',
    'Collectables businesses',
    'Hobby and collectables acquisitions',
    'Business succession',
    'Anime figures and statues',
    'Model kits and Gunpla',
  ],
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BASE}/#website`,
  url: BASE,
  name: 'Prosaria',
  publisher: { '@id': `${BASE}/#organisation` },
  inLanguage: 'en-GB',
}

// Mirrors the on-page FAQ exactly. If the copy changes, change both.
export function faqSchema(items: { q: string; a: string }[], pageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}
