import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Aadvica Enterprises — Prefabricated & Modular Steel Structures";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 65%, #0b1222 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "#f59e0b",
              color: "#0f172a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Aadvica <span style={{ color: "#fbbf24" }}>Enterprises</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "900px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Prefabricated &amp; Modular Steel Structures
          </div>
          <div style={{ fontSize: "26px", color: "#cbd5e1", lineHeight: 1.35 }}>
            Prefabrication • Interiors • Metal &amp; Glass Fabrication • Civil Construction
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "18px",
            color: "#fbbf24",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Built for speed, precision, and scale
        </div>
      </div>
    ),
    { ...size }
  );
}
