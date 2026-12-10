import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Zelfde URL-vorm als de oude WordPress-site (/prijslijst/ met slash), zodat er geen ranking verloren gaat.
  trailingSlash: true,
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
