import Reveal from "../interactive/Reveal";
import { DELIVERY_ITEMS } from "../../lib/content";

export default function Delivery() {
  return (
    <section id="delivery">
      <div className="wrap">
        <div className="two-col delivery-two-col" style={{ background: "var(--bg)", border: "1px solid var(--line)", borderRadius: 24, padding: "clamp(28px, 4vw, 56px)" }}>
          <Reveal>
            <span className="eyebrow">Après la livraison</span>
            <h2 style={{ fontSize: "clamp(28px, 3.6vw, 40px)", marginTop: 20, letterSpacing: "-0.025em", lineHeight: 1.1 }}>
              Vous repartez{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>
                propriétaire
              </span>{" "}
              et autonome.
            </h2>
            <p style={{ marginTop: 18, color: "var(--ink-2)", maxWidth: "40ch", fontSize: 16 }}>
              Pas d&apos;abonnement caché. Pas de dépendance permanente. Le produit est à vous, code, documentation, formation incluse.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid" }}>
              {DELIVERY_ITEMS.map((it, i) => (
                <li key={it.k} className="delivery-row" style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 24, padding: "20px 0", borderTop: "1px solid var(--line)", borderBottom: i === DELIVERY_ITEMS.length - 1 ? "1px solid var(--line)" : "none", alignItems: "start" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.04em", color: "var(--ink)", fontWeight: 500 }}>
                    {it.k}
                  </span>
                  <span style={{ color: "var(--ink-2)", fontSize: 15, lineHeight: 1.5 }}>
                    {it.v}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
