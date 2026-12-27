import raw from "../../../content/knowledge/knowledge.json";

/**
 * "How long does it take?" — time as a ruled scale (Loom's Range).
 *
 * Every line is a range the practice has recorded from past work, printed as
 * a range. `05-boundaries.md`: "Never a timescale as a commitment." The bars
 * are drawn from the same spans, so a visitor can see at a glance which kind
 * of work is short and which is long without a single invented number.
 */
const timescales = (raw as { timescales_as_ranges_only: Record<string, string> })
  .timescales_as_ranges_only;

/**
 * Where each span sits on a twelve-week rule, from what the text itself says.
 * `start` and `end` are weeks; the open-ended row runs to the edge.
 */
const SPANS: Record<string, { label: string; start: number; end: number; open?: boolean }> = {
  readings_and_consultations: { label: "A reading or a consultation", start: 0, end: 0.3 },
  basic_ritual: { label: "Basic ritual work", start: 0, end: 2 },
  full_spiritual_work: { label: "Full spiritual work", start: 2, end: 8 },
  deep_ancestral_work: { label: "Deep ancestral work", start: 2, end: 12, open: true },
};

const WEEKS = 12;

export default function TimeScale() {
  return (
    <section className="border-y border-rule bg-paper-2 py-[var(--section-gap-s)]">
      <div className="container">
        <div className="mb-10 grid gap-x-8 gap-y-4 lg:grid-cols-12">
          <h2 className="lg:col-span-5">How long these take</h2>
          <p className="lead lg:col-span-6 lg:col-start-7">
            Ranges from past work, not commitments. Spiritual work does not run
            to a deadline, and anyone who gives you a date is guessing.
          </p>
        </div>

        <div className="border-t-2 border-rule-ink">
          <div
            aria-hidden="true"
            className="hidden grid-cols-[14rem_1fr] items-end gap-x-6 border-b border-rule py-2 lg:grid"
          >
            <span />
            <span className="num relative block h-4 text-xs text-muted">
              {[0, 2, 4, 6, 8, 10, 12].map((week) => (
                <span
                  key={week}
                  className="absolute top-0"
                  style={{ left: `${(week / WEEKS) * 100}%` }}
                >
                  {week}
                </span>
              ))}
            </span>
          </div>

          {Object.entries(SPANS).map(([key, span]) => (
            <div
              key={key}
              className="grid items-baseline gap-x-6 gap-y-2 border-b border-rule py-4 lg:grid-cols-[14rem_1fr]"
            >
              <p className="font-medium text-ink">{span.label}</p>
              <div>
                <div
                  aria-hidden="true"
                  className="relative mb-2 hidden h-3 w-full lg:block"
                >
                  <span className="absolute inset-y-0 left-0 w-full border-b border-rule" />
                  <span
                    className="absolute inset-y-0 bg-paper-3 outline outline-1 -outline-offset-1 outline-ink/10"
                    style={{
                      left: `${(span.start / WEEKS) * 100}%`,
                      width: `${((span.end - span.start) / WEEKS) * 100}%`,
                    }}
                  />
                  <span
                    className="absolute inset-y-0 border-l-2 border-accent"
                    style={{ left: `${(span.end / WEEKS) * 100}%` }}
                  />
                </div>
                <p className="num text-sm text-ink-2">
                  {timescales[key]}
                  {span.open ? ", with no end set in advance" : ""}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted">Weeks from the day work begins.</p>
      </div>
    </section>
  );
}
