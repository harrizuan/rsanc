/* eslint-disable @next/next/no-img-element -- these cards are drawn to PNG, where next/image does not exist */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

const image = (name: string) => readFile(join(process.cwd(), "public/images", name));
const png = async (name: string) => `data:image/png;base64,${(await image(name)).toString("base64")}`;

/** The traced DEADZ lettering in any colour. */
async function lettering(colour: string) {
  const svg = (await image("deadz-lettering.svg")).toString().replace("<svg ", `<svg fill="${colour}" `);
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

function Record({ size, left, top, colour = "#1d1921", children }: { size: number; left: number; top: number; colour?: string; children?: React.ReactNode }) {
  const ring = (inset: number) => (
    <div style={{ position: "absolute", left: inset, top: inset, width: size - inset * 2, height: size - inset * 2, borderRadius: size, border: "2px solid rgba(0,0,0,0.45)" }} />
  );
  return (
    <div style={{ position: "absolute", left, top, width: size, height: size, borderRadius: size, background: colour, border: "5px solid #000", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {[0.03, 0.06, 0.09, 0.12, 0.15, 0.18, 0.21, 0.24].map((n) => (
        <div key={n} style={{ display: "flex", position: "absolute", left: -5, top: -5, width: size, height: size }}>{ring(size * n)}</div>
      ))}
      {children}
    </div>
  );
}

async function respond(node: React.ReactElement) {
  return new ImageResponse(node, {
    ...OG_SIZE,
    fonts: [{ name: "Anton", data: await readFile(join(process.cwd(), "assets/Anton-Regular.ttf")), style: "normal", weight: 400 }],
  });
}

/** Brand card: the home page hero. */
export async function brandCard() {
  const [deadz, logo] = await Promise.all([lettering("#000"), png("logo-neon.png")]);
  return respond(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#ff3fd2", color: "#000", fontFamily: "Anton" }}>
      <Record size={680} left={575} top={-25}>
        <div style={{ width: 350, height: 350, borderRadius: 350, background: "#000", border: "7px solid #ff3fd2", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src={logo} width={318} height={181} alt="" />
        </div>
      </Record>
      <img src={deadz} width={446} height={395} alt="" style={{ position: "absolute", left: 56, top: 44 }} />
      <div style={{ position: "absolute", left: 58, top: 462, display: "flex", flexDirection: "column", fontSize: 50, lineHeight: 1.12, textTransform: "uppercase" }}>
        <span>RSANC DEADZ</span>
        <span>Streetwear from Malaysia</span>
      </div>
    </div>,
  );
}

/** `photo` is a file name in public/images. */
type Card = { name: string; colour: string; kind: string; price: string; photo: string; sleeve: string; vinyl: string };

/** Product card: its record sleeve on black. */
export async function productCard({ name, colour, kind, price, photo, sleeve, vinyl }: Card) {
  const [deadz, garment] = await Promise.all([lettering("rgba(0,0,0,0.22)"), png(photo)]);
  return respond(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#000", color: "#f4eef5", fontFamily: "Anton" }}>
      <Record size={500} left={215} top={65} colour={vinyl} />
      <div style={{ position: "absolute", left: 40, top: 40, width: 550, height: 550, background: sleeve, display: "flex", overflow: "hidden" }}>
        <img src={deadz} width={610} height={540} alt="" style={{ position: "absolute", left: -30, top: 5 }} />
        <img src={garment} width={500} height={500} alt="" style={{ position: "absolute", left: 25, top: 25 }} />
      </div>
      <div style={{ position: "absolute", left: 755, top: 70, width: 420, display: "flex", flexDirection: "column", textTransform: "uppercase" }}>
        <span style={{ fontSize: 34, color: "#ff3fd2" }}>RSANC DEADZ</span>
        {/* Word by word, so "T-Shirt" never splits at its hyphen. */}
        <div style={{ display: "flex", flexWrap: "wrap", columnGap: 18, fontSize: 80, lineHeight: 1.05, marginTop: 14 }}>
          {name.split(" ").map((word) => (
            <span key={word} style={{ whiteSpace: "nowrap" }}>{word}</span>
          ))}
        </div>
        <span style={{ fontSize: 36, marginTop: 18, color: "#a59cab" }}>{`${colour} ${kind}`}</span>
        <div style={{ display: "flex", marginTop: 34 }}>
          <span style={{ background: "#ece4d2", color: "#000", fontSize: 66, lineHeight: 1, padding: "14px 24px", transform: "rotate(-5deg)" }}>{price}</span>
        </div>
      </div>
    </div>,
  );
}
