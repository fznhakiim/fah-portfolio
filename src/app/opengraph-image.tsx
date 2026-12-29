import { ImageResponse } from "next/og";

export const alt = "Fauzan Ashril Hakiim, Creative Developer Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #ffffff 40%, #e0f2fe 100%)",
          color: "#0f172a",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, letterSpacing: 8 }}>
          F<span style={{ color: "#0ea5e9" }}>A</span>H.
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 120, lineHeight: 1, letterSpacing: -5 }}>
          <span>Fauzan</span>
          <span style={{ color: "#0ea5e9" }}>Ashril Hakiim</span>
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#475569" }}>
          Creative Developer Portfolio
        </div>
      </div>
    ),
    size
  );
}
