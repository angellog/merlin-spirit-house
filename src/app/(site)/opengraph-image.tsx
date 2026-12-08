import { ImageResponse } from "next/og";
import { OG } from "@/lib/og-palette";

export const alt =
  "Merlin Spirit House: traditional spiritual work by private consultation, from Kampala";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The social preview, in the same material as the site: ecru paper, a rule,
 * one indigo line, and no claim.
 *
 * The line it replaced read "Ancient Power. Real Results." — a guaranteed
 * outcome in the one piece of the site that travels furthest, and the exact
 * thing `content/knowledge/05-boundaries.md` forbids anyone here from saying.
 */
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: OG.paper,
          padding: "72px 80px",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, color: OG.muted }}>
          Kampala, Uganda
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              lineHeight: 1.05,
              color: OG.ink,
              letterSpacing: "-0.01em",
            }}
          >
            Merlin Spirit House
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 32,
              color: OG.ink2,
              fontFamily: "sans-serif",
            }}
          >
            Traditional spiritual work, by private consultation
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              height: 4,
              width: 180,
              backgroundColor: OG.accent,
              marginBottom: 24,
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: OG.muted,
              fontFamily: "sans-serif",
            }}
          >
            The first conversation is free, and nothing is promised in it
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
