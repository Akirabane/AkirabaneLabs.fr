"use client";

import { useEffect, useState } from "react";
import Reveal from "../interactive/Reveal";
import Arrow from "../ui/Arrow";
import { BrandLockup } from "../ui/Logo";
import { WORK_PROJECTS } from "../../lib/content";

type Project = (typeof WORK_PROJECTS)[number];

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

function DesktopModal({ project, onClose }: { project: Project; onClose: () => void }) {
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
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(12px, 3vw, 40px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(83vw, 1920px)",
          aspectRatio: "16 / 9",
          maxHeight: "92vh",
          background: "var(--bg-2)",
          borderRadius: 16,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
          border: "1px solid var(--line)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 16px",
            background: "var(--bg-3)",
            borderBottom: "1px solid var(--line)",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", gap: 6 }}>
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
            ))}
          </div>
          <div
            style={{
              flex: 1,
              background: "var(--bg)",
              border: "1px solid var(--line)",
              borderRadius: 6,
              padding: "4px 10px",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "var(--ink-3)",
              textAlign: "center",
            }}
          >
            {project.name} — Aperçu maquette
          </div>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--ink-3)",
              cursor: "pointer",
              padding: "4px 6px",
              borderRadius: 6,
              lineHeight: 1,
              fontSize: 18,
            }}
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>
        {(project.previewModal || project.preview) ? (
          <iframe
            src={project.previewModal || project.preview || ""}
            title={project.name}
            style={{ flex: 1, border: "none", width: "100%" }}
            loading="lazy"
          />
        ) : (
          <div style={{ flex: 1, display: "grid", placeItems: "center", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--ink-3)" }}>
            Maquette à venir
          </div>
        )}
      </div>
    </div>
  );
}

function MobileFullscreen({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1100,
        background: "var(--bg)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top bar — themed */}
      <div
        style={{
          background: "var(--ink)",
          color: "var(--bg)",
          padding: "10px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexShrink: 0,
          borderBottom: "1px solid color-mix(in oklab, var(--bg) 18%, transparent)",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Retour au site"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "var(--accent)",
            color: "var(--accent-ink)",
            border: "none",
            borderRadius: 999,
            padding: "8px 14px 8px 10px",
            fontFamily: "var(--font-sans)",
            fontSize: 13,
            fontWeight: 500,
            cursor: "pointer",
            letterSpacing: "-0.005em",
          }}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Retour
        </button>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, flex: 1, overflow: "hidden", textAlign: "center" }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: "var(--bg)", letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" }}>
            {project.name}
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, letterSpacing: "0.06em", textTransform: "uppercase", color: "color-mix(in oklab, var(--bg) 60%, transparent)" }}>
            Aperçu maquette
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
          <BrandLockup logo="slash" size={18} />
        </div>
      </div>

      {/* iframe fullscreen */}
      <div style={{ flex: 1, overflow: "hidden", background: "var(--bg-2)" }}>
        {(project.previewModal || project.preview) ? (
          <iframe
            src={project.previewModal || project.preview || ""}
            title={project.name}
            style={{ width: "100%", height: "100%", border: "none", display: "block" }}
            loading="lazy"
          />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "grid", placeItems: "center", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--ink-3)" }}>
            Maquette à venir
          </div>
        )}
      </div>
    </div>
  );
}

export default function Work() {
  const [open, setOpen] = useState<number | null>(null);
  const isMobile = useIsMobile();

  return (
    <section id="work">
      {open !== null && (
        isMobile ? (
          <MobileFullscreen project={WORK_PROJECTS[open]} onClose={() => setOpen(null)} />
        ) : (
          <DesktopModal project={WORK_PROJECTS[open]} onClose={() => setOpen(null)} />
        )
      )}

      <div className="wrap">
        <Reveal>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24, flexWrap: "wrap", marginBottom: 32 }}>
            <div style={{ display: "grid", gap: 18, maxWidth: 760 }}>
              <span className="eyebrow">Réalisations</span>
              <h2 style={{ fontSize: "clamp(32px, 4.5vw, 52px)" }}>
                Quelques projets{" "}
                <span className="serif-italic" style={{ color: "var(--ink-3)" }}>
                  récents.
                </span>
              </h2>
            </div>
            <a href="#contact" className="btn btn-ghost" style={{ alignSelf: "flex-end" }}>
              Voir une étude de cas <Arrow />
            </a>
          </div>
        </Reveal>

        <div className="work-grid">
          {WORK_PROJECTS.map((p, i) => (
            <Reveal key={i} delay={i * 80}>
              <article className="work-card" onClick={() => p.preview ? setOpen(i) : undefined} style={{ background: "var(--bg)", border: "1px solid var(--line)", borderRadius: 16, overflow: "hidden", height: "100%", display: "flex", flexDirection: "column", cursor: p.preview ? "pointer" : "default" }}>
                {p.preview ? (
                  <div className="work-thumb" style={{ position: "relative", borderBottom: "1px solid var(--line)", overflow: "hidden", background: "var(--bg-2)" }}>
                    <iframe src={`${p.preview}?v=3`} title={`Aperçu ${p.name}`} loading="lazy" tabIndex={-1} aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, width: "500%", height: "500%", transform: "scale(0.2)", transformOrigin: "0 0", pointerEvents: "none", border: "none" }} />
                    <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div className="work-play-btn" style={{ width: 40, height: 40, borderRadius: "50%", background: p.accentColor || "var(--accent)", display: "grid", placeItems: "center", color: "#fff", boxShadow: `0 4px 16px ${p.accentColor || "var(--accent)"}88`, opacity: 0, transition: "opacity .2s" }}>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                      </div>
                    </div>
                    <span style={{ position: "absolute", bottom: 10, left: 12, fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)", background: "var(--bg)", padding: "3px 8px", borderRadius: 999, border: "1px solid var(--line)" }}>
                      {p.tag} · {p.year}
                    </span>
                  </div>
                ) : p.note ? (
                  <div className="work-thumb" style={{ background: `linear-gradient(135deg, color-mix(in oklab, ${p.accentColor} 8%, var(--bg-2)) 0%, var(--bg-2) 60%)`, position: "relative", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: p.accentColor || "var(--accent)", background: `color-mix(in oklab, ${p.accentColor} 12%, var(--bg))`, padding: "5px 12px", borderRadius: 999, border: `1px solid color-mix(in oklab, ${p.accentColor} 30%, transparent)` }}>
                        {p.note}
                      </span>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, letterSpacing: "0.06em", color: "var(--ink-3)" }}>
                        akirabanelabs.fr
                      </span>
                    </div>
                    <span style={{ position: "absolute", top: 14, left: 14, fontFamily: "var(--font-mono)", fontSize: 10.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)" }}>
                      {p.tag} · {p.year}
                    </span>
                  </div>
                ) : (
                  <div className="work-thumb" style={{ background: "repeating-linear-gradient(135deg, var(--bg-2) 0 8px, var(--bg-3) 8px 16px)", position: "relative", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)", background: "var(--bg)", padding: "6px 12px", borderRadius: 999, border: "1px solid var(--line)" }}>
                      Bientôt disponible
                    </span>
                    <span style={{ position: "absolute", top: 14, left: 14, fontFamily: "var(--font-mono)", fontSize: 10.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)" }}>
                      {p.tag} · {p.year}
                    </span>
                  </div>
                )}
                <div style={{ padding: "12px 18px 14px", display: "grid", gap: 4 }}>
                  <h3 style={{ fontSize: 16, letterSpacing: "-0.02em" }}>{p.name}</h3>
                  <p style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.4, margin: 0 }}>{p.result}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
