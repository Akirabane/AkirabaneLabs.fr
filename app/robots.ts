import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Exclure les routes backend (proxifiées vers Node.js) et l'admin
        disallow: [
          "/api/",
          "/admin/",
          "/admin-api/",
          "/previews/",      // contenu iframe — pas des pages réelles
          "/_not-found",     // page d'erreur interne Next.js
        ],
      },
    ],
    sitemap: "https://akirabanelabs.fr/sitemap.xml",
    host: "https://akirabanelabs.fr",
  };
}
