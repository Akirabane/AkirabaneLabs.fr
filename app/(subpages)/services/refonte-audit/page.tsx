import type { Metadata } from "next";
import Reveal from "../../../../components/interactive/Reveal";
import Arrow from "../../../../components/ui/Arrow";

const SITE_URL = "https://akirabanelabs.fr";

export const metadata: Metadata = {
  title: "Refonte de site web & audit technique",
  description:
    "Votre site est lent, daté ou mal référencé ? Audit technique, refonte design ou optimisation ciblée. Intervention ponctuelle à partir de 750 € TTC, sans engagement.",
  alternates: { canonical: "/services/refonte-audit" },
  keywords: [
    "refonte site web",
    "audit technique site web",
    "optimisation site internet",
    "améliorer score Lighthouse",
    "refonte site WordPress Next.js",
    "audit performance web France",
  ],
  openGraph: {
    type: "website",
    url: `${SITE_URL}/services/refonte-audit`,
    title: "Refonte de site web & audit technique — Akirabane Labs",
    description:
      "Site lent, daté ou invisible sur Google ? Audit technique, refonte design ou optimisation ciblée. À partir de 750 € TTC, sans engagement long terme.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/services/refonte-audit`,
  name: "Refonte de site web et audit technique",
  description:
    "Audit de performance, accessibilité et SEO, refonte design ou technique, optimisation ciblée. Intervention ponctuelle sans engagement long terme.",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "France" },
  offers: {
    "@type": "Offer",
    name: "Refonte / Audit",
    price: "750",
    priceCurrency: "EUR",
    description: "Sur devis après analyse de votre site actuel. Devis gratuit.",
  },
  serviceType: "Refonte et audit technique de site web",
};

const SYMPTOMS = [
  { icon: "🐌", title: "Votre site charge lentement", body: "Score Lighthouse inférieur à 70, LCP supérieur à 3 secondes, images non compressées, JavaScript bloquant. Google pénalise directement la lenteur dans son classement." },
  { icon: "📉", title: "Personne ne vous trouve", body: "Balises manquantes, structure sémantique absente, pas de sitemap, pas de schema.org. Les moteurs de recherche ne savent pas comment indexer votre site." },
  { icon: "📱", title: "Mauvais rendu mobile", body: "Le site est illisible sur smartphone, les boutons sont trop petits, le texte déborde. Plus de 60 % du trafic web vient du mobile en France." },
  { icon: "🎨", title: "Design daté ou incohérent", body: "Polices disparates, palette de couleurs sans cohérence, mise en page qui ne donne pas confiance. Le design crée ou détruit la crédibilité en quelques secondes." },
];

const AUDIT_ITEMS = [
  "Performance (Lighthouse, Core Web Vitals — LCP, FID, CLS)",
  "SEO technique : balises, structure sémantique, indexation",
  "Accessibilité (contraste, alternatives texte, navigation clavier)",
  "Sécurité : headers HTTP, HTTPS, Content-Security-Policy",
  "Architecture du code et dette technique observable",
  "Expérience utilisateur : parcours, CTA, lisibilité",
  "Compatibilité mobile et responsive design",
  "Analyse concurrentielle sur vos requêtes cibles",
];

const DELIVERABLES = [
  { title: "Rapport PDF complet", body: "Document détaillé avec captures d'écran, métriques avant/après, liste priorisée des problèmes identifiés." },
  { title: "Plan d'action priorisé", body: "Chaque problème est classé par impact (SEO, conversion, performance) et effort. Vous savez quoi faire en premier." },
  { title: "Devis de refonte optionnel", body: "Si vous souhaitez qu'Akirabane Labs réalise les corrections, un devis ferme est fourni avec le rapport, sans obligation." },
];

const FAQ_RA = [
  { q: "Quelle est la différence entre un audit et une refonte ?", a: "L'audit est un diagnostic : on analyse votre site existant et on identifie tous les problèmes avec un plan d'action priorisé. La refonte, c'est la mise en œuvre des corrections — design, code, SEO. L'audit est systématiquement réalisé avant toute refonte, pour ne pas corriger ce qui n'est pas cassé." },
  { q: "Combien coûte un audit ?", a: "L'audit technique de base est offert sur devis pour les projets de refonte. En prestation autonome, comptez à partir de 350 € TTC pour un audit complet (performance, SEO, accessibilité) avec rapport et plan d'action. Je vous contacte après votre demande pour évaluer la complexité." },
  { q: "Vous pouvez refondre un site WordPress ?", a: "Oui. La majorité des refontes que je réalise concernent des sites WordPress lents, mal référencés ou difficiles à maintenir. Selon vos besoins, je peux repartir sur WordPress optimisé ou migrer vers une stack plus performante (Next.js statique)." },
  { q: "Est-ce que mon site sera hors ligne pendant la refonte ?", a: "Non. La refonte se fait en parallèle de votre site actuel. Votre site reste en ligne et accessible pendant tout le travail. La mise en production se fait en une seule opération, une fois la nouvelle version validée." },
  { q: "Vous garantissez un score Lighthouse de 90+ ?", a: "Sur les sites que je développe ou refonds entièrement, oui — 90+ en standard sur desktop. Sur des refontes partielles (CSS, images, balises), le gain dépend des contraintes de la base de code existante. Je vous donne une estimation réaliste avant de commencer." },
];

