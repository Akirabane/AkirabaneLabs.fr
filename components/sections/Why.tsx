import Reveal from "../interactive/Reveal";
import { WHY_ITEMS } from "../../lib/content";

export default function Why() {
  return (
    <section id="why">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Pourquoi me choisir</span>
          <h2>
            La taille d&apos;un studio.{" "}
            <span className="serif-italic" style={{ color: "var(--accent)" }}>
              L&apos;exigence d&apos;un produit.
            </span>
          </h2>
        </Reveal>

        <div style={{ display: "grid", gap: 0 }}>
          {WHY_ITEMS.map((it, i) => (
            <Reveal key={it.n} delay={i * 70}>
              <div className="why-row" style={{ display: "grid", gridTemplateColumns: "120px 1fr 1.2fr", gap: 32, padding: "28px 0", borderTop: "1px solid var(--line)", borderBottom: i === WHY_ITEMS.length - 1 ? "1px solid var(--line)" : "none", alignItems: "start" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.08em", color: "var(--ink-3)" }}>
                  {it.n}
                </span>
                <h3 style={{ fontSize: 22, letterSpacing: "-0.02em", lineHeight: 1.2 }}>
                  {it.title}
                </h3>
                <p style={{ fontSize: 15.5, lineHeight: 1.55, maxWidth: "52ch" }}>
                  {it.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
