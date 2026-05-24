"use client";

import { useState } from "react";
import { BrandLockup } from "../ui/Logo";

export default function Footer({ logo = "slash" as const, base = "" }: { logo?: "slash" | "stack" | "wordmark"; base?: string }) {
  const [showLegal, setShowLegal] = useState(false);

  return (
    <footer style={{ paddingTop: 80, paddingBottom: 40 }}>
      <div className="wrap">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 40, flexWrap: "wrap", paddingTop: 32, borderTop: "1px solid var(--line)" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <BrandLockup logo={logo} size={20} />
            </div>
            <p style={{ fontSize: 13.5, color: "var(--ink-3)", maxWidth: "36ch" }}>
              Studio de développement web indépendant. Un seul interlocuteur, du brief à la mise en ligne.
            </p>
          </div>

          <div style={{ display: "flex", gap: 24, fontSize: 13, color: "var(--ink-3)", fontFamily: "var(--font-mono)", flexWrap: "wrap" }}>
            <a href={base + "#services"}>Services</a>
            <a href="/services/site-vitrine">Vitrine</a>
            <a href="/services/application-web">App web</a>
            <a href="/services/refonte-audit">Refonte</a>
            <a href="/a-propos">À propos</a>
            <a href={base + "#pricing"}>Tarifs</a>
            <a href={base + "#faq"}>FAQ</a>
            <a href={base + "#contact"}>Contact</a>
            <a href="/blog">Blog</a>
          </div>
        </div>

        <div style={{ marginTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ink-3)", letterSpacing: "0.04em", textTransform: "uppercase" }}>
          <span>© {new Date().getFullYear()} Akirabane Labs · Tous droits réservés</span>
          <button
            type="button"
            onClick={() => setShowLegal((s) => !s)}
            style={{ background: "transparent", border: "none", color: "var(--ink-3)", fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.04em", textTransform: "uppercase", cursor: "pointer", padding: 0, borderBottom: "1px solid var(--line)" }}
          >
            {showLegal ? "Masquer" : "Mentions légales"}
          </button>
        </div>

        {showLegal && (
          <div className="legal-section">
            <div className="legal-content">
              <div>
                <h3>Éditeur du site</h3>
                <p>
                  Akirabane Labs — Studio de développement web indépendant.<br />
                  Entreprise en cours de validation par l&apos;INPI et l&apos;URSSAF Bretagne.<br />
                  Contact : <a href="mailto:contact@akirabanelabs.fr">contact@akirabanelabs.fr</a><br />
                  Activité : Remote, France & international.
                </p>
              </div>
              <div>
                <h3>Hébergement</h3>
                <p>
                  Ce site est hébergé par OVH SAS — 2 rue Kellermann, 59100 Roubaix, France.
                </p>
              </div>
              <div>
                <h3>Données personnelles</h3>
                <p>
                  Les informations transmises via le formulaire de contact sont utilisées
                  uniquement pour répondre à votre demande. Elles ne sont ni revendues,
                  ni partagées avec des tiers. Conformément au RGPD, vous disposez d&apos;un
                  droit d&apos;accès, de rectification et de suppression de vos données.
                  Pour exercer ces droits : <a href="mailto:contact@akirabanelabs.fr">contact@akirabanelabs.fr</a>.
                </p>
              </div>
              <div>
                <h3>Propriété intellectuelle</h3>
                <p>
                  L&apos;ensemble du contenu de ce site (textes, design, code, logo) est la
                  propriété exclusive d&apos;Akirabane Labs. Toute reproduction, même partielle,
                  est interdite sans autorisation préalable.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
