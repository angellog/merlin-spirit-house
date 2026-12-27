import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import JsonLd from "@/components/JsonLd";

const clientName = process.env.NEXT_PUBLIC_CLIENT_NAME || "Ndaula";
const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "Prof.";
const clientDomain = process.env.NEXT_PUBLIC_SITE_URL || "https://merlinspirithouse.com";

const blogDir = path.join(process.cwd(), "content/blog");

function getAllPosts() {
  const files = fs.readdirSync(blogDir).filter((f) => f.endsWith(".mdx"));
  const posts = files.map((file) => {
    const raw = fs.readFileSync(path.join(blogDir, file), "utf-8");
    const { data } = matter(raw);
    return {
      slug: data.slug || file.replace(/\.mdx$/, ""),
      title: data.title,
      date: data.date,
      excerpt: data.excerpt,
      category: data.category,
      seo_title: data.seo_title,
      seo_description: data.seo_description,
      canonical: data.canonical,
    };
  });
  posts.sort((a, b) => (a.date > b.date ? -1 : 1));
  return posts;
}

const posts = getAllPosts();

export const metadata: Metadata = {
  title: "Writing",
  description: `Articles by ${clientTitle} ${clientName} on voodoo, traditional healing, love work, generational misfortune and what the practice can and cannot do.`,
  alternates: { canonical: "/blog/" },
  openGraph: {
    title: `Writing by ${clientTitle} ${clientName}`,
    description:
      "On voodoo, traditional healing, love work and generational misfortune.",
    url: `${clientDomain}/blog/`,
  },
};

/**
 * Shape: Index, hero posture Banner.
 *
 * The grid of eight identical cards, each with the same fleur-de-lis glyph
 * standing in for a picture it does not have, is gone: eight empty frames
 * (gate 68) carrying one real fact each. Rows carry the same facts and let a
 * reader scan the dates.
 */
export default function BlogPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `Writing by ${clientTitle} ${clientName}`,
    description:
      "Articles on voodoo, traditional healing, love work and generational misfortune.",
    url: `${clientDomain}/blog/`,
    blogPost: posts.map((post, i) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${clientDomain}/blog/${post.slug}`,
      author: { "@type": "Person", name: `${clientTitle} ${clientName}` },
      datePublished: post.date,
      position: i + 1,
    })),
  };

  return (
    <>
      <JsonLd data={blogSchema} />

      <section className="border-b border-rule bg-paper-2 pb-[var(--space-xl)] pt-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-6 lg:grid-cols-12">
          <h1 className="lg:col-span-6">Writing</h1>
          <p className="lead lg:col-span-5 lg:col-start-8">
            {posts.length} pieces on the work and its limits.
          </p>
        </div>
      </section>

      <section className="pb-[var(--section-gap-s)] pt-[var(--space-3xl)]">
        <div className="container">
          <ul className="border-t-2 border-rule-ink">
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-rule">
                <Link
                  href={`/blog/${post.slug}/`}
                  className="group grid gap-x-8 gap-y-2 py-6 transition-colors duration-150 hover:bg-paper-2 lg:grid-cols-12"
                >
                  <div className="lg:col-span-3">
                    <time className="num text-sm text-muted" dateTime={post.date}>
                      {post.date}
                    </time>
                    {post.category ? (
                      <p className="text-sm text-muted">{post.category}</p>
                    ) : null}
                  </div>
                  <div className="lg:col-span-8 lg:col-start-5">
                    <h2 className="title-body mb-2 max-w-[40ch]">
                      <span className="border-b-2 border-transparent transition-colors duration-150 group-hover:border-accent">
                        {post.title}
                      </span>
                    </h2>
                    <p className="max-w-[62ch] text-ink-2">{post.excerpt}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
