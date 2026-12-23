import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Allow the Tailscale hostname so client JS works when the demo
  // is opened via http://t3code:3000 instead of localhost.
  allowedDevOrigins: ['t3code'],
  // Exhibit is the product's old name; keep links to its page working.
  async redirects() {
    return [
      {
        source: '/docs/what-is-exhibit',
        destination: '/docs/what-is-jigsmith',
        permanent: true,
      },
      {
        source: '/docs/what-is-exhibit.md',
        destination: '/docs/what-is-jigsmith.md',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/docs/:path*.md',
        destination: '/llms.mdx/docs/:path*.md',
      },
      {
        source: '/docs/:path*.txt',
        destination: '/llms.mdx/docs/:path*.txt',
      },
    ];
  },
};

export default withMDX(config);
