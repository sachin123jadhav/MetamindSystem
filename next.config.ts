import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // The live site's Services address, so existing links keep working.
  redirects: async () => [{ source: "/service", destination: "/services", permanent: true }],
  cacheComponents: true,
  partialPrefetching: true,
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
