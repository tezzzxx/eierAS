import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents/partialPrefetching er av: nonce-basert CSP krever dynamisk rendering,
  // og Next sin CSP-guide sier at Partial Prerendering ikke virker med nonce.
  // Hindrer at `next dev` lager AGENTS.md i repoet.
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
