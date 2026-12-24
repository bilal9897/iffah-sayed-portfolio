/** @type {import('next').NextConfig} */
const nextConfig = {
  cleanDistDir: false,
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  devIndicators: false,
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    cpus: 1,
    agentUpgrade: 'security',
  },
};

export default nextConfig;
