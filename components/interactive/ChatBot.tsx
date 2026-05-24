"use client";

import { useEffect, useRef, useState } from "react";

const WELCOME = "Bonjour. Je suis l'assistant Akirabane Labs. Je peux vous renseigner sur les offres, les tarifs, les délais ou le déroulé d'un projet. Que souhaitez-vous savoir ?";

type Message = { role: "user" | "assistant"; content: string };

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: "assistant", content: WELCOME }]);
    }
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, sending]);

  async function send() {
    const text = input.trim();
    if (!text || sending) return;
    setInput("");
    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.map((m) => ({ role: m.role, content: m.content })) }),
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      setMessages([...next, { role: "assistant", content: data.reply || "Je n'ai pas de réponse — merci de réessayer." }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "Le service est momentanément indisponible. Vous pouvez utiliser le formulaire de contact en bas de page, je vous réponds sous 24h ouvrées." }]);
    } finally {
      setSending(false);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <>
      <button
        type="button"
        className="chatbot-fab"
        aria-label={open ? "Fermer l'assistant" : "Ouvrir l'assistant"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? (
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        ) : (
          <>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M4 5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill="currentColor" />
            </svg>
            <span className="chatbot-fab-dot" />
          </>
        )}
      </button>

      <div className={"chatbot-panel" + (open ? " open" : "")} role="dialog" aria-label="Assistant Akirabane Labs">
        <header className="chatbot-header">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="chatbot-pulse" />
            <div style={{ display: "grid" }}>
              <span style={{ fontWeight: 600, fontSize: 14, color: "var(--bg)", letterSpacing: "-0.01em" }}>
                Assistant Akirabane Labs
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, letterSpacing: "0.06em", textTransform: "uppercase", color: "color-mix(in oklab, var(--bg) 65%, transparent)" }}>
                Réponses rapides · En ligne
              </span>
            </div>
          </div>
          <button type="button" className="chatbot-close" aria-label="Fermer" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="chatbot-list" ref={listRef} data-scroll-passthrough="true">
          {messages.map((m, i) => (
            <div key={i} className={"chatbot-msg " + m.role}>
              <div className="chatbot-bubble">{m.content}</div>
            </div>
          ))}
          {sending && (
            <div className="chatbot-msg assistant">
              <div className="chatbot-bubble chatbot-typing" aria-label="Réponse en cours">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}
        </div>

        <div className="chatbot-input-wrap">
          <input
            ref={inputRef}
            type="text"
            className="chatbot-input"
            placeholder="Posez votre question…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            disabled={sending}
            maxLength={500}
          />
          <button type="button" className="chatbot-send" aria-label="Envoyer" onClick={send} disabled={sending || !input.trim()}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M2 8h11M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </button>
        </div>

        <div className="chatbot-foot">
          Pour un devis ferme, utilisez le{" "}
          <a href="#contact" onClick={() => setOpen(false)}>
            formulaire de contact
          </a>
          .
        </div>
      </div>
    </>
  );
}
