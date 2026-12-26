import { ImageResponse } from "next/og";

export const alt = "Abdullah Akram — Mid-Level Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFF8F0",
          padding: "64px",
          fontFamily: "sans-serif",
          border: "12px solid #F0D9C6",
        }}
      >
        {/* Top Row: Badge + Domain */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              backgroundColor: "#FDEEE1",
              color: "#3A8D7B",
              padding: "12px 24px",
              borderRadius: "9999px",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "9999px",
                backgroundColor: "#3A8D7B",
              }}
            />
            <span>Open to Full-Stack, Cloud &amp; DevOps Roles</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#6E625D",
              fontWeight: 600,
            }}
          >
            abdullahchaudhary.me
          </div>
        </div>

        {/* Center: Name & Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "18px",
              fontSize: "78px",
              fontWeight: 800,
              color: "#2B2523",
              lineHeight: 1.05,
              letterSpacing: "-2px",
            }}
          >
            <span>Abdullah</span>
            <span style={{ color: "#E06D44" }}>Akram.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "34px",
              color: "#6E625D",
              maxWidth: "920px",
              lineHeight: 1.3,
            }}
          >
            Mid-Level Software Engineer · 2.5+ Years in Node.js &amp; Python ·
            Growing into Microsoft Azure &amp; DevOps
          </div>
        </div>

        {/* Bottom Row: Tech Pills */}
        <div style={{ display: "flex", gap: "14px" }}>
          {["Node.js", "Python", "Next.js 16", "React 19", "Azure Cloud"].map(
            (item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  backgroundColor: "#FFFCF8",
                  border: "2px solid #F0D9C6",
                  color: "#2B2523",
                  padding: "10px 22px",
                  borderRadius: "14px",
                  fontSize: "22px",
                  fontWeight: 600,
                }}
              >
                {item}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    { ...size },
  );
}