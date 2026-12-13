import type { NextConfig } from "next";

// Die alten Adressen der Kategorieseiten leiten auf die neuen Werkgruppen um
const legacyRoutes: Record<string, string> = {
  "Surreale Kunst": "surreale-kunst",
  Menschen: "menschen",
  Landschaften: "landschaften",
  Autos: "autos",
  Stillleben: "stillleben",
  Tiere: "tiere",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(legacyRoutes).map(([name, slug]) => ({
      source: `/${encodeURIComponent(name)}`,
      destination: `/werke/${slug}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
