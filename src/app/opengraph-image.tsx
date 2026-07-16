import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #f7f3ee 0%, #efe7dc 45%, #e8cdc4 100%)",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            fontSize: 40,
            letterSpacing: 12,
            color: "#b08d57",
            textTransform: "uppercase",
          }}
        >
          Maison de Beauté
        </div>
        <div
          style={{
            fontSize: 160,
            letterSpacing: 20,
            color: "#241c17",
            marginTop: 16,
          }}
        >
          {SITE.name}
        </div>
        <div style={{ fontSize: 44, color: "#4a3c31", marginTop: 8 }}>
          {SITE.tagline}
        </div>
      </div>
    ),
    size,
  );
}
