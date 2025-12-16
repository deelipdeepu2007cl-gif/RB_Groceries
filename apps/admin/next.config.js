/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ['@reality/ui'],
    env: {
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1',
    },
};

module.exports = nextConfig;
