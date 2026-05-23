import Reveal from "../interactive/Reveal";
import { PROCESS_STEPS } from "../../lib/content";

export default function Process() {
  return (
    <section id="process">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Process</span>
          <h2>
            Trois étapes.{" "}
            <span className="serif-italic" style={{ color: "var(--ink-3)" }}>
              Zéro friction.
            </span>
          </h2>
          <p className="lede">
            Une méthode simple, transparente, qui évite les surprises, et qui livre vraiment.
          </p>
        </Reveal>

        <div className="process-grid">
          {PROCESS_STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div style={{ background: "var(--bg)", border: "1px solid var(--line)", borderRadius: 16, padding: 28, height: "100%", display: "flex", flexDirection: "column", gap: 16, position: "relative" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 64, lineHeight: 1, color: "var(--accent)" }}>
                    {s.n}
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.08em", textTransform: "uppercase", border: "1px solid var(--line)", borderRadius: 999, padding: "4px 10px" }}>
                    {s.ms}
                  </span>
                </div>
                <h3 style={{ fontSize: 22, letterSpacing: "-0.02em" }}>{s.title}</h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.55 }}>{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
