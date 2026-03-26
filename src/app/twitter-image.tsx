import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 600
};

export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: "56px",
          background: "linear-gradient(180deg, #101319 0%, #05070b 100%)",
          color: "#f4efe6"
        }}
      >
        <div style={{ fontSize: 20, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d7c9b6" }}>
          XRP by Croix Rousse Precision
        </div>
        <div style={{ marginTop: 24, fontSize: 72, lineHeight: 1.02, letterSpacing: "-0.06em", maxWidth: 900 }}>
          Personnalisation premium et écriture de précision.
        </div>
      </div>
    ),
    size
  );
}
