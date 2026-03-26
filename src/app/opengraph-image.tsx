import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px",
          background: "radial-gradient(circle at top, rgba(215,201,182,0.18), transparent 28%), linear-gradient(180deg, #11141a 0%, #05070b 100%)",
          color: "#f4efe6"
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: "0.28em", textTransform: "uppercase", color: "#d7c9b6" }}>
          XRP by Croix Rousse Precision
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 820 }}>
          <div style={{ fontSize: 82, lineHeight: 1, letterSpacing: "-0.06em" }}>
            Stylos personnalisés d’ingénierie précise.
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.5, color: "rgba(244,239,230,0.72)" }}>
            E-commerce premium, personnalisation sobre, architecture Stripe et ERP prête à évoluer.
          </div>
        </div>
      </div>
    ),
    size
  );
}
