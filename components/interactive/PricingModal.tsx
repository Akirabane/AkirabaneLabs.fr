"use client";

import { useEffect } from "react";
import Arrow from "../ui/Arrow";
import { PRICING_TIERS } from "../../lib/content";

type Tier = (typeof PRICING_TIERS)[number];

export default function PricingModal({ tier, onClose }: { tier: Tier; onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(12px, 3vw, 40px)",
        overflowY: "auto",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="pricing-modal-card"
        style={{
          width: "min(720px, 100%)",
          maxHeight: "90vh",
          background: tier.featured ? "var(--ink)" : "var(--bg)",
          color: tier.featured ? "var(--bg)" : "var(--ink)",
          border: "1px solid var(--line)",
          borderRadius: 20,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "clamp(20px, 3vw, 32px)",
            borderBottom: tier.featured
              ? "1px solid color-mix(in oklab, var(--bg) 18%, transparent)"
              : "1px solid var(--line)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 16,
            flexShrink: 0,
          }}
        >
          <div style={{ display: "grid", gap: 8 }}>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: tier.featured ? "color-mix(in oklab, var(--bg) 65%, transparent)" : "var(--ink-3)",
              }}
            >
              {tier.tag}
            </span>
            <h3 style={{ fontSize: "clamp(22px, 3vw, 28px)", letterSpacing: "-0.02em", color: tier.featured ? "var(--bg)" : "var(--ink)" }}>
              {tier.title}
            </h3>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: tier.featured ? "color-mix(in oklab, var(--bg) 55%, transparent)" : "var(--ink-3)" }}>
                {tier.from}
              </span>
              <span style={{ fontSize: 26, fontWeight: 500, letterSpacing: "-0.025em" }}>{tier.price}</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: tier.featured ? "color-mix(in oklab, var(--bg) 55%, transparent)" : "var(--ink-3)" }}>
                {tier.currency}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer"
            style={{
              background: "transparent",
              border: tier.featured
                ? "1px solid color-mix(in oklab, var(--bg) 20%, transparent)"
                : "1px solid var(--line)",
              borderRadius: 999,
              width: 36,
              height: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: tier.featured ? "var(--bg)" : "var(--ink)",
              flexShrink: 0,
            }}
          >
            <svg viewBox="0 0 16 16" width="14" height="14">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Body — scrollable */}
        <div
          data-scroll-passthrough="true"
          style={{
            padding: "clamp(20px, 3vw, 32px)",
            overflowY: "auto",
            display: "grid",
            gap: 24,
            flex: 1,
          }}
        >
          {/* Description */}
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.55,
              color: tier.featured ? "color-mix(in oklab, var(--bg) 78%, transparent)" : "var(--ink-2)",
              margin: 0,
            }}
          >
            {tier.desc}
          </p>

          {/* For who */}
          <Section title="Pour qui ?" featured={tier.featured}>
            <p style={{ fontSize: 14.5, lineHeight: 1.55, color: tier.featured ? "color-mix(in oklab, var(--bg) 78%, transparent)" : "var(--ink-2)", margin: 0 }}>
              {tier.details.forWho}
            </p>
          </Section>

          {/* Meta — timeline / payment */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <MetaBlock label="Délai" value={tier.details.timeline} featured={tier.featured} />
            <MetaBlock label="Paiement" value={tier.details.payment} featured={tier.featured} />
          </div>

          {/* Deliverables */}
          <Section title="Ce qui est livré" featured={tier.featured}>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
              {tier.details.deliverables.map((d) => (
                <li key={d} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14, lineHeight: 1.5, color: tier.featured ? "color-mix(in oklab, var(--bg) 85%, transparent)" : "var(--ink-2)" }}>
                  <Check featured={tier.featured} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Extras */}
          <Section title="Inclus en plus" featured={tier.featured}>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
              {tier.details.extras.map((d) => (
                <li key={d} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14, lineHeight: 1.5, color: tier.featured ? "color-mix(in oklab, var(--bg) 85%, transparent)" : "var(--ink-2)" }}>
                  <Plus featured={tier.featured} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Not included */}
          <Section title="Pas inclus" featured={tier.featured}>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
              {tier.details.notIncluded.map((d) => (
                <li key={d} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 13.5, lineHeight: 1.5, color: tier.featured ? "color-mix(in oklab, var(--bg) 55%, transparent)" : "var(--ink-3)" }}>
                  <Dash featured={tier.featured} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {/* Footer CTA */}
        <div
          style={{
            padding: "clamp(16px, 2vw, 22px) clamp(20px, 3vw, 32px)",
            borderTop: tier.featured ? "1px solid color-mix(in oklab, var(--bg) 18%, transparent)" : "1px solid var(--line)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
            flexShrink: 0,
          }}
        >
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: tier.featured ? "color-mix(in oklab, var(--bg) 55%, transparent)" : "var(--ink-3)" }}>
            Devis ferme avant de démarrer
          </span>
          <a
            href="#contact"
            onClick={onClose}
            className="btn btn-primary"
            style={{ padding: "11px 22px", fontSize: 14 }}
          >
            Demander un devis <Arrow />
          </a>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children, featured }: { title: string; children: React.ReactNode; featured: boolean }) {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h4
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: featured ? "color-mix(in oklab, var(--bg) 60%, transparent)" : "var(--ink-3)",
          fontWeight: 500,
        }}
      >
        {title}
      </h4>
      {children}
    </div>
  );
}

function MetaBlock({ label, value, featured }: { label: string; value: string; featured: boolean }) {
  return (
    <div
      style={{
        background: featured ? "color-mix(in oklab, var(--bg) 8%, transparent)" : "var(--bg-2)",
        border: featured ? "1px solid color-mix(in oklab, var(--bg) 14%, transparent)" : "1px solid var(--line)",
        borderRadius: 12,
        padding: "14px 16px",
        display: "grid",
        gap: 6,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 10.5,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: featured ? "color-mix(in oklab, var(--bg) 55%, transparent)" : "var(--ink-3)",
        }}
      >
        {label}
      </span>
      <span style={{ fontSize: 14, fontWeight: 500, color: featured ? "var(--bg)" : "var(--ink)" }}>
        {value}
      </span>
    </div>
  );
}

function Check({ featured }: { featured: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" style={{ flexShrink: 0, marginTop: 3, color: "var(--accent)" }}>
      <path
        d="M3 8l3.5 3.5L13 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Plus({ featured }: { featured: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" style={{ flexShrink: 0, marginTop: 3, color: "var(--accent)" }}>
      <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Dash({ featured }: { featured: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" style={{ flexShrink: 0, marginTop: 5, color: featured ? "color-mix(in oklab, var(--bg) 40%, transparent)" : "var(--ink-3)" }}>
      <path d="M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
