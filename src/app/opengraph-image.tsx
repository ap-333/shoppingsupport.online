import { ImageResponse } from "next/og";

export const alt = "Shopping Support logo on a dark background";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#08090B", color: "#F5F6F7", display: "flex", alignItems: "center", padding: 90, border: "2px solid #292E36" }}>
        <svg width="260" height="260" viewBox="8 12 76 76">
          <rect x="13.25" y="17.25" width="65.5" height="65.5" rx="16" fill="none" stroke="#F47B20" strokeWidth="2.5" />
          <path d="M34 47h24l-1.6 22.5a3.5 3.5 0 0 1-3.5 3.3H39.1a3.5 3.5 0 0 1-3.5-3.3z" fill="#F47B20" />
          <path d="M40.5 47v-3a5.5 5.5 0 0 1 11 0v3" fill="none" stroke="#F47B20" strokeWidth="3" strokeLinecap="round" />
          <path d="M49.8 56.2C49 54.6 47.6 54 46 54C43.8 54 42.3 55.1 42.3 56.7C42.3 60.6 50 59.4 50 63.3C50 65 48.3 66.2 46 66.2C44.2 66.2 42.7 65.5 41.9 64" fill="none" stroke="#08090B" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M26 52v-3a20 20 0 0 1 40 0v3" fill="none" stroke="#8C98A8" strokeWidth="3" strokeLinecap="round" />
          <rect x="22" y="49.5" width="7.5" height="14" rx="3.5" fill="#8C98A8" />
          <rect x="62.5" y="49.5" width="7.5" height="14" rx="3.5" fill="#8C98A8" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 60 }}>
          <div style={{ fontSize: 110, fontWeight: 700, display: "flex" }}>Shopping</div>
          <div style={{ fontSize: 110, color: "#F47B20", display: "flex" }}>Support</div>
          <div style={{ fontSize: 30, color: "#A1A7B0", marginTop: 24, display: "flex" }}>Independent online shopping assistance</div>
        </div>
      </div>
    ),
    size,
  );
}
