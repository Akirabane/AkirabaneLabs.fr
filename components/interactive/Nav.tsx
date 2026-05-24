"use client";

import { useEffect, useState } from "react";
import { BrandLockup } from "../ui/Logo";
import Arrow from "../ui/Arrow";
import { NAV_LINKS } from "../../lib/content";

type Props = { logo?: "slash" | "stack" | "wordmark"; base?: string };

export default function Nav({ logo = "slash", base = "" }: Props) {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [openSub,  setOpenSub]    = useState<string | null>(null);

  const isSubPage = base === "/";

  /** Anchors get the base prefix so /#contact works on sub-pages; page URLs stay as-is. */
  const r = (href: string) => (href.startsWith("#") ? base + href : href);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // On mount: always ensure body is scrollable (guards against stale state
  // left behind by a previous page's Nav during client-side navigation).
  useEffect(() => {
    document.body.style.overflow = "";
  }, []);

  const close = () => {
    // Clear overflow synchronously — React effect runs async so body would stay
    // locked during Next.js client-side navigation if we rely on the effect alone.
    document.body.style.overflow = "";
    setMenuOpen(false);
    setOpenSub(null);
  };

  return (
    <>
      <header className={"site-header" + (scrolled ? " scrolled" : "")}>
        <div className="wrap header-inner">
          {/* Logo — always links to homepage */}
          <a href="/" className="header-logo" onClick={close}>
            <BrandLockup logo={logo} />
          </a>

          {/* Desktop nav */}
          <nav className="nav-pill desktop-nav" aria-label="Navigation principale">
            {isSubPage && (
              <a href="/" className="nav-link nav-back" onClick={close}>
                ← Accueil
              </a>
            )}

            {NAV_LINKS.map((item) =>
              item.children ? (
                /* Dropdown item */
                <div key={item.label} className="nav-dropdown">
                  <a href={r(item.href)} className="nav-link nav-dropdown-trigger">
                    {item.label}
                    <span className="nav-chevron" aria-hidden="true">▾</span>
                  </a>
                  <div className="nav-dropdown-menu" role="menu">
                    <div className="nav-dropdown-menu-inner">
                      {item.children.map((child) => (
                        <a
                          key={child.href}
                          href={child.href}
                          className="nav-dropdown-item"
                          role="menuitem"
                          onClick={close}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a key={item.href} href={r(item.href)} className="nav-link" onClick={close}>
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="header-actions">
            <a href={r("#contact")} className="btn btn-ink desktop-cta" onClick={close}>
              Discuter d&apos;un projet <Arrow />
            </a>

            <button
              type="button"
              className={"burger" + (menuOpen ? " open" : "")}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className="burger-line" />
              <span className="burger-line" />
              <span className="burger-line" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={"mobile-menu" + (menuOpen ? " open" : "")}
        role="dialog"
        aria-label="Menu de navigation"
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-nav" aria-label="Navigation mobile">
          {isSubPage && (
            <a href="/" className="mobile-link mobile-back" onClick={close}>
              ← Accueil
            </a>
          )}

          {NAV_LINKS.map((item) =>
            item.children ? (
              /* Mobile sub-nav */
              <div key={item.label} className="mobile-subnav">
                <button
                  type="button"
                  className={"mobile-link mobile-subnav-trigger" + (openSub === item.label ? " open" : "")}
                  onClick={() => setOpenSub((s) => (s === item.label ? null : item.label))}
                >
                  {item.label}
                  <span className="nav-chevron" aria-hidden="true">
                    {openSub === item.label ? "▴" : "▾"}
                  </span>
                </button>
                <div className={"mobile-subnav-items" + (openSub === item.label ? " open" : "")}>
                  {item.children.map((child) => (
                    <a
                      key={child.href}
                      href={child.href}
                      className="mobile-subnav-item"
                      onClick={close}
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a key={item.href} href={r(item.href)} className="mobile-link" onClick={close}>
                {item.label}
              </a>
            )
          )}
        </nav>

        <a href={r("#contact")} className="btn btn-primary mobile-cta" onClick={close}>
          Discuter d&apos;un projet <Arrow />
        </a>
      </div>
    </>
  );
}
