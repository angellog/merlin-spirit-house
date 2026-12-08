/**
 * "What he will not do" — the practice's own limits, printed where a sceptic
 * will find them, on the page's one indigo band (the committed posture).
 *
 * Every line is `content/knowledge/05-boundaries.md`, which until now only
 * the person answering WhatsApp ever read. Publishing it is the single most
 * useful thing this site can do in a trade whose reputation is built on
 * people promising whatever closes.
 */
const LIMITS: [string, string][] = [
  ["Promise an outcome", "Not that he comes back, not a percentage, not ever."],
  ["Give a date", "Ranges from past work only. A date would be invented."],
  ["Treat an illness", "No diagnosis, no cure. See a doctor; this sits alongside that."],
  ["Work against anyone", "Nothing meant to injure, punish or control a person."],
  ["Hurry a frightened person", "No countdown, and no curse confirmed from a message."],
  ["Take a minor", "Adults only, and never on a child's behalf."],
];

export default function LimitsBand() {
  return (
    <section className="band--indigo py-[var(--section-gap-s)]">
      <div className="container">
        <div className="mb-10 grid gap-x-8 gap-y-4 lg:grid-cols-12">
          <h2 className="lg:col-span-5">Six things he will not do</h2>
          <p className="lead lg:col-span-6 lg:col-start-7">
            The practice&rsquo;s own written rules for whoever answers a
            message, published so you can read them before you write.
          </p>
        </div>

        <dl className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
          {LIMITS.map(([title, body]) => (
            <div
              key={title}
              className="border-t border-paper/25 py-6 first:border-t-2 sm:[&:nth-child(2)]:border-t-2"
            >
              <dt className="title-body mb-2 text-paper">{title}</dt>
              <dd className="max-w-[44ch] text-paper/85">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
