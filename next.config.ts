import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  experimental: {
    agentUpgrade: 'security',
  },

  serverExternalPackages: ['@prisma/client', 'pg', 'prisma'],

  turbopack: {
    resolveAlias: {
      '@prisma/client': './src/generated/prisma',
    },
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
      },
    ],
  },

  allowedDevOrigins: process.env.MY_LOCAL_DEV_IP ? [process.env.MY_LOCAL_DEV_IP] : undefined,
};

export default nextConfig;
