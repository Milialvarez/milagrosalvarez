import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Los artículos se leen del disco (content/articles); se fuerza a incluirlos en el deploy.
  outputFileTracingIncludes: {
    "/": ["./content/**/*"],
    "/articulos/[slug]": ["./content/**/*"],
  },
};

export default nextConfig;
