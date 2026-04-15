/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      {
        source: '/about-me',
        destination: '/alice-bd',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
