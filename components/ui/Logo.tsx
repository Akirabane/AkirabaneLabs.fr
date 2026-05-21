type LogoVariant = "slash" | "stack" | "wordmark";

export function LogoMark({ size = 22, variant = "slash" }: { size?: number; variant?: LogoVariant }) {
  if (variant === "stack") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
        <rect x="3" y="6" width="18" height="2.4" rx="1.2" fill="var(--ink)" />
        <rect x="3" y="10.8" width="13" height="2.4" rx="1.2" fill="var(--ink)" opacity="0.7" />
        <rect x="3" y="15.6" width="8" height="2.4" rx="1.2" fill="var(--accent)" />
      </svg>
    );
  }
  if (variant === "wordmark") return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="6" fill="var(--ink)" />
      <path
        d="M7 16 L12 8 L17 16"
        stroke="var(--bg)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="17" cy="16" r="1.7" fill="var(--accent)" />
    </svg>
  );
}

export function BrandLockup({ logo = "slash", size = 22 }: { logo?: LogoVariant; size?: number }) {
  if (logo === "wordmark") {
    return (
      <span style={{ display: "inline-flex", alignItems: "baseline", gap: 2 }}>
        <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, letterSpacing: "-0.035em", fontSize: 18, color: "var(--ink)" }}>
          akirabane
        </span>
        <span className="serif-italic" style={{ fontSize: 17, color: "var(--accent)", marginLeft: 1, letterSpacing: "-0.02em" }}>
          ·labs
        </span>
      </span>
    );
  }
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <LogoMark size={size} variant={logo} />
      <span style={{ fontWeight: 600, letterSpacing: "-0.02em", fontSize: 16 }}>
        Akirabane <span style={{ color: "var(--ink-3)", fontWeight: 400 }}>Labs</span>
      </span>
    </span>
  );
}
