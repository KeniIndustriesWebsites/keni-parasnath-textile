import { ImageResponse } from "next/og";
import { company } from "@/lib/data";

export const runtime = "edge";

export const alt = `${company.name} — ${company.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          background: "linear-gradient(135deg, #071a3a 0%, #0a1f44 55%, #12284c 100%)",
          padding: "80px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* gold glow */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: "9999px",
            background: "radial-gradient(circle, rgba(201,162,39,0.35), transparent 70%)",
            display: "flex",
          }}
        />

        {/* monogram badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 120,
            height: 120,
            borderRadius: 28,
            background: "#0a1f44",
            border: "2px solid #d4af37",
            marginBottom: 44,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: "#ffffff",
              display: "flex",
            }}
          >
            P<span style={{ color: "#d4af37" }}>T</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 78,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
          }}
        >
          Parasnath <span style={{ color: "#d4af37", marginLeft: 20 }}>Textile</span>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "#e6c659",
            marginTop: 18,
            letterSpacing: "0.04em",
          }}
        >
          {company.tagline}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "rgba(248,245,238,0.75)",
            marginTop: 40,
          }}
        >
          Vishwas Nagar, Shahdara · North East Delhi
        </div>

        {/* bottom gold rule */}
        <div
          style={{
            position: "absolute",
            bottom: 80,
            left: 80,
            width: 120,
            height: 4,
            background: "#d4af37",
            display: "flex",
            borderRadius: 4,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
