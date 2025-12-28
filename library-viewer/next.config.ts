import type { NextConfig } from "next";

const repositoryName = process.env.REPOSITORY_NAME
  ? `/${process.env.REPOSITORY_NAME}`
  : undefined;

const nextConfig: NextConfig = {
  assetPrefix: repositoryName,
  basePath: repositoryName,
  output: "export",
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
