import type { Metadata } from "next";
import Reveal from "../../../components/interactive/Reveal";
import Arrow from "../../../components/ui/Arrow";

const SITE_URL = "https://akirabanelabs.fr";

export const metadata: Metadata = {
  title: "À propos — Joshua Benon, développeur web freelance",
  description:
    "Découvrez Joshua Benon, fondateur d'Akirabane Labs. Développeur web fullstack freelance — Next.js, React, TypeScript, Java Spring. Du brief au déploiement, un seul interlocuteur.",
  alternates: { canonical: "/a-propos" },
  openGraph: {
    type: "profile",
    url: `${SITE_URL}/a-propos`,
    title: "Joshua Benon — Développeur web freelance",
    description:
      "Fondateur d'Akirabane Labs. Développeur fullstack indépendant, spécialisé Next.js, React, TypeScript. Un seul interlocuteur, du brief à la mise en ligne.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Joshua Benon",
  jobTitle: "Développeur web freelance",
  worksFor: { "@type": "Organization", name: "Akirabane Labs", url: SITE_URL },
  url: `${SITE_URL}/a-propos`,
  email: "contact@akirabanelabs.fr",
  sameAs: [
    "https://www.linkedin.com/in/joshua-benon-620088204/",
    "https://github.com/Akirabane",
  ],
  knowsAbout: [
    "Next.js", "React", "TypeScript", "Node.js", "PostgreSQL",
    "Java Spring", "Angular", "Vue.js", "Développement web", "SEO technique",
  ],
};

const SKILLS = [
  { label: "Front-end", items: ["Next.js", "React", "TypeScript", "Vue.js", "Vite", "Angular"] },
  { label: "Back-end", items: ["Node.js", "Java Spring", "PHP", "PostgreSQL"] },
  { label: "Outils", items: ["Git", "Docker", "Linux", "n8n / IA"] },
];

const VALUES = [
  {
    n: "01",
    title: "Maître de ce que je produis.",
    body: "J'intègre l'IA dans mon workflow comme outil d'amplification — elle m'accompagne, mais chaque décision technique, chaque ligne de code et chaque choix design reste validé et contrôlé par moi. Vous récupérez un produit pensé, pas généré.",
  },
  {
    n: "02",
    title: "Un interlocuteur, pas un intermédiaire.",
    body: "Pas d'agence, pas de chef de projet qui traduit mal votre besoin. Vous parlez en direct avec la personne qui conçoit, développe et livre. Ce que vous dites en lundi matin se retrouve dans le code du soir.",
  },
  {
    n: "03",
    title: "La technique au service de votre objectif.",
    body: "On commence par comprendre ce que vous voulez accomplir — pas par choisir un framework. Chaque décision technique sert un résultat concret pour votre activité. Stack moderne, zéro dette cachée.",
  },
];

export default function APropos() {
  return (
    <>
      {/* ── JSON-LD ─────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Hero ───────────────────────────────────── */}
      <section className="page-hero" data-bg="1">
        <div className="wrap">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "340px 1fr",
              gap: "clamp(40px, 6vw, 96px)",
              alignItems: "center",
            }}
            className="about-layout"
          >
            {/* Photo */}
            <Reveal>
              <div
                style={{
                  position: "relative",
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid var(--line)",
                  boxShadow: "0 24px 64px -32px oklch(0.10 0.020 260 / 0.45)",
                  aspectRatio: "3 / 4",
                  flexShrink: 0,
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(160deg, color-mix(in oklab, var(--accent) 12%, transparent) 0%, transparent 55%)",
                    zIndex: 1,
                    borderRadius: "inherit",
                    pointerEvents: "none",
                  }}
                />
                <picture>
                  <source srcSet="/joshua-benon.webp" type="image/webp" />
                  <img
                    src="/joshua-benon.png"
                    alt="Joshua Benon — Développeur web freelance, fondateur d'Akirabane Labs"
                    width={700}
                    height={933}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center top",
                      display: "block",
                      filter: "grayscale(1) contrast(1.04)",
                    }}
                  />
                </picture>
                {/* Badge */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 16,
                    left: 16,
                    right: 16,
                    zIndex: 2,
                    background: "color-mix(in oklab, var(--bg) 82%, transparent)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    border: "1px solid var(--line)",
                    borderRadius: 12,
                    padding: "12px 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em", color: "var(--ink)" }}>
                      Joshua Benon
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)", marginTop: 2 }}>
                      Fondateur · Akirabane Labs
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", boxShadow: "0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent)" }} />
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--accent)", letterSpacing: "0.06em" }}>
                      Disponible
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Bio */}
            <Reveal delay={120}>
              <div style={{ display: "flex", flexDirection: "column", gap: "clamp(20px, 2.8vh, 32px)" }}>
                <div className="section-head" style={{ marginBottom: 0 }}>
                  <span className="eyebrow">Qui je suis</span>
                  <h1 className="page-h1">
                    Développeur{" "}
                    <span className="serif-italic" style={{ color: "var(--accent)" }}>
                      freelance.
                    </span>
                  </h1>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <p className="page-prose">
                    Diplômé d&apos;un DUT informatique à l&apos;
                    <a href="https://www.univ-reims.fr/iut-troyes/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", borderBottom: "1px solid color-mix(in oklab, var(--accent) 40%, transparent)", paddingBottom: 1 }}>IUT de Troyes</a>
                    {" "}(JavaScript, PHP), j&apos;ai poursuivi jusqu&apos;au niveau Master chez{" "}
                    <a href="https://www.aston-institut.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", borderBottom: "1px solid color-mix(in oklab, var(--accent) 40%, transparent)", paddingBottom: 1 }}>Aston École</a>
                    {" "}avec une spécialisation Java Spring / Angular — en alternance chez{" "}
                    <a href="https://www.sqli.com/fr-fr" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", borderBottom: "1px solid color-mix(in oklab, var(--accent) 40%, transparent)", paddingBottom: 1 }}>SQLI</a>.
                    En autodidacte, j&apos;ai élargi mon périmètre à React, Next.js, Vite, Vue, PostgreSQL et bien d&apos;autres stacks — en confrontant mes compétences à des projets variés dans tous les domaines du développement.
                  </p>
                  <p className="page-prose">
                    J&apos;intègre l&apos;IA dans mon environnement de travail comme un outil d&apos;amplification — elle m&apos;accompagne, mais je reste maître de ce que je conçois et livre. Je me forme également à l&apos;usage d&apos;agents d&apos;automatisation comme n8n pour construire des solutions qui vont au-delà du simple code.
                  </p>
                </div>

                {/* Skills chips */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["Next.js", "React", "TypeScript", "Vue.js", "Vite", "Java Spring", "Angular", "PostgreSQL", "PHP", "n8n / IA"].map((s) => (
                    <span
                      key={s}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 11,
                        letterSpacing: "0.06em",
                        padding: "5px 12px",
                        borderRadius: 999,
                        border: "1px solid var(--line)",
                        background: "var(--bg-2)",
                        color: "var(--ink-2)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Social links */}
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <a href="https://www.linkedin.com/in/joshua-benon-620088204/" target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ fontSize: 13, padding: "10px 18px" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    LinkedIn
                  </a>
                  <a href="https://github.com/Akirabane" target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ fontSize: 13, padding: "10px 18px" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                    GitHub
                  </a>
                  <a href="/#contact" className="btn btn-primary" style={{ fontSize: 13, padding: "10px 18px" }}>
                    Discuter d&apos;un projet <Arrow />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Parcours ───────────────────────────────── */}
      <section data-bg="2">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Parcours</span>
            <h2>
              De l&apos;IUT à{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>l&apos;indépendance.</span>
            </h2>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: "clamp(12px, 2vw, 20px)" }}>
            {[
              {
                year: "2020–2022",
                tag: "DUT Informatique",
                place: "IUT de Troyes",
                href: "https://www.univ-reims.fr/iut-troyes/",
                body: "Formation solide en algorithmique, développement web (JavaScript, PHP), bases de données, réseaux et génie logiciel.",
              },
              {
                year: "2022–2024",
                tag: "Niveau Master",
                place: "Aston École · SQLI",
                href: "https://www.aston-institut.com",
                body: "Spécialisation Java Spring / Angular en alternance chez SQLI, ESN internationale. Projets complexes, méthodes agiles, architecture enterprise.",
              },
              {
                year: "2024–présent",
                tag: "Autodidacte & Freelance",
                place: "Akirabane Labs",
                href: null,
                body: "React, Next.js, TypeScript, Vue, Vite, PostgreSQL, n8n, agents IA. Confrontation continue à des projets réels de tous secteurs.",
              },
            ].map((step, i) => (
              <Reveal key={step.year} delay={i * 80}>
                <article
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--line)",
                    borderRadius: 16,
                    padding: "clamp(20px, 2.4vw, 28px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    height: "100%",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)" }}>
                      {step.year}
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.06em", color: "var(--accent)", background: "color-mix(in oklab, var(--accent) 12%, transparent)", padding: "3px 8px", borderRadius: 999, whiteSpace: "nowrap" }}>
                      {step.tag}
                    </span>
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.02em" }}>
                    {step.href ? (
                      <a href={step.href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink)", borderBottom: "1px solid color-mix(in oklab, var(--accent) 35%, transparent)" }}>
                        {step.place}
                      </a>
                    ) : step.place}
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--ink-2)" }}>{step.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Valeurs ───────────────────────────────── */}
      <section data-bg="1">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Mes engagements</span>
            <h2>
              Ce qui guide{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>chaque projet.</span>
            </h2>
          </Reveal>

          <div style={{ display: "grid", gap: 0, border: "1px solid var(--line)", borderRadius: 16, overflow: "hidden" }}>
            {VALUES.map((v, i) => (
              <Reveal key={v.n} delay={i * 80}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "48px 1fr",
                    gap: "clamp(20px, 3vw, 40px)",
                    padding: "clamp(20px, 2.8vw, 32px)",
                    borderBottom: i < VALUES.length - 1 ? "1px solid var(--line)" : "none",
                    alignItems: "start",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--accent)", letterSpacing: "0.06em", paddingTop: 4 }}>
                    {v.n}
                  </span>
                  <div>
                    <h3 style={{ fontSize: "clamp(17px, 2vw, 21px)", fontWeight: 500, letterSpacing: "-0.02em", marginBottom: 10 }}>
                      {v.title}
                    </h3>
                    <p style={{ fontSize: "clamp(14px, 1.3vw, 15.5px)", lineHeight: 1.65, color: "var(--ink-2)" }}>
                      {v.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stack détaillée ───────────────────────── */}
      <section data-bg="2">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Stack technique</span>
            <h2>
              Des outils maîtrisés,{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>pas juste listés.</span>
            </h2>
            <p className="lede">
              Technologies utilisées en conditions réelles sur des projets livrés. Pas un inventaire marketing.
            </p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))", gap: "clamp(12px, 2vw, 20px)" }}>
            {SKILLS.map((cat, i) => (
              <Reveal key={cat.label} delay={i * 60}>
                <div
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--line)",
                    borderRadius: 16,
                    padding: "clamp(18px, 2.2vw, 24px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--accent)" }}>
                    {cat.label}
                  </span>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: 11,
                          letterSpacing: "0.05em",
                          padding: "4px 10px",
                          borderRadius: 999,
                          border: "1px solid var(--line)",
                          background: "var(--bg-2)",
                          color: "var(--ink-2)",
                        }}
                      >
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

      {/* ── CTA ───────────────────────────────────── */}
      <section data-bg="1">
        <div className="wrap">
          <Reveal>
            <div
              style={{
                background: "var(--ink)",
                color: "var(--bg)",
                borderRadius: 24,
                padding: "clamp(40px, 6vw, 72px)",
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "clamp(24px, 4vw, 48px)",
                alignItems: "center",
              }}
              className="cta-two-col"
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "oklch(0.62 0.014 235)" }}>
                  Vous avez un projet ?
                </span>
                <h2 style={{ fontSize: "clamp(24px, 3.5vw, 40px)", fontWeight: 500, letterSpacing: "-0.025em", color: "var(--bg)", margin: 0 }}>
                  Travaillons{" "}
                  <span className="serif-italic" style={{ color: "var(--accent)" }}>ensemble.</span>
                </h2>
                <p style={{ fontSize: "clamp(14px, 1.3vw, 16px)", color: "oklch(0.75 0.012 235)", lineHeight: 1.6, maxWidth: "52ch" }}>
                  Premier échange gratuit, devis ferme sous 48h. Pas d&apos;agence, pas d&apos;intermédiaire — vous parlez directement à la personne qui code.
                </p>
              </div>
              <div style={{ flexShrink: 0 }}>
                <a href="/#contact" className="btn btn-primary" style={{ fontSize: 14, padding: "14px 24px" }}>
                  Discuter d&apos;un projet <Arrow />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
