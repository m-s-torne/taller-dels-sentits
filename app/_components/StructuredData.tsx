import { siteConfig } from '@/app/_lib/siteConfig';

/* Si tenim carrer i codi postal, emetem un PostalAddress desglossat (el que
   Google fa servir per situar el negoci al mapa). Si no, l'adreça en text pla. */
const address =
    siteConfig.businessStreet && siteConfig.businessPostalCode
        ? {
              '@type': 'PostalAddress',
              streetAddress: siteConfig.businessStreet,
              addressLocality: 'Vilanova i la Geltrú',
              addressRegion: 'Barcelona',
              postalCode: siteConfig.businessPostalCode,
              addressCountry: 'ES',
          }
        : siteConfig.businessAddress;

const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.businessName,
    description:
        "Centre d'artteràpia i expressió plàstica a Vilanova i la Geltrú. Acompanyament a través de l'art com a cura del viure.",
    url: siteConfig.siteUrl,
    email: siteConfig.contactEmail,
    telephone: siteConfig.contactPhone,
    address,
    areaServed: 'Vilanova i la Geltrú',
    image: `${siteConfig.siteUrl}/api/og`,
};

export function StructuredData() {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
    );
}
