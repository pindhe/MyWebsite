import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/config";

export const alt = `${siteConfig.shortName} Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logoBuffer = await readFile(path.join(process.cwd(), "public", "logo1.jpg"));
  const isPng = logoBuffer[0] === 0x89 && logoBuffer[1] === 0x50;
  const mime = isPng ? "image/png" : "image/jpeg";
  const logoData = `data:${mime};base64,${logoBuffer.toString("base64")}`;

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
          background: "linear-gradient(135deg, #000000 0%, #111111 55%, #1A1A1A 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          src={logoData as unknown as string}
          width={160}
          height={160}
          style={{ borderRadius: 24, marginBottom: 28, border: "2px solid #F2CA46" }}
        />
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: "#F2CA46",
          }}
        >
          {siteConfig.shortName}
        </div>
        <div style={{ fontSize: 28, color: "#FFFFFF", marginTop: 16 }}>
          Software Engineer · Full Stack Developer · UI/UX Designer
        </div>
      </div>
    ),
    { ...size }
  );
}
