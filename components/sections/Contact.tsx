"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Reveal from "../interactive/Reveal";
import Arrow from "../ui/Arrow";

const fieldStyle: CSSProperties = {
  width: "100%",
  background: "color-mix(in oklab, var(--bg) 6%, transparent)",
  border: "1px solid color-mix(in oklab, var(--bg) 20%, transparent)",
  borderRadius: 10,
  padding: "12px 14px",
  color: "var(--bg)",
  fontFamily: "var(--font-sans)",
  fontSize: 14.5,
  outline: "none",
};

const pillRow: CSSProperties = { display: "flex", flexWrap: "wrap", gap: 6 };

function PillToggle({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        padding: "7px 12px",
        borderRadius: 999,
        fontSize: 12.5,
        border: "1px solid color-mix(in oklab, var(--bg) 22%, transparent)",
        background: active ? "var(--accent)" : "transparent",
        color: active ? "var(--accent-ink)" : "color-mix(in oklab, var(--bg) 85%, transparent)",
        fontFamily: "var(--font-sans)",
      }}
    >
      {children}
    </button>
  );
}

const labelTextStyle: CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 11,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "color-mix(in oklab, var(--bg) 60%, transparent)",
};

const errorTextStyle: CSSProperties = {
  fontSize: 12,
  color: "var(--accent)",
  fontFamily: "var(--font-mono)",
};

function Field({
  label,
  htmlFor,
  input,
  error,
}: {
  label: string;
  htmlFor: string;
  input: ReactNode;
  error?: string;
}) {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <label htmlFor={htmlFor} style={labelTextStyle}>
        {label}
      </label>
      {input}
      {error && <span style={errorTextStyle}>{error}</span>}
    </div>
  );
}

function PillGroup({
  label,
  name,
  options,
  value,
  onChange,
}: {
  label: string;
  name: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const groupId = `${name}-group-label`;
  return (
    <div role="group" aria-labelledby={groupId} style={{ display: "grid", gap: 8 }}>
      <span id={groupId} style={labelTextStyle}>
        {label}
      </span>
      <div style={pillRow}>
        {options.map((o) => (
          <PillToggle key={o} active={value === o} onClick={() => onChange(o)}>
            {o}
          </PillToggle>
        ))}
      </div>
    </div>
  );
}

function Detail({ k, v }: { k: string; v: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 12, alignItems: "baseline", paddingBottom: 12, borderBottom: "1px dashed color-mix(in oklab, var(--bg) 18%, transparent)" }}>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "color-mix(in oklab, var(--bg) 55%, transparent)" }}>
        {k}
      </span>
      <span style={{ color: "var(--bg)", fontSize: 15 }}>{v}</span>
    </div>
  );
}

function SuccessState() {
  return (
    <div style={{ background: "color-mix(in oklab, var(--bg) 8%, transparent)", border: "1px solid color-mix(in oklab, var(--bg) 18%, transparent)", borderRadius: 16, padding: 40, display: "grid", gap: 16, alignContent: "center", textAlign: "center", minHeight: 360 }}>
      <div style={{ margin: "0 auto", width: 56, height: 56, borderRadius: 999, background: "var(--accent)", color: "var(--accent-ink)", display: "grid", placeItems: "center" }}>
        <svg viewBox="0 0 24 24" width="22" height="22">
          <path d="M5 12l4 4 10-10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h3 style={{ color: "var(--bg)", fontSize: 24, letterSpacing: "-0.02em" }}>Brief reçu.</h3>
      <p style={{ color: "color-mix(in oklab, var(--bg) 70%, transparent)", maxWidth: "36ch", margin: "0 auto" }}>
        Merci. Je reviens vers vous sous 24h ouvrées avec une première lecture du projet et les prochaines étapes.
      </p>
    </div>
  );
}

