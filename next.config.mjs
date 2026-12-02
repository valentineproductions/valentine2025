/** @type {import('next').NextConfig} */
// const nextConfig = {};

export const nextConfig = {
    reactStrictMode: true,
    trailingSlash: false, // Prevent href mismatch: server /work vs client /work/
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'cdn.sanity.io',
        },
      ],
    },
    async redirects() {
      return [
        {
          source: '/talent',
          destination: '/directors',
          permanent: true,
        },
        {
          source: '/talent/:path*',
          destination: '/directors/:path*',
          permanent: true,
        },
        {
          source: '/about',
          destination: '/information',
          permanent: true,
        },
        {
          source: '/about/:path*',
          destination: '/information/:path*',
          permanent: true,
        },
        {
          source: '/directors/cooper-gun-davis',
          destination: '/directors/cooper-gunn-davis',
          permanent: true,
        },
        {
          source: '/directors/cooper-gun-davis/:path*',
          destination: '/directors/cooper-gunn-davis/:path*',
          permanent: true,
        },
        {
          source: '/directors/ethan-mcclean',
          destination: '/directors/ethan-mclean',
          permanent: true,
        },
        {
          source: '/directors/ethan-mcclean/:path*',
          destination: '/directors/ethan-mclean/:path*',
          permanent: true,
        },
      ];
    },
  };

export default nextConfig;
