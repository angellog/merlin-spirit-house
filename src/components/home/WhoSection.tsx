import Image from "next/image";
import { business } from "@/lib/gate/knowledge";

/**
 * "Who am I talking to?" — the page's one photograph above the close, set
 * large, with the facts beside it as ruled rows (Loom's Range).
 *
 * The practice has no photograph of the practitioner, so the page does not
 * pretend otherwise: it shows the work's own material and puts the man in
 * type. A stock face would be the one lie on the page.
 */
const CLIENT_NAME = process.env.NEXT_PUBLIC_CLIENT_NAME ?? "";
const CLIENT_TITLE = process.env.NEXT_PUBLIC_CLIENT_TITLE ?? "";
const CLIENT_YEARS = process.env.NEXT_PUBLIC_CLIENT_YEARS ?? "";
const CLIENT_LOCATION = process.env.NEXT_PUBLIC_CLIENT_LOCATION ?? "";

export default function WhoSection() {
  const facts: [string, string][] = [
    ["Name", `${CLIENT_TITLE} ${CLIENT_NAME}`.trim()],
    ["Where", CLIENT_LOCATION],
    ["Practising since", `${new Date().getFullYear() - Number(CLIENT_YEARS || 0)}`],
    ["Works in", "English"],
    ["Clients in", business.serves.join(", ")],
  ];

  return (
    <section id="who" className="py-[var(--section-gap)]">
      <div className="container grid items-start gap-x-8 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="mb-6">Who you would be writing to</h2>
          <p className="lead mb-8">
            One practitioner, one shrine, and a tradition he was born into
            rather than one he bought a certificate for.
          </p>
          <dl className="border-t-2 border-rule-ink">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-3"
              >
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="max-w-[28ch] text-right font-medium text-ink">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="photo lg:col-span-6 lg:col-start-7">
          <Image
            src="/images/practice/hands-and-divination-set.jpg"
            alt="Two hands, wrists wrapped in beadwork, cupping a set of cowrie shells, bone and carved pieces over a woven mat"
            width={1536}
            height={2048}
            sizes="(max-width: 60rem) 100vw, 50vw"
            className="w-full"
          />
          <figcaption>
            The set he reads from: cowrie shells, bone and horn, on the mat
            where a reading is laid out.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
