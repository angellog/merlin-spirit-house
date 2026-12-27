import type { Metadata } from "next";
import { Libre_Caslon_Display, Hanken_Grotesk, DM_Mono } from "next/font/google";
import "./globals.css";

// Loom's three faces. Caslon cut for display carries every head at 32px and
// up; Hanken Grotesk carries body, labels and item titles; DM Mono is the one
// outlier and sets measured figures only (prices, weeks), never labels.
const caslon = Libre_Caslon_Display({
  variable: "--font-caslon",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://merlinspirithouse.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Merlin Spirit House — traditional spiritual work, by private consultation",
    template: "%s | Merlin Spirit House",
  },
  description:
    "Prof. Ndaula has practised traditional spiritual work in Kampala for 13 years, mostly for clients in Britain, Ireland and western Europe. The first conversation is free and nothing is promised.",
  keywords: [
    "traditional healer",
    "spiritual consultation",
    "voodoo spells",
    "love spells",
    "curse removal",
    "protection spells",
    "money spells",
    "traditional african healing",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    alternateLocale: ["en_US", "en_IE"],
    siteName: "Merlin Spirit House",
  },
  twitter: { card: "summary_large_image" },
  alternates: {
    canonical: SITE_URL,
    languages: { "en": SITE_URL, "x-default": SITE_URL },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${caslon.variable} ${hanken.variable} ${dmMono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        {/*
          Marks the document as scripted before first paint, so the one reveal
          in base.css can hide its elements. Without the class every section
          renders visible, which is what a visitor with a failed or blocked
          script sees (gate 62).
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
