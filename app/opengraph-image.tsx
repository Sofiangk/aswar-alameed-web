import { ImageResponse } from "next/og";
import { company } from "@/lib/content";

export const runtime = "nodejs";
export const alt = company.nameAr;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FONT_BOLD =
  "https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-700-normal.woff";
const FONT_REG =
  "https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-400-normal.woff";

export default async function Image() {
  const [bold, regular] = await Promise.all([
    fetch(FONT_BOLD).then((r) => r.arrayBuffer()),
    fetch(FONT_REG).then((r) => r.arrayBuffer()),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#0a1c2e",
          direction: "rtl",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 14,
            background: "#b58b45",
          }}
        />
        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-0.02em",
          }}
        >
          أسوار العميد
        </div>
        <div
          style={{
            marginTop: 24,
            width: 120,
            height: 6,
            background: "#b58b45",
          }}
        />
        <div
          style={{
            marginTop: 28,
            fontSize: 40,
            fontWeight: 400,
            color: "#cbbfa9",
            textAlign: "center",
          }}
        >
          للمقاولات العامة والاستثمار العقاري
        </div>
        <div
          style={{
            marginTop: 56,
            fontSize: 28,
            fontWeight: 400,
            color: "#b58b45",
          }}
        >
          ليبيا
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plex", data: bold, weight: 700, style: "normal" },
        { name: "Plex", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
