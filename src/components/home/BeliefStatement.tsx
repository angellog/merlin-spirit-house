/**
 * "Why believe any of this?" — a Statement (`layout.md` § 5.9), once a page.
 *
 * The words are the practice's own answer to the first objection in
 * `content/knowledge/04-objections.md`, which is more candid than anything
 * else written in this category and loses nothing by being said out loud.
 */
export default function BeliefStatement() {
  return (
    <section className="py-[var(--section-gap-l)]">
      <div className="container">
        <blockquote className="max-w-[20ch] font-display text-[clamp(1.75rem,4.5vw,3.25rem)] leading-[1.08] text-ink lg:max-w-[22ch]">
          Many clients report real change. None of that is a guarantee, and
          anyone who gives you one is selling you something.
        </blockquote>
        <p className="mt-8 max-w-[56ch] text-ink-2">
          That is the whole answer to &ldquo;does it work&rdquo;, and it is the
          same answer you would get on WhatsApp. People who come here have
          usually been promised the world by someone else already.
        </p>
      </div>
    </section>
  );
}
