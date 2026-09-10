import type { MetadataRoute } from 'next';
import { siteConfig } from './_lib/siteConfig';

const routes = [
    { path: '', priority: 1 },
    { path: '/artterapia', priority: 0.8 },
    { path: '/artperdins', priority: 0.8 },
    { path: '/serveis-externs', priority: 0.8 },
    { path: '/qui-som', priority: 0.7 },
    { path: '/contacte', priority: 0.7 },
    { path: '/avis-legal', priority: 0.3 },
    { path: '/privacitat', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();

    return routes.map(({ path, priority }) => ({
        url: `${siteConfig.siteUrl}${path}`,
        lastModified,
        changeFrequency: 'monthly',
        priority,
    }));
}
