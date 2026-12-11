import { ImageResponse } from "next/og";

// The preview shown when the link is pasted into WhatsApp, iMessage, etc.
// It deliberately does NOT show the couple's names — they are a surprise
// that guests uncover by scratching the card.
export const ogAlt = "You're invited — a wedding invitation. Tap to open.";
export const ogSize = { width: 1200, height: 630 };

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 70,
          background:
            "radial-gradient(circle at 30% 20%, #2f6d9c 0%, #123a5c 45%, #071a2e 100%)",
          color: "#eaf5fc",
        }}
      >
        <svg width="430" height="300" viewBox="0 0 400 272">
          <defs>
            <linearGradient id="body" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#d3eaf8" />
              <stop offset="1" stopColor="#8fc0de" />
            </linearGradient>
          </defs>
          <rect width="400" height="272" rx="14" fill="url(#body)" />
          <rect x="26" y="-34" width="348" height="190" rx="8" fill="#ffffff" stroke="#bf9a4e" strokeWidth="2" />
          <path d="M0 0 L200 150 L0 272 Z" fill="#a8d0ea" />
          <path d="M400 0 L200 150 L400 272 Z" fill="#a8d0ea" />
          <path d="M0 272 L200 138 L400 272 Z" fill="#c9e4f4" />
          <path d="M0 0 L400 0 L200 150 Z" fill="#dcf0fb" />
          <circle cx="200" cy="150" r="31" fill="#1d4f7a" />
          <g fill="none" stroke="#ecd9a8" strokeWidth="2.4" transform="translate(200 150)">
            <rect x="-13" y="-13" width="26" height="26" />
            <rect x="-13" y="-13" width="26" height="26" transform="rotate(45)" />
          </g>
        </svg>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 480 }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 8,
              textTransform: "uppercase",
              color: "#e4cd96",
              marginBottom: 18,
            }}
          >
            A Wedding Invitation
          </div>
          <div style={{ fontSize: 92, lineHeight: 1.05, fontWeight: 700, color: "#ffffff" }}>
            You&apos;re Invited
          </div>
          <div style={{ fontSize: 32, marginTop: 26, color: "#b4dbf0", lineHeight: 1.35 }}>
            Tap to open the envelope and join us in celebration.
          </div>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
