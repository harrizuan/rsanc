import { OG_SIZE, brandCard } from "@/lib/og";

export const alt = "RSANC DEADZ, streetwear from Malaysia";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return brandCard();
}
