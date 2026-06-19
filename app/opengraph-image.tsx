import { ImageResponse } from "next/og";
export const runtime = "edge";
export const alt = "Karthikeya Chukka — Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, color: "white", background: "radial-gradient(circle at 75% 20%, #6d28d9 0, transparent 35%), radial-gradient(circle at 20% 90%, #0369a1 0, transparent 40%), #07070a", fontFamily: "sans-serif" }}><div style={{ fontSize: 28, color: "#c4b5fd", marginBottom: 28 }}>FULL STACK DEVELOPER · HYDERABAD</div><div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -4 }}>Karthikeya Chukka</div><div style={{ fontSize: 36, color: "#a1a1aa", marginTop: 24 }}>Scalable products. Thoughtful engineering.</div></div>, size);
}
