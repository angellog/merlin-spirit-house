/**
 * "Why believe any of this?" — a Statement (`layout.md` § 5.9), once a page.
 *
 * The words are the practice's own answer to the first objection in
 * `content/knowledge/04-objections.md`, which is more candid than anything
 * else written in this category and loses nothing by being said out loud.
 */
export default function BeliefStatement() {
  return (
    <section className="py-[var(--section-gap)]">
      <div className="container">
        {/* A statement fills eight to ten columns (layout.md § 5.9); at
            twenty characters it was a column of text with a dead half
            beside it. */}
        <blockquote className="max-w-[34ch] font-display text-[clamp(2rem,5.5vw,4rem)] leading-[1.04] text-ink">
          Many clients report real change. None of that is a guarantee, and
          anyone who gives you one is selling you something.
        </blockquote>
        <p className="mt-10 max-w-[56ch] text-ink-2">
          That is the whole answer to &ldquo;does it work&rdquo;, and it is the
          same answer you would get on WhatsApp. People who come here have
          usually been promised the world by someone else already.
        </p>
      </div>
    </section>
  );
}