export default function ServiceRefonteAudit() {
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
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 16 }}>
                    <span style={{ width: 6, height: 6, background: "var(--accent)", borderRadius: 999 }} />
                    Service · Refonte & audit
                  </span>
                  <h1 className="page-h1">
                    Refonte & audit{" "}
                    <span className="serif-italic" style={{ color: "var(--accent)" }}>technique.</span>
                  </h1>
                </div>
                <p className="page-prose">
                  Votre site existe déjà mais il est lent, daté ou invisible sur Google ? Diagnostic technique complet, identification précise des problèmes, puis refonte ciblée ou totale selon vos besoins. Intervention ponctuelle, sans engagement long terme.
                </p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <a href="/#contact" className="btn btn-primary">
                    Demander un audit gratuit <Arrow />
                  </a>
                  <a href="/#pricing" className="btn btn-ghost">
                    Voir les tarifs
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="stats-row">
                {[
                  { n: "48h", label: "Premiers retours", sub: "après analyse" },
                  { n: "90+", label: "Lighthouse cible", sub: "après refonte" },
                  { n: "750€", label: "À partir de", sub: "TTC" },
                ].map((s) => (
                  <div key={s.n} style={{ background: "var(--bg-2)", padding: "clamp(20px, 3vw, 32px)", display: "flex", flexDirection: "column", gap: 4 }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(22px, 2.8vw, 32px)", fontWeight: 600, color: "var(--accent)", letterSpacing: "-0.02em" }}>{s.n}</span>
                    <span style={{ fontSize: 13, fontWeight: 500, color: "var(--ink)" }}>{s.label}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.04em" }}>{s.sub}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Symptômes ──────────────────────────────── */}
      <section data-bg="2">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Votre site en souffre ?</span>
            <h2>
              Ces problèmes vous coûtent{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>des clients.</span>
            </h2>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))", gap: "clamp(12px, 2vw, 20px)" }}>
            {SYMPTOMS.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <article style={{ background: "var(--bg)", border: "1px solid var(--line)", borderRadius: 16, padding: "clamp(20px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: 12, height: "100%" }}>
                  <span style={{ fontSize: 28 }}>{s.icon}</span>
                  <h3 style={{ fontSize: 17, fontWeight: 500, letterSpacing: "-0.015em" }}>{s.title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--ink-2)" }}>{s.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ce qu'on analyse ──────────────────────── */}
      <section data-bg="1">
        <div className="wrap">
          <div className="two-col">
            <Reveal>
              <div className="section-head" style={{ marginBottom: 0 }}>
                <span className="eyebrow">L&apos;audit inclut</span>
                <h2>
                  Un diagnostic{" "}
                  <span className="serif-italic" style={{ color: "var(--accent)" }}>complet.</span>
                </h2>
                <p className="lede">
                  Pas une liste de recommandations vagues — des métriques précises, des captures d&apos;écran, et un plan d&apos;action priorisé.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <ul className="feature-list">
                {AUDIT_ITEMS.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Livrables ─────────────────────────────── */}
      <section data-bg="2">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Ce que vous recevez</span>
            <h2>
              Un rapport, pas{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>des généralités.</span>
            </h2>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", gap: "clamp(12px, 2vw, 20px)" }}>
            {DELIVERABLES.map((d, i) => (
              <Reveal key={d.title} delay={i * 80}>
                <div style={{ background: "var(--bg)", border: "1px solid var(--line)", borderRadius: 16, padding: "clamp(20px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: 12, height: "100%" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "color-mix(in oklab, var(--accent) 14%, transparent)", border: "1px solid color-mix(in oklab, var(--accent) 28%, transparent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--accent)", fontWeight: 600 }}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 500, letterSpacing: "-0.015em" }}>{d.title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--ink-2)" }}>{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────── */}
      <section data-bg="1">
        <div className="wrap">
          <div className="two-col faq-two-col">
            <Reveal>
              <div className="section-head" style={{ marginBottom: 0 }}>
                <span className="eyebrow">Questions fréquentes</span>
                <h2>
                  Vos questions sur{" "}
                  <span className="serif-italic" style={{ color: "var(--accent)" }}>la refonte.</span>
                </h2>
              </div>
            </Reveal>
            <div>
              {FAQ_RA.map((faq, i) => (
                <Reveal key={i} delay={i * 50}>
                  <details style={{ borderBottom: "1px solid var(--line)", padding: "18px 0" }}>
                    <summary className="faq-trigger" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, fontSize: 15, fontWeight: 500, letterSpacing: "-0.01em", color: "var(--ink)", cursor: "pointer", listStyle: "none", userSelect: "none" }}>
                      {faq.q}
                      <span style={{ flexShrink: 0, width: 18, height: 18, borderRadius: 999, background: "var(--bg-2)", border: "1px solid var(--line)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "var(--ink-3)" }}>+</span>
                    </summary>
                    <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "var(--ink-2)", paddingTop: 12, paddingRight: 28 }}>{faq.a}</p>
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
              <div className="section-head" style={{ textAlign: "center", maxWidth: 600, margin: "0 auto" }}>
                <span className="eyebrow" style={{ justifyContent: "center" }}>Première étape gratuite</span>
                <h2>
                  Envoyez-moi l&apos;URL de votre{" "}
                  <span className="serif-italic" style={{ color: "var(--accent)" }}>site actuel.</span>
                </h2>
                <p className="lede" style={{ maxWidth: "50ch", margin: "0 auto" }}>
                  Je l&apos;analyse gratuitement et je vous reviens avec un premier diagnostic en 48h. Sans engagement.
                </p>
              </div>
              <a href="/#contact" className="btn btn-primary" style={{ fontSize: 14, padding: "14px 28px" }}>
                Demander un audit gratuit <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
