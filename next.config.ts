import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configured for static export compatibility (GitHub Pages ready when hosting is requested later)
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
