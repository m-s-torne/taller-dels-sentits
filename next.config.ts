import type { NextConfig } from "next";

const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'X-Frame-Options',        value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy',        value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy',     value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    root: __dirname,
  },
  images: {
    // AVIF primer: pesa forca menys que WebP en fotografia.
    formats: ['image/avif', 'image/webp'],
    // Per defecte deviceSizes comenca a 640px: en un mobil de 390px amb DPR 2
    // Next acabava servint el candidat de 828px per a una imatge de 200px.
    deviceSizes: [256, 384, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 200, 256, 384],
    // Next 16 exigeix declarar aqui les qualitats que els components poden usar:
    // un quality={72} sense aquesta llista s'ignora silenciosament i cau a 75.
    qualities: [72, 75],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
