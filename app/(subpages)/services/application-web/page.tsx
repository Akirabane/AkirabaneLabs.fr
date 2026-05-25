import type { Metadata } from "next";
import Reveal from "../../../../components/interactive/Reveal";
import Arrow from "../../../../components/ui/Arrow";

const SITE_URL = "https://akirabanelabs.fr";

export const metadata: Metadata = {
  title: "Développement d'application web sur mesure",
  description:
    "Développement d'application web sur mesure — frontend React/Next.js, backend Node.js/PostgreSQL, authentification, API REST. À partir de 6 000 € TTC. Devis gratuit.",
  alternates: { canonical: "/services/application-web" },
  keywords: [
    "développeur application web sur mesure",
    "développement application web freelance",
    "application web React Node.js",
    "développeur fullstack indépendant France",
    "SaaS MVP développement",
  ],
  openGraph: {
    type: "website",
    url: `${SITE_URL}/services/application-web`,
    title: "Développement d'application web sur mesure — Akirabane Labs",
    description:
      "Frontend + backend complets, authentification, base de données, API. Un développeur fullstack indépendant du brief au déploiement. À partir de 6 000 € TTC.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/services/application-web`,
  name: "Développement d'application web sur mesure",
  description:
    "Conception et développement d'applications web complètes. Frontend React/Next.js, backend Node.js/PostgreSQL, authentification, API REST, documentation et formation.",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "France" },
  offers: {
    "@type": "Offer",
    name: "Application web sur mesure",
    price: "6000",
    priceCurrency: "EUR",
    description: "Frontend + backend complets, auth, base de données, API, docs, 1 mois de suivi.",
  },
  serviceType: "Développement d'application web",
};

const STACK = [
  { cat: "Frontend", items: ["React / Next.js", "TypeScript", "Tailwind CSS", "Vite / Vue.js"] },
  { cat: "Backend", items: ["Node.js / Express", "Java Spring Boot", "PostgreSQL", "API REST / tRPC"] },
  { cat: "Auth & Infra", items: ["JWT / Sessions", "OAuth (Google, GitHub)", "Docker", "Vercel / OVH VPS"] },
  { cat: "Qualité", items: ["Tests unitaires", "Documentation technique", "Code review", "CI/CD basique"] },
];

const USE_CASES = [
  {
    icon: "🛠️",
    title: "Outil interne",
    body: "Tableau de bord, outil de gestion, back-office sur mesure. Tout ce qu'un SaaS générique ne peut pas faire exactement comme vous en avez besoin.",
  },
  {
    icon: "👤",
    title: "Espace membre / plateforme",
    body: "Authentification, profils utilisateurs, contenu protégé, abonnements. L'infrastructure d'une vraie plateforme, sans les coûts d'une grande agence.",
  },
  {
    icon: "🚀",
    title: "MVP SaaS",
    body: "Vous avez une idée de produit. On la cadre, on définit le périmètre minimum viable, on développe et on lance. Vite, proprement, à votre budget.",
  },
  {
    icon: "📊",
    title: "Dashboard & data",
    body: "Visualisation de données, reporting, connexion à vos APIs existantes. Transformez vos données brutes en interface exploitable au quotidien.",
  },
];

const PROCESS = [
  { n: "01", title: "Cadrage & spécifications", body: "On définit ensemble le périmètre exact : fonctionnalités, flux utilisateurs, contraintes techniques, intégrations. Vous recevez des specs détaillées avant toute ligne de code." },
  { n: "02", title: "Maquettes UX validées", body: "Les écrans clés sont maquettés et validés ensemble. Vous voyez le produit avant qu'il soit développé — pas de surprise à la livraison." },
  { n: "03", title: "Développement itératif", body: "Sprints de 1 à 2 semaines avec démos régulières. Vous suivez l'avancement, vous validez, vous ajustez. Pas de tunnel de plusieurs mois sans retour." },
  { n: "04", title: "Livraison & formation", body: "Déploiement, tests complets, documentation technique et utilisateur. Session de formation à l'usage si nécessaire. 1 mois de suivi inclus." },
];

const FAQ_AW = [
  { q: "Comment se déroule le cadrage d'un projet application web ?", a: "On commence par un échange de 45–60 minutes pour comprendre votre besoin métier. Je reviens ensuite avec un document de spécifications, une estimation de délai et un devis ferme. Aucune surprise en cours de route." },
  { q: "Combien de temps pour développer une application web ?", a: "Comptez 6 à 12 semaines selon la complexité. Un MVP bien cadré (2–3 fonctionnalités clés) peut être livré en 6–8 semaines. Les projets plus complexes (authentification complète, tableau de bord riche, intégrations multiples) prennent 10–14 semaines." },
  { q: "Quelle est la différence avec un site vitrine ?", a: "Un site vitrine présente votre activité. Une application web permet à des utilisateurs d'interagir : se connecter, créer des données, gérer des informations. C'est un produit logiciel à part entière, avec un backend, une base de données et une logique métier." },
  { q: "Puis-je modifier l'application après livraison ?", a: "Oui. Vous recevez le code source complet avec documentation. Si vous avez un développeur en interne, il peut prendre le relais immédiatement. Sinon, les interventions après le mois de suivi inclus sont sur devis à 70 €/h." },
  { q: "Peut-on travailler à distance ?", a: "100 %. Tous les projets se font en remote : visio, échanges asynchrones, accès aux outils de suivi. J'ai l'habitude des projets menés entièrement à distance avec des clients partout en France." },
];

