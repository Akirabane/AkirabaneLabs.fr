"use client";

import { useEffect, useState } from "react";
import Reveal from "../interactive/Reveal";

type Testimonial = {
  id: number;
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [show, setShow] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/testimonials")
      .then((r) => r.json())
      .then((data) => {
        setShow(data.show && Array.isArray(data.testimonials) && data.testimonials.length > 0);
        setTestimonials(data.testimonials || []);
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  if (!loaded || !show || testimonials.length === 0) return null;

  return (
    <section id="testimonials">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Témoignages</span>
          <h2>
            Ce qu&apos;ils en{" "}
            <span className="serif-italic" style={{ color: "var(--accent)" }}>
              disent.
            </span>
          </h2>
        </Reveal>

        <div className="testi-grid">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 80}>
              <article
                style={{
                  background: "var(--bg-2)",
                  border: "1px solid var(--line)",
                  borderRadius: 16,
                  padding: "clamp(28px, 3vw, 44px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 28,
                  height: "100%",
                }}
              >
                {/* Guillemets décoratifs */}
                <span
                  aria-hidden="true"
                  style={{
                    fontFamily: "var(--font-instrument)",
                    fontSize: "clamp(48px, 5vw, 72px)",
                    lineHeight: 1,
                    color: "var(--accent)",
                    opacity: 0.6,
                    display: "block",
                    marginBottom: -16,
                  }}
                >
                  &ldquo;
                </span>

                {/* Citation */}
                <blockquote
                  style={{
                    fontFamily: "var(--font-instrument)",
                    fontStyle: "italic",
                    fontSize: "clamp(17px, 1.5vw, 21px)",
                    lineHeight: 1.55,
                    letterSpacing: "-0.01em",
                    color: "var(--ink)",
                    margin: 0,
                    flex: 1,
                  }}
                >
                  {t.quote}
                </blockquote>

                {/* Auteur */}
                <footer
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    borderTop: "1px solid var(--line)",
                    paddingTop: 20,
                  }}
                >
                  {/* Avatar initiales */}
                  <div
                    aria-hidden="true"
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: "50%",
                      background: `color-mix(in oklab, var(--accent) 18%, var(--bg-3))`,
                      border: `1px solid color-mix(in oklab, var(--accent) 30%, transparent)`,
                      display: "grid",
                      placeItems: "center",
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      letterSpacing: "0.06em",
                      color: "var(--accent)",
                      flexShrink: 0,
                    }}
                  >
                    {t.initials}
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                        color: "var(--ink)",
                      }}
                    >
                      {t.name}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 10.5,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "var(--ink-3)",
                      }}
                    >
                      {t.role}
                    </span>
                  </div>

                  {/* Étoiles */}
                  <div
                    aria-label="5 étoiles"
                    style={{
                      marginLeft: "auto",
                      display: "flex",
                      gap: 3,
                      color: "var(--accent)",
                    }}
                  >
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
