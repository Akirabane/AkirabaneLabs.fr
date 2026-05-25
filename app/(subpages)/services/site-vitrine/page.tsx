import type { Metadata } from "next";
import Reveal from "../../../../components/interactive/Reveal";
import Arrow from "../../../../components/ui/Arrow";

const SITE_URL = "https://akirabanelabs.fr";

export const metadata: Metadata = {
  title: "Création de site vitrine professionnel sur mesure",
  description:
    "Créez un site vitrine professionnel sur mesure avec Akirabane Labs. Design responsive, SEO optimisé, chargement rapide. À partir de 750 € TTC, livré en 2 à 4 semaines.",
  alternates: { canonical: "/services/site-vitrine" },
  keywords: [
    "création site vitrine professionnel",
    "développeur site vitrine sur mesure",
    "site web freelance",
    "site vitrine Next.js",
    "création site internet professionnel France",
  ],
  openGraph: {
    type: "website",
    url: `${SITE_URL}/services/site-vitrine`,
    title: "Création de site vitrine professionnel — Akirabane Labs",
    description:
      "Site vitrine sur mesure, responsive, SEO optimisé. À partir de 750 €. Livré en 2 à 4 semaines par un développeur fullstack indépendant.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/services/site-vitrine`,
  name: "Création de site vitrine professionnel",
  description:
    "Conception et développement de sites vitrines professionnels sur mesure. Design responsive, SEO de base inclus, mise en ligne accompagnée.",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "France" },
  offers: [
    {
      "@type": "Offer",
      name: "Site vitrine Essentiel",
      price: "750",
      priceCurrency: "EUR",
      description: "Page unique optimisée, design sur mesure, SEO de base, mise en ligne.",
    },
    {
      "@type": "Offer",
      name: "Site vitrine Professionnel",
      price: "1500",
      priceCurrency: "EUR",
      description: "Multi-sections, SEO optimisé, formulaire de contact, 1 mois de suivi.",
    },
    {
      "@type": "Offer",
      name: "Vitrine multi-pages Premium",
      price: "3000",
      priceCurrency: "EUR",
      description: "Architecture multi-pages, SEO sémantique, identité visuelle travaillée.",
    },
  ],
  serviceType: "Création de site vitrine",
};

const INCLUDES = [
  "Design responsive sur mesure (zéro template, zéro générique)",
  "Chargement rapide — score Lighthouse 90+ en standard",
  "SEO de base inclus : balises, meta descriptions, sitemap, robots.txt",
  "Formulaire de contact fonctionnel avec validation",
  "Mise en ligne accompagnée et configurée",
  "1 mois de suivi inclus pour ajustements et corrections",
  "Code source livré — vous êtes propriétaire, sans dépendance",
  "Optimisation images et lazy loading",
  "OpenGraph et preview réseaux sociaux configurés",
];

const FOR_WHO = [
  { icon: "🏪", label: "Artisans & commerçants", body: "Une vitrine claire qui présente votre activité, vos horaires, vos coordonnées. Simple, efficace, trouvable sur Google." },
  { icon: "🧑‍💼", label: "Freelances & indépendants", body: "Un site qui vous représente professionnellement, donne confiance et incite à vous contacter. Le socle de toute activité freelance crédible." },
  { icon: "🏢", label: "TPE & PME", body: "Une présence web digne de votre sérieux. Site multi-sections, témoignages, services, formulaire de contact — tout ce qu'il faut pour convertir." },
  { icon: "🌱", label: "Porteurs de projet", body: "Vous lancez votre activité et avez besoin d'une présence professionnelle rapidement, sans exploser votre budget de démarrage." },
];

const TIERS = [
  {
    tag: "Essentiel",
    price: "750 €",
    desc: "Idéal pour démarrer avec une présence propre et efficace.",
    items: ["Page unique sur mesure", "SEO de base", "Formulaire de contact", "Mise en ligne accompagnée"],
    featured: false,
    delay: "2–3 semaines",
  },
  {
    tag: "Professionnel",
    price: "1 500 €",
    desc: "Le format le plus demandé. Vitrine complète, livrée clé en main.",
    items: ["Multi-sections (services, avis, FAQ…)", "Performance 90+ Lighthouse", "Animations soignées", "1 mois de suivi inclus"],
    featured: true,
    delay: "3–4 semaines",
  },
  {
    tag: "Premium",
    price: "3 000 €",
    desc: "Pour les projets ambitieux avec contenu travaillé et SEO sémantique.",
    items: ["Architecture multi-pages", "SEO sémantique + JSON-LD", "Identité visuelle travaillée", "CMS léger si besoin"],
    featured: false,
    delay: "4–6 semaines",
  },
];

