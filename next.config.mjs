/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    missingSuspenseWithCSRBailout: false,
    images: {
      domains: ["tailwindui.com"],
    },
  },
};

export default nextConfig;
