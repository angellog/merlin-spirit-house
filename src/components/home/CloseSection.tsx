import Image from "next/image";
import GateTrigger from "@/components/gate/GateTrigger";

/**
 * The close is the job (`layout.md` § 7): the conversation again, beside the
 * second and last photograph. No email field — a mailing list is not native
 * to booking, and gate 85 is right about what that ending signals.
 */
export default function CloseSection() {
  return (
    <section className="py-[var(--section-gap)]">
      <div className="container grid items-center gap-x-8 gap-y-10 lg:grid-cols-12">
        <figure className="photo lg:col-span-6">
          <Image
            src="/images/practice/shrine-interior.jpg"
            alt="The inside of the shrine: a cowrie-studded door, a clay pot, buffalo horns and rows of stoppered bottles behind a smouldering bowl"
            width={2047}
            height={2048}
            sizes="(max-width: 60rem) 100vw, 50vw"
            loading="lazy"
            className="w-full"
          />
          <figcaption>
            The room the work is done in. Nothing here was staged for a camera.
          </figcaption>
        </figure>

        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="mb-6">Start by telling him what happened</h2>
          <p className="lead mb-8">
            Five questions, two minutes, then WhatsApp with the whole thing
            already written down. You can stop at any point.
          </p>
          <GateTrigger source="close">Start a conversation</GateTrigger>
        </div>
      </div>
    </section>
  );
}
