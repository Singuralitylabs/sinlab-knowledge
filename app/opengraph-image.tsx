import { ImageResponse } from "next/og";

// Site-wide share image. Text stays ASCII on purpose: next/og bundles a
// Latin-only font, and fetching a Japanese web font at build time would make
// the build depend on network access.
export const alt = "Sinlab Knowledge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "linear-gradient(135deg, #eff6ff 0%, #ffffff 60%)",
        color: "#111827",
      }}
    >
      <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: "-0.02em" }}>
        Sinlab Knowledge
      </div>
      <div style={{ marginTop: 24, fontSize: 36, color: "#4b5563" }}>
        Web development and AI-driven development, explained.
      </div>
      <div style={{ marginTop: 48, fontSize: 28, color: "#2563eb" }}>Singularity Lab</div>
    </div>,
    size,
  );
}
