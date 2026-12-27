import Link from "next/link";
import { services } from "@/lib/gate/knowledge";

/**
 * "What is the work?" — an Index (`layout.md` § 5.15), not a grid of tiles.
 *
 * The draw left Grid out of this build, and rightly: eight equal cards with
 * an icon above a heading is the shape every page in this category takes.
 * Rows carry the same eight facts and read faster.
 */
export default function WorkIndex() {
  return (
    <section id="services" className="border-y border-rule bg-paper-2 py-[var(--section-gap-s)]">
      <div className="container">
        <div className="mb-10 grid gap-x-8 gap-y-4 lg:grid-cols-12">
          <h2 className="lg:col-span-5">Eight kinds of work</h2>
          <p className="lead lg:col-span-6 lg:col-start-7">
            Which one fits is settled in conversation, not by picking from a
            list. These are here so you know what is on the table.
          </p>
        </div>

        <ul className="border-t-2 border-rule-ink">
          {services.map((service) => (
            <li key={service.path} className="border-b border-rule">
              <Link
                href={service.path}
                className="group grid gap-x-8 gap-y-1 py-5 transition-colors duration-150 hover:bg-paper-3 lg:grid-cols-12"
              >
                {/* A resting rule under the name, so a row reads as a way
                    in rather than as another table of facts; it turns indigo
                    on hover. */}
                <h3 className="title-body self-baseline lg:col-span-4">
                  <span className="border-b-2 border-rule-ink transition-colors duration-150 group-hover:border-accent">
                    {service.name}
                  </span>
                </h3>
                <p className="self-baseline text-ink-2 lg:col-span-7 lg:col-start-5">
                  {service.suits.slice(0, 3).join(". ")}.
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
