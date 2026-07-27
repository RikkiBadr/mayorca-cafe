import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const githubBasePath = isGitHubPages ? "/mayorca-cafe" : "";

const nextConfig: NextConfig = {
  ...(isGitHubPages
    ? {
        output: "export",
        trailingSlash: true,
        basePath: githubBasePath,
        assetPrefix: githubBasePath,
      }
    : {}),
};

export default nextConfig;
