import Reveal from "../interactive/Reveal";
import { TECH_STACK } from "../../lib/content";

export default function Tech() {
  return (
    <section id="tech" aria-labelledby="tech-heading" style={{ paddingBlock: "clamp(48px, 7vw, 80px)" }}>
      <h2 id="tech-heading" className="sr-only">Stack technique</h2>
      <div className="wrap">
        <Reveal>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24, marginBottom: 24 }}>
            <span className="eyebrow" aria-hidden="true">Stack technique</span>
            <span style={{ fontSize: 13, color: "var(--ink-3)", fontFamily: "var(--font-mono)" }}>
              Outils modernes, choisis pour la perf, pas pour la hype.
            </span>
          </div>
        </Reveal>

        <Reveal>
          <div style={{ overflow: "hidden", maskImage: "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)", WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)" }}>
            <div style={{ display: "flex", gap: 0, width: "max-content", animation: "tickerSlide 40s linear infinite" }}>
              {[...TECH_STACK, ...TECH_STACK].map((t, i) => (
                <div key={i} style={{ padding: "20px 36px", fontFamily: "var(--font-mono)", fontSize: 16, color: "var(--ink-2)", borderLeft: i === 0 ? "none" : "1px solid var(--line)", whiteSpace: "nowrap" }}>
                  {t}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
