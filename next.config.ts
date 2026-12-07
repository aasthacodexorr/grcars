import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // ignoreBuildErrors: true,
  },

  allowedDevOrigins: ["192.168.1.7"],

  devIndicators: false,

  // Keep *.vercel.app deployments (production alias and previews) out of search
  // results. Only the real domain should be indexed. Google must still be able to
  // crawl these URLs to see the noindex header, so robots.txt is left open.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },

  images: {
    deviceSizes: [480, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    formats: ['image/webp'],

    remotePatterns: [
      {
        protocol: "https",
        hostname: "zopsoftware-asset.b-cdn.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "grcars.b-cdn.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "phaeton.b-cdn.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "blog.grcars.ca",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "zd-website.b-cdn.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cardora.ca",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.cardora.ca",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "prod.pictures.autoscout24.net",
        pathname: "/**",
      },
    ],
    qualities: [75, 90],
  },

  async redirects() {
    return [
      // GRCars blog redirects
      {
        source: '/blogs',
        destination: 'https://blog.grcars.ca/',
        permanent: true,
      },
      {
        source: '/blogs/:slug*',
        destination: 'https://blog.grcars.ca/:slug*',
        permanent: true,
      },
      {
        source: '/blog',
        destination: 'https://blog.grcars.ca/',
        permanent: true,
      },
      {
        source: '/blog/:slug*',
        destination: 'https://blog.grcars.ca/:slug*',
        permanent: true,
      },
      // Location page aliases from content docs
      {
        source: '/used-cars-caledon',
        destination: '/used-car-dealership-caledon',
        permanent: true,
      },
      {
        source: '/used-cars-milton',
        destination: '/used-car-dealership-milton',
        permanent: true,
      },
      {
        source: '/used-car-dealer-mississauga',
        destination: '/used-car-dealership-mississauga',
        permanent: true,
      },
      {
        source: '/used-cars-brampton',
        destination: '/used-car-dealership-brampton',
        permanent: true,
      },
      {
        source: '/used-cars-toronto',
        destination: '/used-car-dealership-toronto',
        permanent: true,
      },
      {
        source: '/trade-in-my-car-in-brampton',
        destination: '/sell-my-car-brampton',
        permanent: true,
      },
      {
        source: '/trade-in-my-car-in-caledon',
        destination: '/sell-my-car-caledon',
        permanent: true,
      },
      {
        source: '/trade-in-my-car-in-milton',
        destination: '/sell-my-car-milton',
        permanent: true,
      },
      {
        source: '/trade-in-my-car-in-mississauga',
        destination: '/sell-my-car-mississauga',
        permanent: true,
      },
      {
        source: '/trade-in-my-car-in-toronto',
        destination: '/sell-my-car-toronto',
        permanent: true,
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: '/:seoUrl(used-[a-zA-Z0-9-]+)',
        destination: '/inventory',
      },
    ];
  },

  // eslint: {
  //   ignoreDuringBuilds: true,
  // },
};

export default nextConfig;
