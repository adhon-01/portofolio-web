import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Muhammad Romadhon — AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#f6f5f0",
          backgroundImage: "radial-gradient(#e2e0d8 2px, transparent 2px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              border: "3px solid #12151a",
              backgroundColor: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 600,
              color: "#12151a",
            }}
          >
            MR
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 58, fontWeight: 600, color: "#12151a" }}>
              Muhammad Romadhon
            </div>
            <div
              style={{
                fontSize: 24,
                letterSpacing: 4,
                color: "#0f8b8d",
                textTransform: "uppercase",
                marginTop: 8,
              }}
            >
              Systems, Not Scripts
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            fontSize: 26,
            color: "#4b5158",
            maxWidth: 900,
          }}
        >
          AI Engineer — RAG systems, multi-agent orchestration, real-time
          voice AI, and MCP tooling.
        </div>
      </div>
    ),
    { ...size }
  );
}
