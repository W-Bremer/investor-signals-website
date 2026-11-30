import { ImageResponse } from "next/og";

// Link-preview image (LinkedIn, iMessage, Slack, X ...). Generated at build
// time so it always matches the site's hero: night skyline, ink overlay,
// Newsreader headline.

export const alt = "Investor Signals | Private capital, personally introduced.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PHOTO =
  "https://images.unsplash.com/photo-1506282807525-e7258e20728d?auto=format&fit=crop&w=1200&h=630&q=80";
const FONT = (pkg: string, file: string) =>
  fetch(`https://cdn.jsdelivr.net/npm/@fontsource/${pkg}@5.3.0/files/${file}.woff`).then((r) => {
    if (!r.ok) throw new Error(`font ${file}: ${r.status}`);
    return r.arrayBuffer();
  });

const INK = "#14171C";
const PAPER = "#F7F5F0";
const BRASS = "#C9A86E";

export default async function OpengraphImage() {
  const [serifLight, serif, sans, sansMed] = await Promise.all([
    FONT("newsreader", "newsreader-latin-300-normal"),
    FONT("newsreader", "newsreader-latin-400-normal"),
    FONT("inter", "inter-latin-400-normal"),
    FONT("inter", "inter-latin-500-normal"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: INK }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PHOTO} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            background:
              "linear-gradient(180deg, rgba(20,23,28,0.86) 0%, rgba(20,23,28,0.66) 50%, rgba(20,23,28,0.88) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            color: PAPER,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", marginTop: 58 }}>
            <div
              style={{
                width: 44,
                height: 44,
                border: `1px solid ${BRASS}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Newsreader",
                fontSize: 21,
              }}
            >
              IS
            </div>
            <div style={{ marginLeft: 16, fontFamily: "Newsreader", fontSize: 30 }}>Investor Signals</div>
          </div>

          <div
            style={{
              marginTop: 84,
              fontFamily: "Inter",
              fontWeight: 500,
              fontSize: 17,
              letterSpacing: 3,
              color: BRASS,
            }}
          >
            MIAMI · NEW YORK · LONDON
          </div>

          <div
            style={{
              marginTop: 18,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              fontFamily: "Newsreader",
              fontWeight: 300,
              fontSize: 84,
              lineHeight: 1.1,
            }}
          >
            <div>Private capital,</div>
            <div>personally introduced.</div>
          </div>

          <div style={{ marginTop: 36, fontFamily: "Inter", fontSize: 23, color: "#DEDCD6" }}>
            A private network of individual investors, family offices and funds.
          </div>

          <div style={{ marginTop: 44, width: 56, height: 1, background: BRASS }} />
          <div style={{ marginTop: 16, fontFamily: "Inter", fontWeight: 500, fontSize: 17, letterSpacing: 1, color: "#C8C6C0" }}>
            investorsignals.co
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: serifLight, weight: 300, style: "normal" },
        { name: "Newsreader", data: serif, weight: 400, style: "normal" },
        { name: "Inter", data: sans, weight: 400, style: "normal" },
        { name: "Inter", data: sansMed, weight: 500, style: "normal" },
      ],
    },
  );
}
