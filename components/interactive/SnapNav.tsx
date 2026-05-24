"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

declare global {
  interface Window {
    __slideToId?: (id: string) => void;
  }
}

export default function SnapNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id || "");

  useEffect(() => {
    if (!items.length) return;

    const recompute = () => {
      const els = items
        .map((it) => ({ id: it.id, el: document.getElementById(it.id) }))
        .filter((x): x is { id: string; el: HTMLElement } => !!x.el);
      if (!els.length) return;

      const focal = window.scrollY + window.innerHeight * 0.3;
      let idx = 0;
      for (let i = 0; i < els.length; i++) {
        const top = els[i].el.getBoundingClientRect().top + window.scrollY;
        if (top - 4 <= focal) idx = i;
        else break;
      }
      const nextId = els[idx].id;
      setActive((prev) => (prev === nextId ? prev : nextId));
    };

    recompute();
    window.addEventListener("scroll", recompute, { passive: true });
    window.addEventListener("resize", recompute);
    return () => {
      window.removeEventListener("scroll", recompute);
      window.removeEventListener("resize", recompute);
    };
  }, [items]);

  const jump = (id: string) => {
    if (typeof window.__slideToId === "function") {
      window.__slideToId(id);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="snap-nav" aria-label="Sections du site">
      {items.map((it) => (
        <button
          key={it.id}
          type="button"
          className={"snap-dot" + (active === it.id ? " active" : "")}
          onClick={() => jump(it.id)}
          aria-label={it.label}
          aria-current={active === it.id ? "true" : undefined}
        >
          <span className="snap-label">{it.label}</span>
          <span className="snap-bullet" />
        </button>
      ))}
    </nav>
  );
}
