import type { NextConfig } from "next";
import { basePath } from "./src/lib/paths";

const nextConfig: NextConfig = {
  // During editing, removed Wiki routes should reach notFound() in the dev server.
  output: process.env.NODE_ENV === "development" ? undefined : "export",
  trailingSlash: true,
  basePath,
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  images: {
    unoptimized: true,
    qualities: [75, 90],
  },
};

export default nextConfig;
