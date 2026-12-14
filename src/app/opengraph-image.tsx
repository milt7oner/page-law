import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — Abogados en Popayán`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen para redes sociales generada en el build, coherente con la identidad visual. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101010",
          color: "#f8f7f4",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, color: "#b99a5b", fontSize: 22, letterSpacing: 6 }}>
          <div style={{ width: 60, height: 1, background: "#b99a5b" }} />
          ABOGADOS · POPAYÁN · COLOMBIA
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, lineHeight: 1 }}>Cuénteme su Caso</div>
          <div style={{ fontSize: 38, marginTop: 28, color: "#d0b77d", fontStyle: "italic" }}>
            Su caso merece ser escuchado.
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#a3a3a3" }}>{siteConfig.tagline}</div>
      </div>
    ),
    size,
  );
}
