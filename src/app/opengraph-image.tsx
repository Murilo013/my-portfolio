import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.role}`;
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
          padding: "72px",
          color: "white",
          background:
            "radial-gradient(900px 600px at 90% 0%, rgba(57,153,254,0.45), transparent 60%), linear-gradient(180deg, #06163a 0%, #020817 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            bottom: -60,
            left: 40,
            fontSize: 260,
            fontWeight: 800,
            letterSpacing: -14,
            color: "rgba(57,153,254,0.14)",
          }}
        >
          DEVELOPER
        </div>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#84bfff" }}>
          {`${profile.role.toUpperCase()} · ${profile.location.toUpperCase()}`}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#a9b8d6", maxWidth: 900 }}>
            C#/.NET · Clean Architecture · Next.js · Integração ERP
          </div>
        </div>
      </div>
    ),
    size,
  );
}
