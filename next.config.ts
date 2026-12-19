import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              icon: true,
            },
          },
        ],
        as: '*.js',
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.nasa.gov',
      },
      {
        protocol: 'https',
        hostname: 'spacepolicyonline.com'
      },
      {
        protocol: 'https',
        hostname: 'assets.science.nasa.gov',
      },
      {
        protocol: 'https',
        hostname: 'europeanspaceflight.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.arstechnica.net',
      },
      {
        protocol: 'https',
        hostname: 'www.nasaspaceflight.com',
      },
      {
        protocol: 'https',
        hostname: 'spaceflightnow.com',
      },
      {
        protocol: 'https',
        hostname: 'thespacedevs-dev.nyc3.digitaloceanspaces.com',
      },
    ],
  },
  allowedDevOrigins: ['192.168.1.17'],
};

export default nextConfig;
