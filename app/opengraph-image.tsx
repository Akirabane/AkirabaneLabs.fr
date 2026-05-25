import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Akirabane Labs — Studio de développement web indépendant";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#141e33",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 60,
          color: "#e7f0fb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "#e7f0fb", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path d="M7 16 L12 8 L17 16" stroke="#141e33" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <circle cx="17" cy="16" r="2" fill="#54d3a8" />
            </svg>
          </div>
          <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", display: "flex", gap: 6 }}>
            <span>Akirabane</span>
            <span style={{ color: "#8a96a8", fontWeight: 400 }}>Labs</span>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 64, fontWeight: 500, letterSpacing: "-0.03em", textAlign: "center", lineHeight: 1.05, maxWidth: 980, gap: 14 }}>
          <span>Votre site web,</span>
          <span style={{ color: "#54d3a8", fontStyle: "italic" }}>en mieux.</span>
        </div>

        <div style={{ marginTop: 28, fontSize: 18, color: "#8a96a8", letterSpacing: "0.04em", textTransform: "uppercase" }}>
          STUDIO DE DÉVELOPPEMENT WEB INDÉPENDANT
        </div>

        <div style={{ marginTop: 16, fontSize: 18, color: "#6b7a8d" }}>
          Sites vitrines · Applications web · Refontes · Audit technique
        </div>

        <div style={{ marginTop: 44, padding: "14px 36px", background: "#54d3a8", color: "#141e33", borderRadius: 999, fontSize: 18, fontWeight: 500 }}>
          akirabanelabs.fr
        </div>
      </div>
    ),
    { ...size }
  );
}
