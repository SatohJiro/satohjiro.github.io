import { ImageResponse } from "next/og";

// Rendered once at build time into out/og-image.png (static export), matching siteConfig.ogImage.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#ffffff",
          color: "#12272c",
        }}
      >
        <div style={{ display: "flex", fontSize: 34 }}>Nguyen Tran Anh</div>
        <div style={{ display: "flex", fontSize: 88, letterSpacing: "-0.03em", lineHeight: 1.08 }}>
          Software engineer for enterprise web products
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", gap: 6, height: 32 }}>
            <div style={{ width: 227, background: "#cfe1e2" }} />
            <div style={{ width: 151, background: "#a9cacd" }} />
            <div style={{ width: 510, background: "#1c6670" }} />
            <div style={{ flexGrow: 1, border: "3px dashed #1c6670" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#4b6168" }}>
            <span>React, Vue.js, TypeScript, Spring Boot</span>
            <span>satohjiro.github.io</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
