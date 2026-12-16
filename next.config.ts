import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/our-work/professional-conference-organiser",
        destination: "/our-work/conferences",
        permanent: true,
      },
      {
        source: "/portfolio/fitness-fest-brand-partnership",
        destination: "/portfolio/indiametexpo-brand-partnerships",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
