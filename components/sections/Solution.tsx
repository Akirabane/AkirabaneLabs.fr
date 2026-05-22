import Reveal from "../interactive/Reveal";
import { SOLUTION_BULLETS, SOLUTION_BEFORE_AFTER } from "../../lib/content";

export default function Solution() {
  return (
    <section id="solution">
      <div className="wrap">
        <div className="two-col" style={{ alignItems: "center" }}>
          <Reveal>
            <span className="eyebrow" style={{ marginBottom: 24, display: "inline-flex" }}>
              La solution
            </span>
            <h2 style={{ fontSize: "clamp(32px, 4.5vw, 52px)", marginBottom: 28 }}>
              Un studio.{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>
                Un interlocuteur.
              </span>{" "}
              Un produit qui performe.
            </h2>
            <p style={{ fontSize: 17, marginBottom: 24, color: "var(--ink-2)" }}>
              Akirabane Labs n&apos;est pas une agence surchargée. C&apos;est un studio de développement moderne qui travaille comme un partenaire, pas comme un prestataire.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 14 }}>
              {SOLUTION_BULLETS.map((t) => (
                <li key={t} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "start" }}>
                  <span style={{ marginTop: 7, width: 14, height: 2, background: "var(--accent)", display: "block" }} />
                  <span style={{ color: "var(--ink)" }}>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150}>
            <div style={{ background: "var(--bg-2)", border: "1px solid var(--line)", borderRadius: 20, padding: 28, display: "grid", gap: 18 }}>
              {SOLUTION_BEFORE_AFTER.map((row, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "80px 1fr", alignItems: "center", gap: 16, paddingBottom: 14, borderBottom: i < SOLUTION_BEFORE_AFTER.length - 1 ? "1px dashed var(--line-2)" : "none" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: row.tone === "strong" ? "var(--accent)" : "var(--ink-3)" }}>
                    {row.k}
                  </span>
                  <span style={{ fontSize: 15, color: row.tone === "strong" ? "var(--ink)" : "var(--ink-3)", textDecoration: row.tone === "weak" ? "line-through" : "none", textDecorationColor: "var(--line-2)" }}>
                    {row.v}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
