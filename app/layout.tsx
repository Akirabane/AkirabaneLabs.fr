import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://akirabanelabs.fr";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Akirabane Labs — Studio de développement web indépendant",
    template: "%s · Akirabane Labs",
  },
  description:
    "Création de sites vitrines, applications web sur mesure, refontes et audits techniques. Un développeur fullstack indépendant, du brief à la mise en ligne.",
  keywords: [
    "développeur web freelance",
    "création site vitrine",
    "application web sur mesure",
    "refonte site internet",
    "audit technique web",
    "développeur fullstack France",
    "studio web indépendant",
    "site web professionnel",
  ],
  authors: [{ name: "Akirabane Labs" }],
  creator: "Akirabane Labs",
  publisher: "Akirabane Labs",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Akirabane Labs",
    title: "Akirabane Labs — Studio de développement web indépendant",
    description:
      "Sites vitrines, applications web, refontes. Un développeur fullstack indépendant qui prend votre projet en charge de A à Z.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Akirabane Labs — Studio de développement web",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akirabane Labs — Studio web indépendant",
    description: "Sites vitrines, applications web, refontes. Du brief à la mise en ligne.",
    images: ["/opengraph-image.png"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141e33",
};

// ─── JSON-LD Structured Data ────────────────────────────────────────────────
// @graph = plusieurs schemas dans une seule balise → parsing Google optimal
// Rendu côté serveur (pas de next/script) → présent dès le premier byte HTML
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    // 1. Organisation / Service professionnel
    {
      "@type": ["ProfessionalService", "Organization"],
      "@id": `${SITE_URL}/#organization`,
      name: "Akirabane Labs",
      legalName: "Akirabane Labs",
      description:
        "Studio de développement web indépendant. Création de sites vitrines, applications web sur mesure, refontes et audits techniques. Un seul interlocuteur, du brief à la mise en ligne.",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/favicon.svg`,
        contentUrl: `${SITE_URL}/favicon.svg`,
      },
      image: `${SITE_URL}/opengraph-image.png`,
      email: "contact@akirabanelabs.fr",
      areaServed: [{ "@type": "Country", name: "France" }],
      priceRange: "€€",
      currenciesAccepted: "EUR",
      paymentAccepted: "Virement bancaire",
      knowsLanguage: ["fr", "en"],
      founder: { "@id": `${SITE_URL}/#person` },
      serviceType: [
        "Création de site vitrine",
        "Développement application web sur mesure",
        "Refonte de site internet",
        "Audit technique et performance web",
      ],
      offers: [
        {
          "@type": "Offer",
          name: "Site vitrine simple",
          description: "Site one-page optimisé, SEO de base, mise en ligne incluse.",
          price: "750",
          priceCurrency: "EUR",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "750",
            priceCurrency: "EUR",
            valueAddedTaxIncluded: true,
          },
        },
        {
          "@type": "Offer",
          name: "Site vitrine complet",
          description: "Site multi-sections, SEO optimisé, formulaire de contact, 1 mois de suivi.",
          price: "1500",
          priceCurrency: "EUR",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "1500",
            priceCurrency: "EUR",
            valueAddedTaxIncluded: true,
          },
        },
        {
          "@type": "Offer",
          name: "Vitrine multi-pages premium",
          description: "Site multi-pages, SEO sémantique, identité visuelle, contenu travaillé.",
          price: "3000",
          priceCurrency: "EUR",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "3000",
            priceCurrency: "EUR",
            valueAddedTaxIncluded: true,
          },
        },
        {
          "@type": "Offer",
          name: "Application web sur mesure",
          description:
            "Frontend + backend complets, authentification, base de données, API, documentation, formation, 1 mois de suivi.",
          price: "6000",
          priceCurrency: "EUR",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "6000",
            priceCurrency: "EUR",
            valueAddedTaxIncluded: true,
          },
        },
      ],
    },

    // 2. Person — Joshua Benon
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Joshua Benon",
      jobTitle: "Développeur fullstack indépendant",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      url: SITE_URL,
      email: "contact@akirabanelabs.fr",
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Tailwind CSS",
        "Développement web",
        "SEO technique",
        "Performance web",
        "Vercel",
      ],
    },

    // 3. WebSite
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Akirabane Labs",
      description:
        "Studio de développement web indépendant. Sites vitrines, applications web, refontes.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "fr-FR",
    },

    // 4. FAQPage — rich snippets Google (résultats enrichis)
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Combien coûte un site vitrine ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Un site vitrine simple (one-page) démarre à 750 € TTC. Un site vitrine complet professionnel à partir de 1 500 € TTC. Une vitrine multi-pages avec SEO et branding travaillés à partir de 3 000 € TTC. Chaque devis est ferme et détaillé, sans frais cachés.",
          },
        },
        {
          "@type": "Question",
          name: "Combien coûte une application web ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Une application web sur mesure (frontend + backend) démarre à 6 000 € TTC. Le périmètre exact et le prix sont définis ensemble après un premier échange. Devis ferme avant tout engagement.",
          },
        },
        {
          "@type": "Question",
          name: "Et pour une refonte de site existant ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Le prix dépend de la complexité : type de site, niveau de refonte nécessaire, optimisation SEO, restructuration du contenu. Comptez à partir de 750 € TTC pour les interventions simples. Devis gratuit après analyse de votre site actuel.",
          },
        },
        {
          "@type": "Question",
          name: "Quels sont les délais ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Site vitrine : 2 à 4 semaines. Application web : 4 à 10 semaines selon le périmètre. Premier échange et devis sous 48h, démarrage sous 7 jours après validation.",
          },
        },
        {
          "@type": "Question",
          name: "Quels types de projets prenez-vous en charge ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sites vitrines (one-page ou multi-pages), applications web sur mesure (frontend + backend), refontes et audits techniques. Pour les entrepreneurs, TPE/PME, indépendants et porteurs de projets qui veulent un site web fiable et professionnel.",
          },
        },
        {
          "@type": "Question",
          name: "Vous travaillez seul ou en équipe ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Akirabane Labs est un studio indépendant. Vous travaillez en direct avec un seul interlocuteur, du premier échange à la mise en ligne. Pour des besoins très spécifiques (motion design, branding complet, etc.), je m'appuie ponctuellement sur des partenaires de confiance.",
          },
        },
        {
          "@type": "Question",
          name: "Et après la mise en ligne ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Vous recevez le code source complet, une documentation et une prise en main. 1 mois de suivi est inclus pour les corrections et ajustements. Ensuite, vous êtes autonome. Si vous avez besoin d'une intervention, c'est sur devis ponctuel à 70 €/h TTC.",
          },
        },
        {
          "@type": "Question",
          name: "Qui gère l'hébergement ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "L'hébergement reste à votre charge (OVH, Vercel, Netlify ou équivalent). Je vous guide pour le choix et la mise en place. Vous restez propriétaire de votre infrastructure, sans dépendance.",
          },
        },
        {
          "@type": "Question",
          name: "Comment se passe le paiement ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "30% d'acompte au lancement du projet, 70% à la livraison. Devis ferme validé avant tout démarrage, aucun frais caché.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      data-theme="dark"
      data-accent="mint"
      className={`${geistSans.variable} ${jetBrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        {/* JSON-LD rendu SSR — présent dès le premier byte, lu par Google sans JS */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
