/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },
  images: {
    remotePatterns: [{ hostname: "tailwindui.com" }],
  },
};

export default nextConfig;
