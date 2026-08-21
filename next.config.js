/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is the standalone page in public/mockup.html until the React port
  // lands. beforeFiles runs ahead of Next's route handlers, so it wins over
  // app/page.tsx; an afterFiles rewrite would silently lose to it.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/mockup.html' }],
      afterFiles: [],
      fallback: [],
    }
  },
  images: {
    domains: ['github.com', 'linkedin.com'],
  },
  // Performance optimizations
  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
}

module.exports = nextConfig
