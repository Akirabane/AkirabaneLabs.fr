import type { Metadata } from "next";
import Reveal from "../../../components/interactive/Reveal";
import Arrow from "../../../components/ui/Arrow";

const SITE_URL = "https://akirabanelabs.fr";

export const metadata: Metadata = {
  title: "Blog — Développement web, performance & SEO",
  description:
    "Articles techniques sur le développement web, la performance, le SEO et les bonnes pratiques. Bientôt disponible — par Joshua Benon, développeur fullstack freelance.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/blog`,
    title: "Blog Akirabane Labs — Développement web, performance & SEO",
    description:
      "Articles techniques sur le développement web moderne, la performance, le SEO et les bonnes pratiques. Par Joshua Benon.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

const UPCOMING = [
  {
    tag: "Performance",
    title: "Pourquoi un site Next.js charge en 73 ms (et le vôtre en 4 s)",
    teaser:
      "TTFB, LCP, hydration, Edge CDN — décryptage technique de ce qui fait vraiment la différence entre un site rapide et un site lent. Avec des chiffres réels.",
    eta: "Bientôt",
  },
  {
    tag: "Tarifs & marché",
    title: "Combien coûte vraiment un site vitrine en 2026 ? Décryptage des fourchettes",
    teaser:
      "Template Squarespace à 20 €/mois, agence à 15 000 €, freelance à 1 500 € — ce que vous payez réellement dans chaque cas, et ce que vous n'obtenez pas.",
    eta: "Bientôt",
  },
  {
    tag: "Refonte",
    title: "Refonte de site : l'audit avant/après en 5 étapes",
    teaser:
      "La méthode exacte pour auditer un site existant, identifier les 20 % de corrections qui génèrent 80 % des gains, et prioriser les interventions.",
    eta: "Bientôt",
  },
  {
    tag: "Comparatif",
    title: "WordPress vs Next.js : le match honnête",
    teaser:
      "Ni fanboy, ni dogmatisme. Quand WordPress est le bon choix, quand il ne l'est pas. Critères objectifs, cas concrets, sans jargon.",
    eta: "Bientôt",
  },
  {
    tag: "SEO",
    title: "Lighthouse 90+ : la checklist que les agences ne donnent jamais",
    teaser:
      "Les 12 optimisations concrètes qui font passer un site de 65 à 95 en Lighthouse. Avec les commandes, les configs et les pièges à éviter.",
    eta: "Bientôt",
  },
  {
    tag: "Business",
    title: "Le piège des abonnements maintenance : ce qu'on ne vous dit pas",
    teaser:
      "Pourquoi les agences adorent vous vendre une maintenance à 150 €/mois, ce que ça couvre réellement, et comment rester autonome sans dépendance.",
    eta: "Bientôt",
  },
];

export default function Blog() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────── */}
      <section className="page-hero" data-bg="1">
        <div className="wrap">
          <Reveal>
            <div style={{ display: "flex", flexDirection: "column", gap: "clamp(20px, 3vh, 32px)", maxWidth: 760 }}>
              <div>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 16 }}>
                  <span style={{ width: 6, height: 6, background: "var(--accent)", borderRadius: 999 }} />
                  Blog
                </span>
                <h1 className="page-h1">
                  Développement web,{" "}
                  <span className="serif-italic" style={{ color: "var(--accent)" }}>sans bullshit.</span>
                </h1>
              </div>
              <p className="page-prose">
                Articles techniques sur la performance, le SEO et les bonnes pratiques du développement web moderne. Écrits par un développeur qui livre des vrais projets — pas des tutoriels génériques.
              </p>

              {/* Alerte "bientôt" */}
              <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "color-mix(in oklab, var(--accent) 10%, transparent)", border: "1px solid color-mix(in oklab, var(--accent) 30%, transparent)", borderRadius: 12, padding: "12px 18px", alignSelf: "flex-start" }}>
                <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--accent)", flexShrink: 0, animation: "chatPulse 2.6s ease-in-out infinite" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.06em", color: "var(--accent)" }}>
                  PREMIER ARTICLE EN COURS DE RÉDACTION
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Articles à venir ──────────────────────── */}
      <section data-bg="2">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">À venir</span>
            <h2>
              Ce qui arrive{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>prochainement.</span>
            </h2>
            <p className="lede">
              6 articles fondateurs, 1 500 à 2 500 mots chacun. Des guides techniques qui répondent aux vraies questions des entrepreneurs et TPE/PME face au web.
            </p>
          </Reveal>

          <div className="blog-grid">
            {UPCOMING.map((article, i) => (
              <Reveal key={article.title} delay={i * 60}>
                <article
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--line)",
                    borderRadius: 16,
                    padding: "clamp(20px, 2.4vw, 28px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    height: "100%",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Overlay "bientôt" */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: 14,
                      right: 14,
                      fontFamily: "var(--font-mono)",
                      fontSize: 9,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--ink-3)",
                      background: "var(--bg-2)",
                      border: "1px solid var(--line)",
                      borderRadius: 999,
                      padding: "3px 8px",
                    }}
                  >
                    {article.eta}
                  </div>

                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                      background: "color-mix(in oklab, var(--accent) 10%, transparent)",
                      border: "1px solid color-mix(in oklab, var(--accent) 25%, transparent)",
                      borderRadius: 999,
                      padding: "3px 10px",
                      alignSelf: "flex-start",
                    }}
                  >
                    {article.tag}
                  </span>

                  <h2
                    style={{
                      fontSize: "clamp(15px, 1.4vw, 18px)",
                      fontWeight: 500,
                      letterSpacing: "-0.02em",
                      lineHeight: 1.3,
                    }}
                  >
                    {article.title}
                  </h2>

                  <p style={{ fontSize: "clamp(13px, 1.1vw, 14.5px)", lineHeight: 1.6, color: "var(--ink-2)", marginTop: "auto" }}>
                    {article.teaser}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─�� Newsletter / Notif ────────────────────── */}
      <section data-bg="1">
        <div className="wrap">
          <Reveal>
            <div
              style={{
                background: "var(--bg-2)",
                border: "1px solid var(--line)",
                borderRadius: 20,
                padding: "clamp(32px, 5vw, 64px)",
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "clamp(24px, 4vw, 48px)",
                alignItems: "center",
              }}
              className="cta-two-col"
            >
              <div>
                <span className="eyebrow" style={{ marginBottom: 12, display: "flex" }}>Être notifié</span>
                <h2 style={{ fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 500, letterSpacing: "-0.025em", marginBottom: 12 }}>
                  Reçois les articles{" "}
                  <span className="serif-italic" style={{ color: "var(--accent)" }}>dès leur sortie.</span>
                </h2>
                <p style={{ fontSize: "clamp(14px, 1.2vw, 15.5px)", color: "var(--ink-2)", lineHeight: 1.6, maxWidth: "48ch" }}>
                  Un email par article, pas de newsletter hebdo. Juste le contenu, quand il est prêt.
                  Envoie-moi un message avec &ldquo;Blog&rdquo; en sujet et je t&apos;ajoute à la liste.
                </p>
              </div>
              <div style={{ flexShrink: 0 }}>
                <a href="/#contact" className="btn btn-primary" style={{ fontSize: 14, padding: "14px 24px" }}>
                  Me notifier <Arrow />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── En attendant, les services ────────────── */}
      <section data-bg="2">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">En attendant</span>
            <h2>
              Un projet web{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>en tête ?</span>
            </h2>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: "clamp(12px, 2vw, 20px)" }}>
            {[
              { href: "/services/site-vitrine", title: "Site vitrine", desc: "Design sur mesure, SEO inclus, livré en 2–4 semaines. À partir de 750 €." },
              { href: "/services/application-web", title: "Application web", desc: "Frontend + backend complets. Pour vos outils internes, plateformes et MVP. À partir de 6 000 €." },
              { href: "/services/refonte-audit", title: "Refonte & audit", desc: "Votre site est lent ou daté ? Diagnostic gratuit, refonte ciblée. À partir de 750 €." },
            ].map((s, i) => (
              <Reveal key={s.href} delay={i * 60}>
                <a
                  href={s.href}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    background: "var(--bg)",
                    border: "1px solid var(--line)",
                    borderRadius: 16,
                    padding: "clamp(20px, 2.4vw, 28px)",
                    transition: "border-color .2s ease, transform .2s ease",
                    height: "100%",
                  }}
                  className="work-card"
                >
                  <h3 style={{ fontSize: 17, fontWeight: 500, letterSpacing: "-0.015em" }}>{s.title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--ink-2)" }}>{s.desc}</p>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--accent)", fontFamily: "var(--font-mono)", letterSpacing: "0.04em", marginTop: "auto" }}>
                    En savoir plus <Arrow size={12} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
