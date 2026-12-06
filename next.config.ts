import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Static export, so the site can be hosted on GitHub Pages (a user site at
  // https://<username>.github.io needs no basePath). Image optimisation needs a
  // server, so images are served as they are.
  output: "export",
  images: { unoptimized: true },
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
