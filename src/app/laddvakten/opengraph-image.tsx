import { ogImage, OG_SIZE } from "@/lib/og";

export const alt = "Laddvakten – vad kostar det att ladda elbilen i natt?";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Laddvakten",
    title: "Vad kostar 10 mil att ladda i natt?",
    subtitle: "Billigaste laddtiden hemma – i kronor, med mejl när den ryms i budgeten",
    art: "elbil",
  });
}
