import { ImageResponse } from "next/og";

export const alt = "DreamVibes Studio — Votre restaurant mérite d’être ressenti avant d’être réservé";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0D14",
          color: "#F5F0E8",
          padding: "70px 82px",
          border: "18px solid #D1A25B",
        }}
      >
        <div style={{ display: "flex", color: "#D1A25B", fontSize: 24, letterSpacing: 5 }}>
          DREAMVIBES STUDIO · RESTAURANTS
        </div>
        <div style={{ display: "flex", fontFamily: "serif", fontSize: 70, lineHeight: 1.05, maxWidth: 960 }}>
          Votre restaurant mérite d’être ressenti avant d’être réservé.
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#D1A25B", fontSize: 22 }}>
          <span>SPRINT TEASER CINÉMATIQUE</span><span>MÉTHODE ÉTAT</span>
        </div>
      </div>
    ),
    size,
  );
}
