import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "RSANC DEADZ, streetwear from Malaysia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [anton, logo] = await Promise.all([
    readFile(join(process.cwd(), "assets/Anton-Regular.ttf")),
    readFile(join(process.cwd(), "assets/og-logo.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#000",
          color: "#f4eef5",
          fontFamily: "Anton",
          padding: "56px 64px",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 150, lineHeight: 0.86, textTransform: "uppercase" }}>
            <span>DEADZ</span>
            <span style={{ color: "#ff3fd2" }}>DEADZ?</span>
            <span>DEADZ</span>
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 40, letterSpacing: 1 }}>
            RSANC DEADZ · STREETWEAR FROM MALAYSIA
          </div>
        </div>
        <img src={logoSrc} width={500} height={326} alt="" style={{ objectFit: "contain" }} />
      </div>
    ),
    { ...size, fonts: [{ name: "Anton", data: anton, style: "normal", weight: 400 }] },
  );
}