const FAQ_SV = [
  { q: "Combien de temps pour livrer un site vitrine ?", a: "2 à 3 semaines pour un site Essentiel, 3 à 4 semaines pour un site Professionnel. Le délai compte à partir de la réception de vos contenus (textes, photos). Je vous fournis un guide de contenu pour préparer ça efficacement." },
  { q: "Je n'ai pas de logo ni de charte. C'est un problème ?", a: "Non. On peut travailler avec vos éléments existants, ou je peux recommander des outils simples (Canva, Brandmark) pour partir sur des bases propres. Pour un travail de branding complet, je fais appel à des partenaires designers." },
  { q: "Mon site sera-t-il visible sur Google ?", a: "Oui — le SEO de base est systématiquement inclus : balises title, meta descriptions, structure sémantique, sitemap XML, robots.txt, OpenGraph. C'est le socle. Pour un référencement avancé avec stratégie de contenu, c'est la formule Premium." },
  { q: "Que se passe-t-il si je veux modifier le site après livraison ?", a: "1 mois de suivi est inclus dans toutes les formules. Après, les interventions sont sur devis ponctuel à 70 €/h. Vous recevez aussi le code source complet — si vous ou un autre développeur préférez gérer vous-même, c'est possible." },
  { q: "Vous gérez l'hébergement ?", a: "L'hébergement reste à votre charge (OVH, Vercel, Netlify — à partir de 5–20 €/mois). Je vous guide pour le choix et la configuration. Vous restez propriétaire de votre infrastructure, sans dépendance à un prestataire." },
];

