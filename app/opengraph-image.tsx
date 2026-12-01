import { ImageResponse } from "next/og";

export const alt = "Milagros Alvarez | Fullstack Developer";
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
          justifyContent: "center",
          padding: 80,
          color: "white",
          background: "linear-gradient(135deg, #070708 0%, #1e1b4b 60%, #1e3a8a 100%)",
        }}
      >
        <div style={{ fontSize: 28, color: "#a78bfa", marginBottom: 16 }}>Portfolio</div>
        <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1.05 }}>Milagros Alvarez</div>
        <div style={{ fontSize: 40, color: "#cbd5e1", marginTop: 24 }}>Fullstack Developer</div>
        <div style={{ fontSize: 28, color: "#94a3b8", marginTop: 40 }}>
          NestJS · TypeScript · Playwright · Tailwind CSS · Jest · AWS · Docker
        </div>
      </div>
    ),
    size,
  );
}
