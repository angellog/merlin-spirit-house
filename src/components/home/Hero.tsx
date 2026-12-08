import Link from "next/link";
import GateInline from "@/components/gate/GateInline";

/**
 * Hero posture: Counter — the action is the visual (`layout.md` § 6).
 *
 * The thing a visitor came to do is start a conversation, so the conversation
 * is the hero, open and already asking, rather than a photograph with a
 * button under it and a chat bubble hiding in the corner.
 */
export default function Hero() {
  return (
    <section
      className="flex items-center border-b border-rule py-12 lg:py-16"
      /* The hero is the first screen and only the first screen (44c). The
         subtraction is the banner over the bar, which stand above it. */
      style={{ minHeight: "calc(100svh - 7.5rem)" }}
    >
      <div className="container grid w-full items-center gap-x-8 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="mb-5">A conversation before a price</h1>
          <p className="lead mb-7">
            Five questions, then WhatsApp. Neither costs anything.
          </p>
          <Link href="/pricing/" className="link">
            See what the work costs
          </Link>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <GateInline />
        </div>
      </div>
    </section>
  );
}
