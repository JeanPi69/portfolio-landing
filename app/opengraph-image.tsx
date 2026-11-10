import { ImageResponse } from "next/og";
import { BRAND, DISPLAY_NAME, translations } from "./lib/translations";

const t = translations.en.hero;

export const alt = `${DISPLAY_NAME} — ${t.role}`;
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "center",
          padding: "80px",
          background: "#101415",
          borderLeft: "16px solid #4edea3",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#4edea3", letterSpacing: "0.2em" }}>
          {`// ${BRAND}`}
        </div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 88, fontWeight: 700, color: "#e0e3e5" }}>
          {DISPLAY_NAME}
        </div>
        <div style={{ display: "flex", marginTop: 16, fontSize: 44, color: "#4edea3" }}>
          {`${t.role} · Angular · Ionic`}
        </div>
        <div style={{ display: "flex", marginTop: 40, width: 160, height: 4, background: "#4edea3" }} />
      </div>
    ),
    { ...size }
  );
}
