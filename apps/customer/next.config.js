/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ['@reality/ui'],
    reactStrictMode: true,
    images: {
        domains: ['localhost'],
    },
    env: {
        NEXT_PUBLIC_API_URL: process.env.API_URL || 'http://localhost:3001',
    },
}

module.exports = nextConfig
