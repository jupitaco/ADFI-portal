import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const drupalBaseUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || "https://echolabstechnologies.com"
).replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["adfiportal.online", "echolabstechnologies.com"],
  },
  async rewrites() {
    return [
      {
        source: "/drupal-api/:path*",
        destination: `${drupalBaseUrl}/:path*`,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
