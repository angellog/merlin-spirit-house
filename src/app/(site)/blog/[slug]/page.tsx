import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { MDXRemote } from "next-mdx-remote/rsc";
import JsonLd from "@/components/JsonLd";
import GateTrigger from "@/components/gate/GateTrigger";

const clientName = process.env.NEXT_PUBLIC_CLIENT_NAME || "Ndaula";
const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "Prof.";
const clientYears = process.env.NEXT_PUBLIC_CLIENT_YEARS || "13";
const clientDomain = process.env.NEXT_PUBLIC_SITE_URL || "https://merlinspirithouse.com";

const blogDir = path.join(process.cwd(), "content/blog");

interface Frontmatter {
  title: string;
  slug: string;
  date: string;
  author: string;
  excerpt: string;
  category: string;
  tags: string[];
  seo_title: string;
  seo_description: string;
  canonical: string;
}

function getPost(slug: string) {
  const filePath = path.join(blogDir, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data as Frontmatter, content };
}

function getAllSlugs() {
  const files = fs.readdirSync(blogDir).filter((f) => f.endsWith(".mdx"));
  return files.map((f) => f.replace(/\.mdx$/, ""));
}

function extractFaqs(content: string): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = [];
  const parts = content.split(/#{2,3}\s+/);
  for (const part of parts) {
    const boldMatch = part.match(/^\*\*(.+?)\*\*\s*\n([\s\S]+)/);
    if (boldMatch) {
      const question = boldMatch[1].replace(/\*\*/g, "").trim();
      const answer = boldMatch[2].replace(/\*\*/g, "").replace(/\n{2,}/g, " ").trim();
      if (question.endsWith("?")) {
        faqs.push({ question, answer });
      }
    }
  }
  return faqs.slice(0, 5);
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { frontmatter } = getPost(slug);
  return {
    title: frontmatter.seo_title || frontmatter.title,
    description: frontmatter.seo_description || frontmatter.excerpt,
    alternates: { canonical: frontmatter.canonical },
    openGraph: {
      title: frontmatter.seo_title || frontmatter.title,
      description: frontmatter.seo_description || frontmatter.excerpt,
      url: `${clientDomain}/blog/${frontmatter.slug}/`,
      type: "article",
    },
  };
}

/**
 * Shape: Long Document, hero posture Banner.
 *
 * The article is the page. The close is the conversation, not an email
 * field: a mailing list is not native to this job (gate 85).
 */
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { frontmatter, content } = getPost(slug);
  const faqs = extractFaqs(content);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: frontmatter.title,
    description: frontmatter.excerpt,
    datePublished: frontmatter.date,
    dateModified: frontmatter.date,
    author: {
      "@type": "Person",
      name: frontmatter.author || `${clientTitle} ${clientName}`,
      url: `${clientDomain}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: "Merlin Spirit House",
      url: clientDomain,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${clientDomain}/blog/${frontmatter.slug}/`,
    },
    keywords: frontmatter.tags?.join(", "),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${clientDomain}/` },
      { "@type": "ListItem", position: 2, name: "Writing", item: `${clientDomain}/blog/` },
      {
        "@type": "ListItem",
        position: 3,
        name: frontmatter.title,
        item: `${clientDomain}/blog/${frontmatter.slug}/`,
      },
    ],
  };

  const faqSchema = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      {faqSchema ? <JsonLd data={faqSchema} /> : null}

      <article>
        <header className="border-b border-rule bg-paper-2 py-[var(--section-gap-s)]">
          <div className="container">
            <nav aria-label="Breadcrumb" className="mb-8">
              <Link href="/blog/" className="link text-sm">
                All writing
              </Link>
            </nav>
            <h1 className="mb-6 max-w-[22ch]">{frontmatter.title}</h1>
            <p className="text-sm text-muted">
              {frontmatter.author || `${clientTitle} ${clientName}`}
              {" · "}
              <time dateTime={frontmatter.date}>{frontmatter.date}</time>
            </p>
          </div>
        </header>

        <div className="container py-[var(--section-gap-s)]">
          <p className="mb-12 max-w-[42ch] font-display text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.25] text-ink">
            {frontmatter.excerpt}
          </p>
          <div className="prose-body">
            <MDXRemote source={content} />
          </div>

          {frontmatter.tags?.length ? (
            <ul className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-rule pt-6">
              {frontmatter.tags.map((tag) => (
                <li key={tag} className="text-sm text-muted">
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </article>

      <section className="band--indigo py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="mb-5">Reading this because of something</h2>
            <p className="lead mb-8">
              If any of it sounded like your own situation, say so. Five
              questions, then WhatsApp with {clientTitle} {clientName}, and the
              first conversation is free.
            </p>
            <GateTrigger source="blog">Start a conversation</GateTrigger>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-paper/85">
              {clientTitle} {clientName} has practised for {clientYears} years
              from Kampala. Nothing here is a diagnosis, and nothing on this
              site promises an outcome.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
