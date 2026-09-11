import { siteConfig } from '@/app/_lib/siteConfig';

/* ponytail: businessAddress és una cadena plana a siteConfig, així que address
   va com a text. Desglossar-la en PostalAddress (streetAddress, postalCode...)
   demanaria camps que no tenim. */
const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.businessName,
    description:
        "Centre d'artteràpia i expressió plàstica a Vilanova i la Geltrú. Acompanyament a través de l'art com a cura del viure.",
    url: siteConfig.siteUrl,
    email: siteConfig.contactEmail,
    telephone: siteConfig.contactPhone,
    address: siteConfig.businessAddress,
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
