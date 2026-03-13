import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/alt-salon",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