type FormState = {
  name: string;
  email: string;
  type: string;
  budget: string;
  message: string;
  website: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    type: "Site vitrine",
    budget: "1 500–3 000 €",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [sendError, setSendError] = useState("");

  function update<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) er.name = "Votre nom est requis.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = "Email invalide.";
    if (form.message.trim().length < 10) er.message = "Décrivez votre projet en quelques mots.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus("sending");
    setSendError("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.ok) throw new Error(data.error || "Envoi impossible.");
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setSendError((err as Error).message || "Envoi impossible. Réessayez plus tard.");
    }
  }

  const types = ["Site vitrine", "Application web", "Refonte / audit", "Autre"];
  const budgets = ["< 1 500 €", "1 500–3 000 €", "3 000–6 000 €", "6 000 € +"];

  return (
    <section id="contact" style={{ paddingBottom: 0 }}>
      <div className="wrap">
        <div className="contact-card">
          <Reveal>
            <span className="eyebrow no-dot" style={{ color: "color-mix(in oklab, var(--bg) 70%, transparent)" }}>
              <span style={{ width: 6, height: 6, background: "var(--accent)", borderRadius: 999, display: "inline-block" }} />
              Discutons
            </span>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "var(--bg)", marginTop: 20, letterSpacing: "-0.03em", lineHeight: 1.02 }}>
              Votre projet,{" "}
              <span className="serif-italic" style={{ color: "var(--accent)" }}>
                en ligne plus vite.
              </span>
            </h2>
            <p style={{ marginTop: 24, fontSize: 17, color: "color-mix(in oklab, var(--bg) 75%, transparent)", maxWidth: "38ch" }}>
              Décrivez votre projet en quelques lignes. Je reviens vers vous sous 24h ouvrées avec une première analyse et un plan d&apos;action.
            </p>

            <div style={{ marginTop: 36, display: "grid", gap: 14 }}>
              <Detail k="Email" v="contact@akirabanelabs.fr" />
              <Detail k="Réponse" v="Sous 24h ouvrées" />
              <Detail k="Basé à" v="Remote, France & international" />
            </div>
          </Reveal>

          <Reveal delay={120}>
            {status === "sent" ? (
              <SuccessState />
            ) : (
              <form onSubmit={submit} style={{ background: "color-mix(in oklab, var(--bg) 8%, transparent)", border: "1px solid color-mix(in oklab, var(--bg) 18%, transparent)", borderRadius: 16, padding: 24, display: "grid", gap: 16 }}>
                <Field
                  label="Votre nom"
                  htmlFor="contact-name"
                  error={errors.name}
                  input={
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Jean Dupont"
                      style={fieldStyle}
                    />
                  }
                />
                <Field
                  label="Email"
                  htmlFor="contact-email"
                  error={errors.email}
                  input={
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="vous@entreprise.com"
                      style={fieldStyle}
                    />
                  }
                />
                <div className="grid-2">
                  <PillGroup
                    label="Type de projet"
                    name="type"
                    options={types}
                    value={form.type}
                    onChange={(v) => update("type", v)}
                  />
                  <PillGroup
                    label="Budget"
                    name="budget"
                    options={budgets}
                    value={form.budget}
                    onChange={(v) => update("budget", v)}
                  />
                </div>
                <Field
                  label="Votre projet"
                  htmlFor="contact-message"
                  error={errors.message}
                  input={
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder="Quelques lignes sur votre activité, votre objectif, et où vous en êtes."
                      style={{ ...fieldStyle, resize: "vertical", minHeight: 110 }}
                    />
                  }
                />

                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => update("website", e.target.value)}
                  style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
                  aria-hidden="true"
                />

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-primary"
                  style={{ justifyContent: "center", padding: "14px 22px", fontSize: 15, marginTop: 4, opacity: status === "sending" ? 0.7 : 1 }}
                >
                  {status === "sending" ? "Envoi…" : "Envoyer le brief"}
                  {status !== "sending" && <Arrow />}
                </button>

                {sendError && (
                  <p style={{ fontSize: 12.5, color: "var(--accent)", fontFamily: "var(--font-mono)", margin: 0 }}>
                    {sendError}
                  </p>
                )}

                <p style={{ fontSize: 12, color: "color-mix(in oklab, var(--bg) 55%, transparent)", fontFamily: "var(--font-mono)", margin: 0 }}>
                  Vos informations restent confidentielles. Utilisées uniquement pour répondre à votre demande.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
