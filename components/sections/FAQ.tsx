"use client";

import { useState } from "react";
import Reveal from "../interactive/Reveal";
import { FAQ_ITEMS } from "../../lib/content";

export default function FAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq">
      <div className="wrap">
        <div className="two-col faq-two-col">
          <Reveal>
            <span className="eyebrow" style={{ marginBottom: 24, display: "inline-flex" }}>
              FAQ
            </span>
            <h2 style={{ fontSize: "clamp(32px, 4.5vw, 52px)" }}>
              Les questions{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>
                qu&apos;on me pose
              </span>{" "}
              le plus souvent.
            </h2>
            <p style={{ marginTop: 18, color: "var(--ink-2)", maxWidth: "36ch" }}>
              Toujours pas votre réponse ? Posez la directement,{" "}
              <a href="#contact" style={{ borderBottom: "1px solid var(--accent)", paddingBottom: 1 }}>
                via le formulaire
              </a>
              .
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div style={{ display: "grid" }}>
              {FAQ_ITEMS.map((it, i) => {
                const isOpen = open === i;
                return (
                  <div key={i} style={{ borderTop: "1px solid var(--line)", borderBottom: i === FAQ_ITEMS.length - 1 ? "1px solid var(--line)" : "none" }}>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="faq-trigger"
                      style={{ background: "transparent", border: "none", width: "100%", textAlign: "left", padding: "22px 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, color: "var(--ink)", fontSize: 18, fontWeight: 500, letterSpacing: "-0.015em", transition: "color .2s ease" }}
                    >
                      <span>{it.q}</span>
                      <span aria-hidden="true" style={{ width: 28, height: 28, borderRadius: 999, border: "1px solid var(--line-2)", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background .2s ease, color .2s ease, transform .2s ease", background: isOpen ? "var(--ink)" : "transparent", color: isOpen ? "var(--bg)" : "var(--ink-2)", transform: isOpen ? "rotate(45deg)" : "rotate(0)" }}>
                        <svg viewBox="0 0 10 10" width="10" height="10">
                          <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>
                    <div style={{ display: "grid", gridTemplateRows: isOpen ? "1fr" : "0fr", transition: "grid-template-rows .3s ease" }}>
                      <div style={{ overflow: "hidden" }}>
                        <p style={{ paddingBottom: 22, paddingRight: 40, color: "var(--ink-2)", lineHeight: 1.6, fontSize: 15.5 }}>
                          {it.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
