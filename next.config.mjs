/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'static.wixstatic.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/services/mind-body',
        destination: '/services/mind-skin',
        permanent: true,
      },
      {
        source: '/services/mind-body/:slug*',
        destination: '/services/mind-skin/:slug*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