export default function ServiceSiteVitrine() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Hero ───────────────────────────────────── */}
      <section className="page-hero" data-bg="1">
        <div className="wrap">
          <div className="service-hero-grid">
            <Reveal>
              <div style={{ display: "flex", flexDirection: "column", gap: "clamp(20px, 3vh, 32px)" }}>
                <div>
                  <a href="/services/site-vitrine" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 16, borderBottom: "none" }}>
                    <span style={{ width: 6, height: 6, background: "var(--accent)", borderRadius: 999 }} />
                    Service · Site vitrine
                  </a>
                  <h1 className="page-h1">
                    Création de site vitrine{" "}
                    <span className="serif-italic" style={{ color: "var(--accent)" }}>professionnel.</span>
                  </h1>
                </div>
                <p className="page-prose">
                  Un site vitrine conçu sur mesure pour votre activité — pas un template, pas du générique. Design soigné, chargement rapide, visible sur Google. À partir de 750 € TTC, livré en 2 à 4 semaines.
                </p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <a href="/#contact" className="btn btn-primary">
                    Demander un devis <Arrow />
                  </a>
                  <a href="/#pricing" className="btn btn-ghost">
                    Voir les tarifs
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Stats */}
            <Reveal delay={120}>
              <div className="stats-row">
                {[
                  { n: "90+", label: "Score Lighthouse", sub: "standard" },
                  { n: "2–4", label: "Semaines", sub: "de délai" },
                  { n: "750€", label: "À partir de", sub: "TTC" },
                ].map((s) => (
                  <div
                    key={s.n}
                    style={{
                      background: "var(--bg-2)",
                      padding: "clamp(20px, 3vw, 32px)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(22px, 2.8vw, 32px)", fontWeight: 600, color: "var(--accent)", letterSpacing: "-0.02em" }}>
                      {s.n}
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 500, color: "var(--ink)" }}>{s.label}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.04em" }}>{s.sub}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Ce qui est inclus ──────────────────────── */}
      <section data-bg="2">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Ce qui est inclus</span>
            <h2>
              Tout pour être{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>en ligne vraiment.</span>
            </h2>
            <p className="lede">
              Chaque site vitrine livré par Akirabane Labs comprend ces éléments en standard — pas en option.
            </p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))", gap: "clamp(8px, 1.2vw, 14px)" }}>
            {INCLUDES.map((item, i) => (
              <Reveal key={i} delay={i * 40}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                    background: "var(--bg)",
                    border: "1px solid var(--line)",
                    borderRadius: 12,
                    padding: "clamp(14px, 1.8vw, 20px)",
                  }}
                >
                  <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--accent)", flexShrink: 0, marginTop: 6 }} />
                  <span style={{ fontSize: "clamp(13.5px, 1.1vw, 15px)", color: "var(--ink-2)", lineHeight: 1.55 }}>{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pour qui ───────────────────────────────── */}
      <section data-bg="1">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Pour qui ?</span>
            <h2>
              Un site vitrine pour{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>chaque activité.</span>
            </h2>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))", gap: "clamp(12px, 2vw, 20px)" }}>
            {FOR_WHO.map((fw, i) => (
              <Reveal key={fw.label} delay={i * 60}>
                <article
                  style={{
                    background: "var(--bg-2)",
                    border: "1px solid var(--line)",
                    borderRadius: 16,
                    padding: "clamp(20px, 2.4vw, 28px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    height: "100%",
                  }}
                >
                  <span style={{ fontSize: 28 }}>{fw.icon}</span>
                  <h3 style={{ fontSize: 17, fontWeight: 500, letterSpacing: "-0.015em" }}>{fw.label}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--ink-2)" }}>{fw.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tarifs ─────────────────────────────────── */}
      <section data-bg="2">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Tarifs</span>
            <h2>
              Un devis ferme,{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>sans mauvaise surprise.</span>
            </h2>
            <p className="lede">
              30 % à la signature, 70 % à la livraison. Aucun frais caché. Vous savez ce que vous payez avant de commencer.
            </p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))", gap: "clamp(10px, 1.5vw, 20px)" }} className="pricing-grid">
            {TIERS.map((tier, i) => (
              <Reveal key={tier.tag} delay={i * 80}>
                <div
                  style={{
                    background: tier.featured ? "var(--accent)" : "var(--bg)",
                    color: tier.featured ? "var(--accent-ink)" : "var(--ink)",
                    border: tier.featured ? "1px solid transparent" : "1px solid var(--line)",
                    borderRadius: 16,
                    padding: "clamp(20px, 2.4vw, 28px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                    height: "100%",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", opacity: tier.featured ? 0.7 : 1, color: tier.featured ? "var(--accent-ink)" : "var(--ink-3)" }}>
                      {tier.tag}
                    </div>
                    <div style={{ fontSize: "clamp(24px, 2.8vw, 32px)", fontWeight: 600, letterSpacing: "-0.03em", marginTop: 8 }}>
                      {tier.price}
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.06em", opacity: 0.65, marginTop: 2 }}>
                      TTC · {tier.delay}
                    </div>
                  </div>
                  <p style={{ fontSize: 13.5, lineHeight: 1.55, opacity: tier.featured ? 0.85 : 1, color: tier.featured ? "var(--accent-ink)" : "var(--ink-2)" }}>
                    {tier.desc}
                  </p>
                  <ul style={{ listStyle: "none", padding: 0, margin: "auto 0 0", display: "grid", gap: 8, paddingTop: 14, borderTop: tier.featured ? "1px solid color-mix(in oklab, var(--accent-ink) 25%, transparent)" : "1px dashed var(--line-2)" }}>
                    {tier.items.map((item) => (
                      <li key={item} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 13, opacity: tier.featured ? 0.9 : 1, color: tier.featured ? "var(--accent-ink)" : "var(--ink-2)" }}>
                        <span style={{ width: 4, height: 4, borderRadius: 999, background: tier.featured ? "var(--accent-ink)" : "var(--accent)", flexShrink: 0, marginTop: 6 }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/#contact"
                    className={tier.featured ? "btn" : "btn btn-ghost"}
                    style={tier.featured ? { background: "var(--accent-ink)", color: "var(--accent)", fontSize: 13, justifyContent: "center" } : { fontSize: 13, justifyContent: "center" }}
                  >
                    Demander un devis <Arrow />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ site vitrine ───────────────────────── */}
      <section data-bg="1">
        <div className="wrap">
          <div className="two-col faq-two-col">
            <Reveal>
              <div className="section-head" style={{ marginBottom: 0 }}>
                <span className="eyebrow">Questions fréquentes</span>
                <h2>
                  Tout ce que vous devez{" "}
                  <span className="serif-italic" style={{ color: "var(--accent)" }}>savoir.</span>
                </h2>
                <p className="lede">
                  Des questions ? <a href="/#contact" style={{ color: "var(--accent)", borderBottom: "1px solid color-mix(in oklab, var(--accent) 40%, transparent)" }}>Contactez-moi directement</a>, je réponds sous 24h.
                </p>
              </div>
            </Reveal>

            <div>
              {FAQ_SV.map((faq, i) => (
                <Reveal key={i} delay={i * 50}>
                  <details
                    style={{
                      borderBottom: "1px solid var(--line)",
                      padding: "18px 0",
                    }}
                  >
                    <summary
                      className="faq-trigger"
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 16,
                        fontSize: 15,
                        fontWeight: 500,
                        letterSpacing: "-0.01em",
                        color: "var(--ink)",
                        cursor: "pointer",
                        listStyle: "none",
                        userSelect: "none",
                      }}
                    >
                      {faq.q}
                      <span style={{ flexShrink: 0, width: 18, height: 18, borderRadius: 999, background: "var(--bg-2)", border: "1px solid var(--line)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "var(--ink-3)" }}>+</span>
                    </summary>
                    <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "var(--ink-2)", paddingTop: 12, paddingRight: 28 }}>
                      {faq.a}
                    </p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────── */}
      <section data-bg="2">
        <div className="wrap">
          <Reveal>
            <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(20px, 3vh, 32px)" }}>
              <div className="section-head" style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
                <span className="eyebrow" style={{ justifyContent: "center" }}>Prêt à commencer ?</span>
                <h2>
                  Votre site vitrine,{" "}
                  <span className="serif-italic" style={{ color: "var(--accent)" }}>en moins d&apos;un mois.</span>
                </h2>
                <p className="lede" style={{ maxWidth: "52ch", margin: "0 auto" }}>
                  Premier échange gratuit. Devis ferme sous 48h. Démarrage sous 7 jours après validation.
                </p>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
                <a href="/#contact" className="btn btn-primary" style={{ fontSize: 14, padding: "14px 28px" }}>
                  Demander un devis gratuit <Arrow />
                </a>
                <a href="/realisations/woltair-fpv" className="btn btn-ghost" style={{ fontSize: 14, padding: "14px 28px" }}>
                  Voir un exemple de réalisation
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
