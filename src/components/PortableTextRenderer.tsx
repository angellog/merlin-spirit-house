"use client";

import Image from "next/image";
import { PortableText } from "@portabletext/react";
import type { PortableTextComponents } from "@portabletext/react";
import { urlFor } from "@/sanity/lib/client";

/**
 * Renders rich text from Sanity or the bundled MDX in the Loom system.
 *
 * Element rules live in `base.css` under `.prose-body`, so this file only
 * says what each block is, not what it looks like. The old version painted
 * the dark theme's gold and near-black into every call site.
 */
const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => <h3>{children}</h3>,
    h3: ({ children }) => <h4 className="title-body">{children}</h4>,
    h4: ({ children }) => (
      <p className="font-medium text-ink">{children}</p>
    ),
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-medium text-ink">{children}</strong>
    ),
    em: ({ children }) => <em>{children}</em>,
    link: ({ children, value }) => {
      const href = (value as { href?: string; blank?: boolean })?.href ?? "";
      const blank = (value as { blank?: boolean })?.blank;
      return (
        <a
          href={href}
          className="link"
          target={blank ? "_blank" : undefined}
          rel={blank ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const src = urlFor(value).width(1200).height(800).url();
      if (!src) return null;
      const alt = (value as { alt?: string })?.alt ?? "";
      const caption = (value as { caption?: string })?.caption;
      return (
        <figure className="photo my-10">
          <Image
            src={src}
            alt={alt}
            width={1200}
            height={800}
            sizes="(max-width: 60rem) 100vw, 60vw"
            loading="lazy"
            className="w-full"
          />
          {caption ? <figcaption>{caption}</figcaption> : null}
        </figure>
      );
    },
  },
};

export default function PortableTextRenderer({
  value,
}: {
  value: Parameters<typeof PortableText>[0]["value"];
}) {
  return <PortableText value={value} components={components} />;
}
