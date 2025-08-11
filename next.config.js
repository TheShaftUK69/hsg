/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        domains: [
            'media.api-sports.io',        // API-Football main domain
            'media-1.api-sports.io',      // API-Football CDN
            'media-2.api-sports.io',      // API-Football CDN
            'media-3.api-sports.io',      // API-Football CDN
            'via.placeholder.com'         // For placeholder images
        ]
    }
}

module.exports = nextConfig