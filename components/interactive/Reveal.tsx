"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
};

export default function Reveal({ children, delay = 0, as: Tag = "div", className = "", ...rest }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const trigger = () => {
      if (done) return;
      done = true;
      el.style.animationDelay = delay + "ms";
      el.classList.add("in");
    };

    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (r.top < vh * 1.1 && r.bottom > -100) {
      requestAnimationFrame(trigger);
      return;
    }

    let io: IntersectionObserver | undefined;
    try {
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            trigger();
            io && io.disconnect();
          }
        },
        { threshold: 0.05, rootMargin: "0px 0px -5% 0px" }
      );
      io.observe(el);
    } catch {}

    const onScroll = () => {
      const rr = el.getBoundingClientRect();
      if (rr.top < (window.innerHeight || 0) * 0.95) trigger();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const safety = setTimeout(trigger, 1500);

    return () => {
      io && io.disconnect();
      window.removeEventListener("scroll", onScroll);
      clearTimeout(safety);
    };
  }, [delay]);

  const Element = Tag as React.ElementType;
  return (
    <Element ref={ref as React.RefObject<HTMLElement>} className={"reveal " + className} {...rest}>
      {children}
    </Element>
  );
}
