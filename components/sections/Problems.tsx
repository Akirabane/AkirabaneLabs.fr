import Reveal from "../interactive/Reveal";
import { PROBLEMS } from "../../lib/content";

export default function Problems() {
  return (
    <section id="problems">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Pourquoi vous êtes ici</span>
          <h2>
            Le web n&apos;attend pas.{" "}
            <span className="serif-italic" style={{ color: "var(--ink-3)" }}>
              Et le vôtre, où en est-il ?
            </span>
          </h2>
          <p className="lede">
            La plupart des entreprises perdent des clients sans s&apos;en rendre compte. Quatre symptômes reviennent presque toujours.
          </p>
        </Reveal>

        <div className="problems-grid">
          {PROBLEMS.map((it, i) => (
            <div key={it.label} className="problem-cell">
              <Reveal delay={i * 80}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)" }}>
                  {it.label}
                </span>
                <div style={{ marginTop: 60 }}>
                  <h3 style={{ fontSize: 19, marginBottom: 10, lineHeight: 1.25 }}>{it.title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.55 }}>{it.body}</p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
