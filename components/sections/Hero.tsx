import Reveal from "../interactive/Reveal";
import Arrow from "../ui/Arrow";
import { SLOGANS, type SloganKey } from "../../lib/content";

function HeroVisual() {
  return (
    <div className="hero-visual">
      {/* Browser mock */}
      <div className="hero-browser-mock" style={{ background: "var(--bg-2)", border: "1px solid var(--line)", borderRadius: 16, overflow: "hidden", minHeight: 320 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 14px", borderBottom: "1px solid var(--line)" }}>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ width: 10, height: 10, borderRadius: 999, background: "var(--line-2)" }} />
          ))}
          <span style={{ marginLeft: 12, fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)", background: "var(--bg)", padding: "4px 12px", borderRadius: 6, border: "1px solid var(--line)" }}>
            https://votre-projet.com
          </span>
        </div>
        <div style={{ padding: 28, display: "grid", gap: 20 }}>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <span style={{ width: 18, height: 18, borderRadius: 4, background: "var(--ink)" }} />
            <span style={{ fontSize: 13, fontWeight: 600 }}>Votre marque</span>
          </div>
          <div style={{ height: 14, width: "62%", background: "var(--line)", borderRadius: 4 }} />
          <div style={{ height: 32, width: "84%", background: "var(--ink)", borderRadius: 4, opacity: 0.92 }} />
          <div style={{ height: 14, width: "55%", background: "var(--line)", borderRadius: 4 }} />
          <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
            <span style={{ height: 36, width: 130, background: "var(--accent)", borderRadius: 999 }} />
            <span style={{ height: 36, width: 110, background: "transparent", border: "1px solid var(--line-2)", borderRadius: 999 }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 12 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ height: 80, background: "var(--bg-3)", border: "1px solid var(--line)", borderRadius: 8 }} />
            ))}
          </div>
        </div>
      </div>

      {/* Terminal + stats */}
      <div style={{ display: "grid", gap: 20 }}>
        <div className="hero-terminal-block" style={{ background: "var(--ink)", color: "var(--bg)", borderRadius: 16, padding: 22, fontFamily: "var(--font-mono)", fontSize: 13, lineHeight: 1.7, minHeight: 180 }}>
          <div style={{ opacity: 0.5 }}>~ akirabane $</div>
          <div>
            <span style={{ color: "var(--accent)" }}>npx</span> create-impact
          </div>
          <div style={{ opacity: 0.6 }}>✓ Audit performance</div>
          <div style={{ opacity: 0.6 }}>✓ Design conversion</div>
          <div style={{ opacity: 0.6 }}>✓ Déploiement edge</div>
          <div>
            <span style={{ opacity: 0.5 }}>Lighthouse:</span>{" "}
            <span style={{ color: "var(--accent)" }}>98 / 100</span>
            <span className="cursor-blink" />
          </div>
        </div>
        <div style={{ background: "var(--bg-2)", border: "1px solid var(--line)", borderRadius: 16, padding: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {[
            ["98+", "Score Lighthouse"],
            ["<2s", "Temps de chargement"],
            ["100%", "Code propre"],
            ["Edge", "Déploiement"],
          ].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-0.02em" }}>{n}</div>
              <div style={{ fontSize: 12, color: "var(--ink-3)", fontFamily: "var(--font-mono)" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero({ slogan = "idee" }: { slogan?: SloganKey }) {
  const s = SLOGANS[slogan] || SLOGANS.idee;
  return (
    <section id="top">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow" style={{ marginBottom: 24 }}>
            <span>Studio de développement web · Remote, France & international</span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h1 style={{ fontSize: "clamp(48px, 8vw, 120px)", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 0.95, maxWidth: "14ch" }}>
            {s.parts[0]}
            <span className="serif-italic" style={{ color: "var(--accent)" }}>
              {s.parts[1]}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p style={{ fontSize: "clamp(17px, 1.5vw, 21px)", maxWidth: "58ch", marginTop: 28, lineHeight: 1.45, color: "var(--ink-2)" }}>
            {s.sub}
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div style={{ display: "flex", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
            <a href="#contact" className="btn btn-primary">
              Démarrer un projet <Arrow />
            </a>
            <a href="#work" className="btn btn-ghost">
              Voir les réalisations
            </a>
          </div>
        </Reveal>

        <Reveal delay={340}>
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  );
}
