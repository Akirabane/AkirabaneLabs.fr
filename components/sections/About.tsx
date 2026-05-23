import Reveal from "../interactive/Reveal";

const SKILLS = [
  "Next.js", "React", "TypeScript",
  "Vue", "Vite", "Java Spring",
  "Angular", "PostgreSQL", "PHP", "n8n / IA",
];

export default function About() {
  return (
    <section id="about">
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
          {/* ── Photo ─────────────────────────────── */}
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
              {/* Accent glow */}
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
                  alt="Joshua Benon — Développeur web freelance"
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

              {/* Name badge overlay */}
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
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                      color: "var(--ink)",
                    }}
                  >
                    Joshua Benon
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--ink-3)",
                      marginTop: 2,
                    }}
                  >
                    Fondateur · Akirabane Labs
                  </div>
                </div>
                {/* Status dot */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: "var(--accent)",
                      boxShadow: "0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent)",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      color: "var(--accent)",
                      letterSpacing: "0.06em",
                    }}
                  >
                    Disponible
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ── Bio ───────────────────────────────── */}
          <Reveal delay={120}>
            <div style={{ display: "flex", flexDirection: "column", gap: "clamp(20px, 2.8vh, 32px)" }}>

              {/* Header */}
              <div className="section-head" style={{ marginBottom: 0 }}>
                <span className="eyebrow">Qui je suis</span>
                <h2>
                  Développeur{" "}
                  <span className="serif-italic" style={{ color: "var(--accent)" }}>
                    freelance.
                  </span>
                </h2>
              </div>

              {/* Text */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <p style={{ fontSize: "clamp(14.5px, 1.35vh, 16.5px)", lineHeight: 1.65, color: "var(--ink-2)" }}>
                  Diplômé d&apos;un DUT informatique à l&apos;{" "}
                  <a href="https://www.univ-reims.fr/iut-troyes/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", borderBottom: "1px solid color-mix(in oklab, var(--accent) 40%, transparent)", paddingBottom: 1 }}>IUT de Troyes</a>
                  {" "}(JavaScript, PHP), j&apos;ai poursuivi jusqu&apos;au niveau Master chez{" "}
                  <a href="https://www.aston-institut.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", borderBottom: "1px solid color-mix(in oklab, var(--accent) 40%, transparent)", paddingBottom: 1 }}>Aston École</a>
                  {" "}avec une spécialisation Java Spring / Angular — en alternance chez{" "}
                  <a href="https://www.sqli.com/fr-fr" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", borderBottom: "1px solid color-mix(in oklab, var(--accent) 40%, transparent)", paddingBottom: 1 }}>SQLI</a>.
                  En autodidacte, j&apos;ai ensuite élargi mon périmètre à React, Next.js,
                  Vite, Vue, PostgreSQL et bien d&apos;autres stacks — en confrontant mes
                  compétences à des projets variés dans tous les domaines du développement.
                </p>
                <p style={{ fontSize: "clamp(14.5px, 1.35vh, 16.5px)", lineHeight: 1.65, color: "var(--ink-2)" }}>
                  J&apos;intègre l&apos;IA dans mon environnement de travail comme un outil
                  d&apos;amplification — elle m&apos;accompagne, mais je reste maître de
                  ce que je conçois et livre. Je me forme également à l&apos;usage
                  d&apos;agents d&apos;automatisation comme n8n pour construire des solutions
                  qui vont au-delà du simple code.
                </p>
              </div>

              {/* Skills chips */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {SKILLS.map((s) => (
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
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/joshua-benon-620088204/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                  style={{ fontSize: 13, padding: "10px 18px" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  LinkedIn
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/Akirabane"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                  style={{ fontSize: 13, padding: "10px 18px" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                  GitHub
                </a>
              </div>

            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
