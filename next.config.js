/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Sultan of Statues product photography is served from the Shopify CDN.
    // Referencing it there rather than copying files in means a product photo
    // updated in Shopify updates here too, with one source of truth.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
        pathname: '/s/files/**',
      },
    ],
  },
}

module.exports = nextConfig
