/** @type {import('next').NextConfig} */
const nextConfig = {
  // Strict mode for React 18
  reactStrictMode: true,

  // No special image config needed (using base64 from localStorage)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
