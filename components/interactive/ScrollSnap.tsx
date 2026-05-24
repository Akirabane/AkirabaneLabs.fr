"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __snapIds?: string[];
    __slideToId?: (id: string) => void;
  }
}

/**
 * Premium section-by-section scroll engine.
 * - Wheel / keyboard / SnapNav / anchor clicks all route through animateTo.
 * - Tall sections allow native scroll until edge, then snap to next.
 * - Disabled on mobile/touch and when reduced-motion is set.
 */
export default function ScrollSnap({ snapIds }: { snapIds: string[] }) {
  useEffect(() => {
    window.__snapIds = snapIds;
  }, [snapIds]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const isTouchOnly = window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (isTouchOnly) return;

    const DURATION = 950;
    const COOLDOWN = 150;
    const EDGE_TOL = 12;
    const MIN_WHEEL = 4;
    const MIN_WIDTH = 768;

    if (window.innerWidth < MIN_WIDTH) return;

    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    let animating = false;
    let lockUntil = 0;
    let raf = 0;

    const getSecs = () =>
      (window.__snapIds || [])
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => !!el);

    function animateTo(targetY: number) {
      cancelAnimationFrame(raf);
      animating = true;
      const startY = window.scrollY;
      const dist = targetY - startY;
      if (Math.abs(dist) < 1) {
        animating = false;
        return;
      }
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - t0) / DURATION, 1);
        window.scrollTo(0, Math.round(startY + dist * ease(t)));
        if (t < 1) raf = requestAnimationFrame(step);
        else {
          animating = false;
          lockUntil = performance.now() + COOLDOWN;
        }
      };
      raf = requestAnimationFrame(step);
    }

    function currentIdx() {
      const secs = getSecs();
      if (!secs.length) return 0;
      const focal = window.scrollY + window.innerHeight * 0.3;
      let idx = 0;
      for (let i = 0; i < secs.length; i++) {
        const top = secs[i].getBoundingClientRect().top + window.scrollY;
        if (top - 4 <= focal) idx = i;
        else break;
      }
      return idx;
    }

    function goToIdx(idx: number) {
      const secs = getSecs();
      if (idx < 0 || idx >= secs.length) return;
      const target = secs[idx].getBoundingClientRect().top + window.scrollY;
      animateTo(target);
    }

    function onWheel(e: WheelEvent) {
      if (animating) {
        e.preventDefault();
        return;
      }
      if (performance.now() < lockUntil) {
        e.preventDefault();
        return;
      }
      if (Math.abs(e.deltaY) < MIN_WHEEL) return;
      if (e.ctrlKey) return;

      const t = e.target as HTMLElement | null;
      if (t && t.tagName === "TEXTAREA") return;
      if (t && t.closest && t.closest('[data-scroll-passthrough="true"]')) return;

      const secs = getSecs();
      if (!secs.length) return;
      const idx = currentIdx();
      const cur = secs[idx];
      if (!cur) return;
      const r = cur.getBoundingClientRect();
      const vh = window.innerHeight;

      if (e.deltaY > 0) {
        if (r.bottom > vh + EDGE_TOL) return;
        if (idx < secs.length - 1) {
          e.preventDefault();
          goToIdx(idx + 1);
        }
      } else {
        if (r.top < -EDGE_TOL) return;
        if (idx > 0) {
          e.preventDefault();
          goToIdx(idx - 1);
        }
      }
    }

    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement;
      const tag = t?.tagName || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t as HTMLElement)?.isContentEditable) return;
      if (animating) {
        e.preventDefault();
        return;
      }
      const secs = getSecs();
      const idx = currentIdx();
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        goToIdx(idx + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToIdx(idx - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        goToIdx(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToIdx(secs.length - 1);
      }
    }

    window.__slideToId = (id: string) => {
      const secs = getSecs();
      const idx = secs.findIndex((s) => s.id === id);
      if (idx >= 0) goToIdx(idx);
      else {
        const el = document.getElementById(id);
        if (el) animateTo(el.getBoundingClientRect().top + window.scrollY);
      }
    };

    function onAnchorClick(e: MouseEvent) {
      const target = e.target as HTMLElement;
      const a = target.closest && (target.closest('a[href^="#"]') as HTMLAnchorElement | null);
      if (!a) return;
      const id = a.getAttribute("href")?.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      window.__slideToId?.(id);
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onAnchorClick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onAnchorClick);
      delete window.__slideToId;
    };
  }, []);

  return null;
}
