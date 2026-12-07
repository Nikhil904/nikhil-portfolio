/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Generate static website
  output: "export",

  // GitHub repository name
  basePath: "/nikhil-portfolio",

  // GitHub Pages compatibility
  images: {
    unoptimized: true,
  },

  trailingSlash: true,
};

export default nextConfig;
