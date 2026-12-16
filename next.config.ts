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
        destination: "/portfolio/cisco-live-world-of-solutions",
        permanent: true,
      },
      {
        source: "/portfolio/pri-in-person-2024",
        destination: "/portfolio/pri-in-person",
        permanent: true,
      },
      {
        source: "/portfolio/swift-at-sibos-2023",
        destination: "/portfolio/swift-stand-at-sibos",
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
