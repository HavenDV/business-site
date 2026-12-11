import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export const alt = `${siteConfig.businessName} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const subtitle = `${siteConfig.legalStatus} · License No. ${siteConfig.licenseNumber} · ${siteConfig.address.city}, UAE`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 80,
            height: 80,
            borderRadius: 16,
            background: "#4a63b8",
            marginBottom: 40,
            fontSize: 44,
            fontWeight: 700,
            color: "white",
          }}
        >
          K
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 700,
            color: "white",
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          {siteConfig.businessName}
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#94a3b8",
            marginBottom: 40,
            textAlign: "center",
          }}
        >
          {siteConfig.tagline}
        </div>
        <div
          style={{
            fontSize: 18,
            color: "#64748b",
            textAlign: "center",
          }}
        >
          {subtitle}
        </div>
      </div>
    ),
    { ...size },
  );
}
