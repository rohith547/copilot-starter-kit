/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/copilot-starter-kit',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
