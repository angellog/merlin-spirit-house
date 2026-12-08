import type { Metadata } from "next";

// faq/page.tsx renders a <details> list and needs no client state, but the
// metadata stays here so the route keeps one place to edit its title,
// description and canonical.

const clientName = process.env.NEXT_PUBLIC_CLIENT_NAME || "Ndaula";
const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "Prof.";

export const metadata: Metadata = {
  title: "Questions people ask",
  description: `Twenty questions people actually ask ${clientTitle} ${clientName}, about spells, healing, timescales, confidentiality and cost, answered without a guarantee attached to any of them.`,
  keywords: [
    "do voodoo spells work",
    "how long do love spells take",
    "is spell casting confidential",
    "spiritual healer questions",
    "curse removal questions",
  ],
  openGraph: {
    title: `Questions people ask ${clientTitle} ${clientName}`,
    description:
      "Straight answers about spells, healing, timescales, confidentiality and cost.",
    url: "/faq/",
  },
  alternates: { canonical: "/faq/" },
};

export default function FaqLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
