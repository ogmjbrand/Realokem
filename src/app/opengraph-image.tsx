import { ImageResponse } from "next/og";

export const alt =
  "Realokem — build your financial future. An investment platform for global markets.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Generated at build time rather than shipped as a binary, so the card always
 * matches the live brand tokens.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#070a09",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            color: "#fbfaf8",
          }}
        >
          <svg width="44" height="44" viewBox="0 0 32 32" fill="none">
            <path
              d="M2.75 2.75h17.1L29.25 12.15v17.1H2.75V2.75Z"
              stroke="#fbfaf8"
              strokeWidth="1.6"
              opacity="0.55"
            />
            <path d="M19.85 2.75 29.25 12.15" stroke="#cdb177" strokeWidth="1.6" />
            <path
              d="M8 22.5l5.6-5.9 4 4.05L24.4 12"
              stroke="#fbfaf8"
              strokeWidth="2.1"
            />
            <circle cx="24.4" cy="12" r="1.85" fill="#fbfaf8" />
          </svg>
          <div
            style={{
              fontSize: 26,
              letterSpacing: "0.22em",
              fontWeight: 600,
              color: "#fbfaf8",
            }}
          >
            REALOKEM
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 82,
              lineHeight: 1.05,
              color: "#fbfaf8",
              letterSpacing: "-0.03em",
              maxWidth: 900,
            }}
          >
            Build your financial future.
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 30,
              lineHeight: 1.45,
              color: "#98a29d",
              maxWidth: 820,
            }}
          >
            An investment platform for global markets — clear terms, portfolio
            tools and responsive support.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(251,250,248,0.14)",
            paddingTop: 28,
            fontSize: 22,
            color: "#6b7873",
          }}
        >
          <div>realokem.com</div>
          <div>Investing involves risk, including loss of capital.</div>
        </div>
      </div>
    ),
    size,
  );
}
