import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#08090B", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="150" height="150" viewBox="8 12 76 76">
          <rect x="12" y="16" width="68" height="68" rx="17" fill="#08090B" stroke="#F47B20" strokeWidth="4" />
          <path d="M33 46h26l-1.8 24.5a3.8 3.8 0 0 1-3.8 3.5H38.6a3.8 3.8 0 0 1-3.8-3.5z" fill="#F47B20" />
          <path d="M40 46v-3.5a6 6 0 0 1 12 0V46" fill="none" stroke="#F47B20" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M49.8 56.2C49 54.6 47.6 54 46 54C43.8 54 42.3 55.1 42.3 56.7C42.3 60.6 50 59.4 50 63.3C50 65 48.3 66.2 46 66.2C44.2 66.2 42.7 65.5 41.9 64" fill="none" stroke="#08090B" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M25 53v-3a21 21 0 0 1 42 0v3" fill="none" stroke="#C9CCD1" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="20.5" y="50" width="8.5" height="15" rx="4" fill="#C9CCD1" />
          <rect x="63" y="50" width="8.5" height="15" rx="4" fill="#C9CCD1" />
        </svg>
      </div>
    ),
    size,
  );
}
