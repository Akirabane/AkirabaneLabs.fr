"use client";

import { useState } from "react";
import Reveal from "../interactive/Reveal";
import Arrow from "../ui/Arrow";
import PricingModal from "../interactive/PricingModal";
import { PRICING_TIERS, PRICING_META } from "../../lib/content";

export default function Pricing() {
  const [openTier, setOpenTier] = useState<number | null>(null);

  return (
    <section id="pricing">
      {openTier !== null && (
        <PricingModal tier={PRICING_TIERS[openTier]} onClose={() => setOpenTier(null)} />
      )}

      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Tarifs</span>
          <h2>
            Des fourchettes claires.{" "}
            <span className="serif-italic" style={{ color: "var(--ink-3)" }}>
              Devis ferme avant de démarrer.
            </span>
          </h2>
        </Reveal>

        <div className="pricing-grid">
          {PRICING_TIERS.map((t, i) => (
            <Reveal key={t.title} delay={i * 70}>
              <article
                className={"price-card" + (t.featured ? " featured" : "")}
                onClick={() => setOpenTier(i)}
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  padding: 22,
                  gap: 14,
                  borderRadius: 16,
                  border: "1px solid var(--line)",
                  background: t.featured ? "var(--ink)" : "var(--bg)",
                  color: t.featured ? "var(--bg)" : "var(--ink)",
                  position: "relative",
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: t.featured ? "color-mix(in oklab, var(--bg) 65%, transparent)" : "var(--ink-3)",
                    }}
                  >
                    {t.tag}
                  </span>
                  {t.featured && (
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 10,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "var(--accent-ink)",
                        background: "var(--accent)",
                        padding: "4px 10px",
                        borderRadius: 999,
                        whiteSpace: "nowrap",
                        lineHeight: 1.2,
                      }}
                    >
                      Le plus demandé
                    </span>
                  )}
                </div>

                <h3 style={{ letterSpacing: "-0.02em", color: t.featured ? "var(--bg)" : "var(--ink)" }}>
                  {t.title}
                </h3>

                <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: t.featured ? "color-mix(in oklab, var(--bg) 55%, transparent)" : "var(--ink-3)",
                    }}
                  >
                    {t.from}
                  </span>
                  <span className="price-amount" style={{ letterSpacing: "-0.025em", fontWeight: 500 }}>
                    {t.price}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      color: t.featured ? "color-mix(in oklab, var(--bg) 55%, transparent)" : "var(--ink-3)",
                    }}
                  >
                    {t.currency}
                  </span>
                </div>

                <p
                  className="price-desc"
                  style={{
                    lineHeight: 1.5,
                    color: t.featured ? "color-mix(in oklab, var(--bg) 72%, transparent)" : "var(--ink-2)",
                    margin: 0,
                  }}
                >
                  {t.desc}
                </p>

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "auto 0 0",
                    display: "grid",
                    gap: 7,
                    paddingTop: 14,
                    borderTop: t.featured
                      ? "1px dashed color-mix(in oklab, var(--bg) 22%, transparent)"
                      : "1px dashed var(--line-2)",
                  }}
                >
                  {t.includes.map((b) => (
                    <li
                      key={b}
                      style={{
                        color: t.featured ? "color-mix(in oklab, var(--bg) 80%, transparent)" : "var(--ink-2)",
                        display: "flex",
                        gap: 10,
                        alignItems: "flex-start",
                        lineHeight: 1.45,
                      }}
                    >
                      <span
                        style={{
                          marginTop: 7,
                          width: 4,
                          height: 4,
                          background: "var(--accent)",
                          borderRadius: 999,
                          flexShrink: 0,
                        }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>

                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    marginTop: 4,
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenTier(i);
                    }}
                    className="btn btn-ghost"
                    style={{
                      justifyContent: "center",
                      padding: "10px 16px",
                      fontSize: 13,
                      flex: 1,
                      borderColor: t.featured ? "color-mix(in oklab, var(--bg) 24%, transparent)" : "var(--line)",
                      color: t.featured ? "var(--bg)" : "var(--ink)",
                      background: "transparent",
                    }}
                  >
                    Détails
                  </button>
                  <a
                    href="#contact"
                    onClick={(e) => e.stopPropagation()}
                    className={t.featured ? "btn btn-primary" : "btn btn-ink"}
                    style={{ justifyContent: "center", padding: "10px 16px", fontSize: 13, flex: 1 }}
                  >
                    Devis <Arrow />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="pricing-meta-grid" style={{ marginTop: 20 }}>
            {PRICING_META.map((it) => (
              <div key={it.k} style={{ background: "var(--bg)", padding: "20px 22px", display: "grid", gap: 8 }}>
                <span
                  className="meta-k"
                  style={{
                    fontFamily: "var(--font-mono)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--ink-3)",
                  }}
                >
                  {it.k}
                </span>
                <span className="meta-v" style={{ letterSpacing: "-0.02em", fontWeight: 500, color: "var(--ink)" }}>
                  {it.v}
                </span>
                <span className="meta-d" style={{ color: "var(--ink-2)", lineHeight: 1.5 }}>
                  {it.d}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
