import Reveal from "../interactive/Reveal";
import Arrow from "../ui/Arrow";
import { SERVICES } from "../../lib/content";

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Services</span>
          <h2>
            Trois façons de travailler ensemble,{" "}
            <span className="serif-italic" style={{ color: "var(--ink-3)" }}>
              un seul standard de qualité.
            </span>
          </h2>
        </Reveal>

        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <article className="service-card" style={{ background: "var(--bg)", border: "1px solid var(--line)", borderRadius: 16, padding: 24, height: "100%", display: "flex", flexDirection: "column", gap: 18, position: "relative", overflow: "hidden" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em", color: "var(--ink-3)", textTransform: "uppercase" }}>
                  {s.tag}
                </div>
                <h3 style={{ fontSize: 24, letterSpacing: "-0.02em" }}>{s.title}</h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.55 }}>{s.body}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "auto 0 0", display: "grid", gap: 6, paddingTop: 14, borderTop: "1px dashed var(--line-2)" }}>
                  {s.bullets.map((b) => (
                    <li key={b} style={{ fontSize: 13, color: "var(--ink-2)", display: "flex", gap: 10, alignItems: "center" }}>
                      <span style={{ width: 4, height: 4, background: "var(--accent)", borderRadius: 999 }} />
                      {b}
                    </li>
                  ))}
                </ul>
                <a
                  href={s.href}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12,
                    fontFamily: "var(--font-mono)",
                    letterSpacing: "0.04em",
                    color: "var(--accent)",
                    paddingTop: 10,
                    borderTop: "1px solid var(--line)",
                    marginTop: 4,
                    textTransform: "uppercase",
                    transition: "gap .2s ease",
                  }}
                  className="service-learn-more"
                >
                  En savoir plus <Arrow size={11} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
