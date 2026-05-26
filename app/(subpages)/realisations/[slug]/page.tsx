import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Reveal from "../../../../components/interactive/Reveal";
import Arrow from "../../../../components/ui/Arrow";
import { WORK_PROJECTS } from "../../../../lib/content";

const SITE_URL = "https://akirabanelabs.fr";

export function generateStaticParams() {
  return WORK_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Réalisation introuvable" };
  return {
    title: `${project.name} — Réalisation`,
    description: project.result,
    alternates: { canonical: `/realisations/${slug}` },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/realisations/${slug}`,
      title: `${project.name} — Réalisation Akirabane Labs`,
      description: project.result,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    },
  };
}

// Extended project data (details not in content.ts)
const PROJECT_DETAILS: Record<
  string,
  {
    headline: string;
    context: string;
    challenge: string;
    solution: string;
    tech: string[];
    highlights: { label: string; value: string }[];
    serviceLink: string | null;
    serviceLabel: string | null;
  }
> = {
  "akirabane-labs": {
    headline: "Le studio qui mange sa propre cuisine.",
    context:
      "Akirabane Labs est le studio lui-même — ce site est à la fois la vitrine commerciale et la démonstration technique de ce qu'on est capable de livrer. Pas de template acheté, pas de thème WordPress : tout est conçu et développé from scratch.",
    challenge:
      "Créer un site marketing qui soit aussi une preuve concrète de maîtrise technique : animations fluides, performance mesurable, SEO structuré — tout en restant sobre et élégant sur mobile comme sur 4K.",
    solution:
      "Next.js 16 (App Router, output: export), Tailwind CSS 4, OKLCH design tokens, scroll-snap section par section, JSON-LD @graph (4 nodes), chatbot IA intégré via NVIDIA llama-70b. TTFB 73 ms sur Vercel Edge CDN.",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Node.js", "NVIDIA llama-70b", "Vercel Edge CDN"],
    highlights: [
      { label: "TTFB", value: "73 ms" },
      { label: "Lighthouse", value: "90+" },
      { label: "Sections", value: "14" },
      { label: "JSON-LD nodes", value: "4" },
    ],
    serviceLink: null,
    serviceLabel: null,
  },
  "woltair-fpv": {
    headline: "Drone FPV. Design éditorial. Livraison imminente.",
    context:
      "Wolt'Air est un studio de photographie et vidéographie par drone FPV cinématographique. Le client cherchait une vitrine qui reflète l'aspect artistique de son travail — loin des sites de prestataires techniques génériques.",
    challenge:
      "Traduire l'esthétique aérienne et cinématographique en expérience web : typographie expressive, galerie immersive, palette chaude qui évoque le cinéma argentique. Tout en gardant un chargement rapide.",
    solution:
      "Site one-page avec fond crème #f3efe8, typographie serif expressive, galerie vidéo immersive. Design éditorial centré sur les visuels. Architecture HTML minimaliste pour la performance. Débundlage et optimisation du bundle 1.9 MB.",
    tech: ["HTML / CSS", "JavaScript vanilla", "Optimisation d'images WebP", "Design éditorial"],
    highlights: [
      { label: "Type", value: "Site vitrine" },
      { label: "Palette", value: "Crème & Rouille" },
      { label: "Sections", value: "6" },
      { label: "Statut", value: "Livraison imminente" },
    ],
    serviceLink: "/services/site-vitrine",
    serviceLabel: "En savoir plus sur les sites vitrines",
  },
  "complexe-aquatique": {
    headline: "Refonte conceptuelle. 14 sections. Parcours utilisateur repensé.",
    context:
      "Exercice de refonte conceptuelle d'un complexe aquatique régional. L'objectif était de démontrer ce qu'une refonte professionnelle apporte concrètement : de l'institution administrative au site orienté conversion.",
    challenge:
      "Partir d'un site institutionnel classique (couleurs vieillissantes, navigation confuse, 0 appel à l'action) et le transformer en expérience immersive qui guide le visiteur vers la réservation ou le contact.",
    solution:
      "14 sections structurées avec hierarchy claire. Design immersif en bleu profond, animations au scroll, parcours utilisateur entièrement repensé. Avant/après visuels. SEO sémantique structuré avec sections nommées explicitement.",
    tech: ["HTML / CSS", "JavaScript", "Design immersif", "UX / Conversion"],
    highlights: [
      { label: "Type", value: "Refonte concept" },
      { label: "Sections", value: "14" },
      { label: "Couleur", value: "Bleu immersif" },
      { label: "Focus", value: "Conversion" },
    ],
    serviceLink: "/services/refonte-audit",
    serviceLabel: "En savoir plus sur les refontes",
  },
};

export default async function RealisationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const details = PROJECT_DETAILS[slug];
  if (!details) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${SITE_URL}/realisations/${slug}`,
    name: project.name,
    description: project.result,
    creator: { "@id": `${SITE_URL}/#person` },
    dateCreated: project.year,
    url: `${SITE_URL}/realisations/${slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Hero ───────���───────────────────────────── */}
      <section className="page-hero" data-bg="1">
        <div className="wrap">
          {/* Breadcrumb */}
          <Reveal>
            <nav aria-label="Fil d'Ariane" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "clamp(24px, 3.5vh, 40px)", fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.06em", color: "var(--ink-3)" }}>
              <a href="/#work" style={{ color: "var(--ink-3)", borderBottom: "none" }}>Réalisations</a>
              <span>/</span>
              <span style={{ color: "var(--ink-2)" }}>{project.name}</span>
            </nav>
          </Reveal>

          <div style={{ display: "grid", gap: "clamp(32px, 4vw, 56px)", maxWidth: 840 }}>
            <Reveal>
              <div style={{ display: "flex", flexDirection: "column", gap: "clamp(16px, 2.5vh, 24px)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      padding: "4px 12px",
                      borderRadius: 999,
                      background: `color-mix(in oklab, ${project.accentColor} 16%, transparent)`,
                      border: `1px solid color-mix(in oklab, ${project.accentColor} 35%, transparent)`,
                      color: project.accentColor,
                    }}
                  >
                    {project.tag}
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.06em" }}>{project.year}</span>
                </div>
                <h1 className="page-h1">
                  {project.name}
                </h1>
                <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(16px, 1.8vw, 22px)", color: "var(--ink-2)", lineHeight: 1.55 }}>
                  {details.headline}
                </p>
              </div>
            </Reveal>

            {/* Stats */}
            <Reveal delay={80}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "var(--line)", border: "1px solid var(--line)", borderRadius: 14, overflow: "hidden" }} className="stats-row">
                {details.highlights.map((h) => (
                  <div key={h.label} style={{ background: "var(--bg-2)", padding: "clamp(14px, 2vw, 20px)", display: "flex", flexDirection: "column", gap: 4 }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(15px, 1.8vw, 20px)", fontWeight: 600, color: project.accentColor, letterSpacing: "-0.02em" }}>{h.value}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.06em", textTransform: "uppercase" }}>{h.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Aperçu iframe ──────────────────────────── */}
      {project.preview && (
        <section data-bg="2">
          <div className="wrap">
            <Reveal>
              <div style={{ border: "1px solid var(--line)", borderRadius: 16, overflow: "hidden", background: "var(--bg-3)", aspectRatio: "16 / 9", position: "relative" }}>
                <iframe
                  src={project.previewModal || project.preview}
                  title={`Aperçu de ${project.name}`}
                  style={{ width: "100%", height: "100%", border: "none", display: "block" }}
                  loading="lazy"
                />
                <a
                  href={project.previewModal || project.preview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                  style={{
                    position: "absolute",
                    bottom: 16,
                    right: 16,
                    fontSize: 12,
                    padding: "8px 14px",
                    background: "color-mix(in oklab, var(--bg) 85%, transparent)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  Ouvrir en plein écran <Arrow />
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── Contexte / Challenge / Solution ────────── */}
      <section data-bg="1">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", gap: "clamp(12px, 2vw, 24px)" }}>
            {[
              { label: "Contexte", text: details.context },
              { label: "Défi", text: details.challenge },
              { label: "Solution", text: details.solution },
            ].map((block, i) => (
              <Reveal key={block.label} delay={i * 80}>
                <div style={{ background: "var(--bg-2)", border: "1px solid var(--line)", borderRadius: 16, padding: "clamp(20px, 2.4vw, 28px)", display: "flex", flexDirection: "column", gap: 12 }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: project.accentColor }}>{block.label}</span>
                  <p style={{ fontSize: "clamp(13.5px, 1.15vw, 15px)", lineHeight: 1.65, color: "var(--ink-2)" }}>{block.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Technologies ──────────────────────────── */}
      <section data-bg="2">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Technologies utilisées</span>
            <h2>Stack{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>technique.</span>
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {details.tech.map((t) => (
                <span key={t} style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.05em", padding: "7px 16px", borderRadius: 999, border: "1px solid var(--line)", background: "var(--bg)", color: "var(--ink-2)" }}>
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Navigation projets + CTA ──────────────── */}
      <section data-bg="1">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(16px, 3vw, 32px)", alignItems: "center" }} className="two-col">
            <Reveal>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <h2 style={{ fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 500, letterSpacing: "-0.025em" }}>
                  Voir{" "}
                  <span className="serif-italic" style={{ color: "var(--accent)" }}>d&apos;autres réalisations.</span>
                </h2>
                <a href="/#work" className="btn btn-ghost" style={{ alignSelf: "flex-start" }}>
                  ← Retour aux réalisations
                </a>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div style={{ background: "var(--bg-2)", border: "1px solid var(--line)", borderRadius: 20, padding: "clamp(24px, 3.5vw, 40px)", display: "flex", flexDirection: "column", gap: 16 }}>
                <p style={{ fontSize: "clamp(14px, 1.3vw, 16px)", color: "var(--ink-2)", lineHeight: 1.6 }}>
                  Vous avez un projet similaire ? Premier échange gratuit, devis ferme sous 48h.
                </p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <a href="/#contact" className="btn btn-primary" style={{ fontSize: 13 }}>
                    Discuter de mon projet <Arrow />
                  </a>
                  {details.serviceLink && (
                    <a href={details.serviceLink} className="btn btn-ghost" style={{ fontSize: 13 }}>
                      {details.serviceLabel}
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
