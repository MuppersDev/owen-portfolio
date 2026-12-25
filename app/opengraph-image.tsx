import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Owen Battis, Strategic Marketing Graduate";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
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
          backgroundColor: "#09080f",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: "0.25em",
            color: "#ff8a5c",
            textTransform: "uppercase" as const,
            marginBottom: 32,
            fontWeight: 500,
          }}
        >
          Strategic Marketing Graduate
        </div>
        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            color: "#f6f2f4",
            lineHeight: 1.1,
            marginBottom: 32,
          }}
        >
          Owen Battis
        </div>
        <div
          style={{
            fontSize: 34,
            color: "#aaa3b8",
            lineHeight: 1.5,
            maxWidth: 800,
            fontWeight: 400,
          }}
        >
          Curious about markets, and about the world.
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 60,
            right: 80,
            fontSize: 16,
            color: "#aaa3b8",
            fontWeight: 400,
          }}
        >
          owenbattis.vercel.app
        </div>
      </div>
    ),
    { ...size }
  );
}