export default function ServiceApplicationWeb() {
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
                    Service · Application web
                  </span>
                  <h1 className="page-h1">
                    Application web{" "}
                    <span className="serif-italic" style={{ color: "var(--accent)" }}>sur mesure.</span>
                  </h1>
                </div>
                <p className="page-prose">
                  Frontend + backend complets, conçus et développés ensemble. Un outil, une plateforme, un MVP SaaS — définis selon votre besoin métier précis. Code livré, propriété totale, zéro dépendance.
                </p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <a href="/#contact" className="btn btn-primary">
                    Parler de mon projet <Arrow />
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
                  { n: "6+", label: "Semaines", sub: "délai minimum" },
                  { n: "100%", label: "Code livré", sub: "propriété client" },
                  { n: "6k€", label: "À partir de", sub: "TTC" },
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

      {/* ── Cas d'usage ────────────────────────────── */}
      <section data-bg="2">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Cas d&apos;usage</span>
            <h2>
              Ce que vous pouvez{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>faire construire.</span>
            </h2>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: "clamp(12px, 2vw, 20px)" }}>
            {USE_CASES.map((uc, i) => (
              <Reveal key={uc.title} delay={i * 60}>
                <article style={{ background: "var(--bg)", border: "1px solid var(--line)", borderRadius: 16, padding: "clamp(20px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: 12, height: "100%" }}>
                  <span style={{ fontSize: 28 }}>{uc.icon}</span>
                  <h3 style={{ fontSize: 17, fontWeight: 500, letterSpacing: "-0.015em" }}>{uc.title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--ink-2)" }}>{uc.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stack ──────────────────────────────────── */}
      <section data-bg="1">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Stack technique</span>
            <h2>
              Des technologies{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>éprouvées en prod.</span>
            </h2>
            <p className="lede">
              Pas de choix tech tendance pour le portfolio — des outils que je maîtrise, maintenables, et adaptés à votre contexte.
            </p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 240px), 1fr))", gap: "clamp(12px, 2vw, 20px)" }}>
            {STACK.map((cat, i) => (
              <Reveal key={cat.cat} delay={i * 60}>
                <div style={{ background: "var(--bg-2)", border: "1px solid var(--line)", borderRadius: 16, padding: "clamp(18px, 2.2vw, 24px)", display: "flex", flexDirection: "column", gap: 14, height: "100%" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--accent)" }}>{cat.cat}</span>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {cat.items.map((item) => (
                      <span key={item} style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.05em", padding: "4px 10px", borderRadius: 999, border: "1px solid var(--line)", background: "var(--bg)", color: "var(--ink-2)" }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ────────────────────────────────── */}
      <section data-bg="2">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Comment ça se passe</span>
            <h2>
              Un process{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>sans surprise.</span>
            </h2>
          </Reveal>

          <div className="process-grid">
            {PROCESS.map((step, i) => (
              <Reveal key={step.n} delay={i * 80}>
                <div style={{ display: "flex", flexDirection: "column", gap: 14, padding: "clamp(20px, 2.4vw, 28px)", background: "var(--bg)", border: "1px solid var(--line)", borderRadius: 16, height: "100%" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent)", letterSpacing: "0.06em" }}>{step.n}</span>
                  <h3 style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.02em" }}>{step.title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--ink-2)" }}>{step.body}</p>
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
                  Tout ce que vous devez{" "}
                  <span className="serif-italic" style={{ color: "var(--accent)" }}>savoir.</span>
                </h2>
                <p className="lede">
                  Besoin d&apos;une réponse personnalisée ?{" "}
                  <a href="/#contact" style={{ color: "var(--accent)", borderBottom: "1px solid color-mix(in oklab, var(--accent) 40%, transparent)" }}>Contactez-moi</a>.
                </p>
              </div>
            </Reveal>
            <div>
              {FAQ_AW.map((faq, i) => (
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
              <div className="section-head" style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
                <span className="eyebrow" style={{ justifyContent: "center" }}>Votre projet vous attend</span>
                <h2>
                  Décrivez-moi votre{" "}
                  <span className="serif-italic" style={{ color: "var(--accent)" }}>besoin.</span>
                </h2>
                <p className="lede" style={{ maxWidth: "52ch", margin: "0 auto" }}>
                  Premier échange gratuit et sans engagement. Spécifications + devis ferme sous 72h.
                </p>
              </div>
              <a href="/#contact" className="btn btn-primary" style={{ fontSize: 14, padding: "14px 28px" }}>
                Parler de mon projet <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
