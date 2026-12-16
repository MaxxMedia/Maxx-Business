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
        source: "/portfolio/cisco-world-of-solutions-2024",
        destination: "/portfolio/metrologyupdate-digital-platform",
        permanent: true,
      },
      {
        source: "/portfolio/pri-in-person-2024",
        destination: "/portfolio/maxx-industrial-print-magazines",
        permanent: true,
      },
      {
        source: "/portfolio/swift-at-sibos-2023",
        destination: "/portfolio/diemex-flagship-pavilion",
        permanent: true,
      },
      {
        source: "/portfolio/sibos",
        destination: "/portfolio/diemex-industrial-media-hub",
        permanent: true,
      },
      {
        source: "/portfolio/swift-stand-at-sibos",
        destination: "/portfolio/diemex-flagship-pavilion",
        permanent: true,
      },
      {
        source: "/portfolio/sibos-frankfurt",
        destination: "/portfolio/toolingtrends-digital-platform",
        permanent: true,
      },
      {
        source: "/portfolio/cisco-live-world-of-solutions",
        destination: "/portfolio/metrologyupdate-digital-platform",
        permanent: true,
      },
      {
        source: "/portfolio/motability-scheme-live",
        destination: "/portfolio/fitness-fest-expo",
        permanent: true,
      },
      {
        source: "/portfolio/pri-in-person",
        destination: "/portfolio/maxx-industrial-print-magazines",
        permanent: true,
      },
      {
        source: "/portfolio/rcog-world-congress-2025",
        destination: "/portfolio/indiametexpo-media-campaigns",
        permanent: true,
      },
      {
        source: "/portfolio/denza-rpo-80th-anniversary-gala",
        destination: "/portfolio/diemex-title-sponsorship",
        permanent: true,
      },
      {
        source: "/portfolio/sibos-sponsorship",
        destination: "/portfolio/diemex-outdoor-venue-branding",
        permanent: true,
      },
      {
        source: "/portfolio/cisco-world-of-solutions-sponsorship",
        destination: "/portfolio/indiametexpo-conference-sponsorship",
        permanent: true,
      },
      {
        source: "/portfolio/later-life-lending-summit-sponsorship",
        destination: "/portfolio/indiametexpo-brand-partnerships",
        permanent: true,
      },
      {
        source: "/portfolio/fitness-fest-brand-partnership",
        destination: "/portfolio/indiametexpo-brand-partnerships",
        permanent: true,
      },
      {
        source: "/cisco-world-of-solutions-live-theatres",
        destination: "/portfolio/cisco-world-of-solutions-live-theatres",
        permanent: true,
      },
      {
        source: "/post-event-report",
        destination: "/news/post-event-report",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
