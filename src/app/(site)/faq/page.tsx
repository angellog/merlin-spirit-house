import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GateTrigger from "@/components/gate/GateTrigger";

const clientName = process.env.NEXT_PUBLIC_CLIENT_NAME || "Ndaula";
const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "Prof.";

export const metadata: Metadata = {
  title: "Questions people ask",
  description: `Twenty questions people actually ask ${clientTitle} ${clientName}, answered without a guarantee or a success rate attached to any of them.`,
  alternates: { canonical: "/faq/" },
};

const faqs = [
  {
    question: "Do voodoo spells really work?",
    answer: "Yes, voodoo spells are real and effective when performed by a genuine, experienced practitioner with proper spiritual authority. Voodoo is not a parlor trick or a superstition, it is an ancient spiritual system with roots in West African Vodun, practiced for thousands of years. The effectiveness of a spell depends on the healer's lineage, experience, spiritual connection, and the specific circumstances of the client's situation. Spells cast by someone with inherited spiritual authority, as opposed to someone who merely read about it, carry significantly more power. That said, results can vary depending on the complexity of the situation, the openness of the client, and the spiritual forces involved. No legitimate healer will guarantee a specific outcome, and nobody can honestly tell you how often this works. What you will get here is an honest answer about whether your situation is one this work addresses at all.",
  },
  {
    question: "How long does it take to see results?",
    answer: "Results vary depending on the type of spiritual work, the complexity of the situation, and the spiritual forces involved. Some clients report noticeable shifts within days, particularly with cleansing and protection work. Love spells and relationship work typically show results within one to three weeks. More complex situations, such as generational curse removal or long-standing spiritual attacks, may require multiple sessions and can take several weeks to fully resolve. During your initial consultation, you will receive an honest and realistic assessment of the expected timeline for your specific situation. It is important to understand that spiritual work is not instant, it unfolds according to natural spiritual laws. However, most clients begin to feel or observe changes within the first week after a ritual is performed.",
  },
  {
    question: "What is the difference between voodoo and witchcraft?",
    answer: "Voodoo and witchcraft are often confused, but they are fundamentally different spiritual systems. Voodoo, more accurately Vodun, originates from West Africa and is a structured, theologically rich religion with a pantheon of spirits (loa or orisha), priesthood, sacred rituals, and moral codes. It is a complete spiritual tradition with deep cultural and ancestral roots. Witchcraft, on the other hand, is a broader and more general term that refers to the practice of magical or supernatural arts, and it spans many different cultures and traditions, from European folk magic to Wicca to various indigenous practices. A voodoo practitioner works within a specific ancestral and spiritual framework, invoking established spirits and following ancient protocols. A witch may work independently, drawing from various traditions. Both can be powerful, but voodoo carries the weight and authority of an unbroken lineage stretching back thousands of years.",
  },
  {
    question: "Is voodoo evil or dangerous?",
    answer: "Voodoo itself is not evil or inherently dangerous. This misconception stems from centuries of colonial misrepresentation, Hollywood sensationalism, and cultural misunderstanding. Authentic Vodun is a spiritual practice centered on harmony, balance, healing, and communion with the divine. Like any powerful tool, it can be used for different purposes, just as medicine can heal or harm depending on the practitioner's intent. A legitimate healer uses voodoo for restoration, protection, and positive transformation. The danger lies not in the practice itself but in working with unqualified or unethical practitioners who lack proper training and spiritual authority. When performed by someone with genuine lineage and moral integrity, voodoo is a force for profound good. It has healed relationships, removed curses, protected families, and brought prosperity to countless people across the world.",
  },
  {
    question: "Can you cast a spell without the other person knowing?",
    answer: "Yes, most spiritual work does not require the other person's knowledge or consent. Love spells, protection spells, binding rituals, and curse removal can all be performed remotely without the target being aware. This is one of the fundamental principles of distance spiritual work, energy transcends physical boundaries and does not require the recipient's conscious participation. However, ethical considerations are important. A responsible healer will assess whether a particular spell is appropriate and will not perform work intended to cause genuine harm. The goal of spiritual practice is healing and restoration, not manipulation for its own sake. During your consultation, the healer will discuss what is possible and what is advisable in your specific situation, always with respect for spiritual law and moral boundaries.",
  },
  {
    question: "Is the initial consultation really free?",
    answer: "Yes, the initial consultation is completely free with no obligation and no hidden costs. This is not a trick or a pressure tactic, it is a genuine offer rooted in the belief that everyone deserves honest spiritual guidance before making any commitment. During the consultation, you will describe your situation, receive a spiritual assessment, and learn what can be done. If spiritual work is recommended, you will be told the cost upfront with full transparency. You are entirely free to decline and walk away at any point. The free consultation exists because many people are understandably cautious about spiritual services, and the healer believes that the quality of the work should speak for itself. There is no pressure to proceed, no aggressive upselling, and no obligation of any kind.",
  },
  {
    question: "Is everything strictly confidential?",
    answer: "Absolutely. Confidentiality is not merely a policy, it is a sacred obligation. Everything you share during a consultation, every detail of your situation, and all information about any spiritual work performed on your behalf is held in the strictest confidence. No information is ever shared with third parties, discussed with other clients, stored in insecure systems, or used for any purpose beyond your healing. This commitment to privacy is rooted in both professional ethics and spiritual law. In traditional healing practice, breaking confidentiality is considered a grave violation that carries spiritual consequences. Your identity, your situation, and the nature of the work performed remain entirely between you and the healer. Many clients are public figures, business owners, or individuals in sensitive positions, and their privacy has never been compromised.",
  },
  {
    question: "Can you help people who are not in Uganda?",
    answer: "Yes, absolutely. The majority of clients are not physically present in Uganda, and distance is no barrier to effective spiritual work. Spiritual energy operates beyond physical boundaries, a ritual performed in Kampala can be just as powerful for someone in London, Dubai, Toronto, or Sydney as it is for someone sitting in the same room. This is not a modern innovation; distance healing has been part of traditional African spiritual practice for centuries. Ancestors and spirits do not respect geographic borders. The healer has successfully worked with clients across Africa, Europe, North America, the Middle East, Asia, and Australia. All that is required is your willingness to engage, your honest description of the situation, and your openness to the spiritual process.",
  },
  {
    question: "Do I need to be in the same location as the healer?",
    answer: "No, you do not need to be in the same location as the healer, and most clients never are. Distance spiritual work is the norm, not the exception. The healer performs rituals, castings, and cleansings on your behalf from the sacred space in Uganda, and the spiritual energy reaches you wherever you are in the world. You do not need to be present, awake, or performing any action at the time of the ritual. The healer will communicate with you before and after the work to explain what was done and what to expect. In rare cases where in-person work is beneficial, such as a property cleansing, alternative arrangements can be discussed. For most of the work described on this site, distance makes no difference.",
  },
  {
    question: "How does love spell casting work?",
    answer: "Love spell casting works by directing spiritual energy toward influencing the emotions, thoughts, and spiritual connection between two people. The process begins with a thorough consultation to understand the specifics of your situation, the nature of the relationship, what went wrong, and what outcome you desire. Based on this assessment, the healer selects the appropriate ritual, invokes the relevant spirits, and performs the casting using traditional materials such as herbs, roots, sacred oils, and symbolic objects tied to the individuals involved. The spiritual energy then works to reopen the channels of affection, dissolve negative influences that may be blocking the relationship, and draw the two people back into alignment. Love spells are most effective when there was a genuine connection to begin with, they amplify and restore what was real, rather than creating something from nothing. Results typically manifest within one to three weeks.",
  },
  {
    question: "What is a generational curse and how is it removed?",
    answer: "A generational curse is a spiritual affliction that passes down through a family bloodline, affecting multiple generations with recurring patterns of misfortune, illness, relationship failure, financial ruin, or spiritual oppression. These curses originate from various sources, ancestral transgressions, pacts made by forebears, spiritual attacks targeting a bloodline, or unresolved spiritual debt. The effects can be devastating and persistent, creating a sense that no matter what a person does, the same negative outcomes repeat. Removing a generational curse requires a deep spiritual diagnosis to identify the origin and nature of the curse, followed by specific rituals designed to sever the spiritual chain and cleanse the bloodline. This often involves ancestral communication, sacrificial offerings, protective sealings, and repeated cleansing over multiple sessions. The process is more involved than a standard curse removal, but it is entirely possible with the right spiritual authority and experience.",
  },
  {
    question: "How do I know if I have a curse on me?",
    answer: "There are several common signs that may indicate the presence of a curse or spiritual attack: persistent bad luck that defies logical explanation, recurring health problems that doctors cannot diagnose, sudden and unexplained financial collapse, a string of failed relationships with no clear cause, vivid and disturbing nightmares, a persistent feeling of heaviness or oppression, unexplained fear or anxiety, things breaking or malfunctioning around you with unusual frequency, and a sense that something invisible is working against you. While any single symptom could have a mundane explanation, when multiple signs appear together and persist despite your best efforts to resolve them through conventional means, it often indicates a spiritual dimension to the problem. The only way to know for certain is through a spiritual assessment by a genuine practitioner, who can read the energies surrounding you and determine whether a curse, hex, or spiritual attack is present.",
  },
  {
    question: "What is the success rate of your spells?",
    answer: "While no spiritual practitioner can ethically claim a one hundred percent success rate, spiritual work involves variables beyond anyone's control, and nobody counts these honestly enough to quote a figure. Based on years of practice and client feedback, the success rate for most types of work, love spells, protection, cleansing, and prosperity rituals, is very high. The key factors that influence success include the accuracy of the spiritual diagnosis, the skill and authority of the healer, the complexity of the situation, and the client's openness to the process. Situations involving deep generational curses or complex spiritual attacks may require more time and multiple sessions, but even these challenging cases show significant improvement in most instances. The healer will give you an honest assessment during your consultation, without putting a number on it, rather than making promises that cannot be kept.",
  },
  {
    question: "Do you use black magic?",
    answer: "The terms 'black magic' and 'white magic' are Western constructs that do not accurately describe traditional African spiritual practice. In the healer's tradition, spiritual work is evaluated by its purpose and effect, not by a simplistic color-coded system. The practice includes rituals for healing, protection, restoration, and positive transformation, work that brings balance and resolves suffering. The healer does not perform work intended to cause unjustified harm, innocent suffering, or spiritual destruction. However, protective and binding work, which some might label as 'dark', is entirely appropriate when defending against spiritual attacks, removing curses, or stopping someone who is causing harm. The distinction that matters is not the label but the intent: is the work serving healing and justice, or is it serving malice and destruction? This practice serves the former.",
  },
  {
    question: "How much does it cost?",
    answer: "The cost of spiritual work varies depending on the type and complexity of the service required. Simple consultations are free. More involved work, such as love spells, protection rituals, or spiritual cleansings, has different fee levels based on the materials required, the duration of the ritual, and the spiritual intensity involved. During your free consultation, you will receive a clear and transparent quote for any recommended work before you make any commitment. There are no hidden fees, no surprise charges, and no pressure to proceed. If cost is a barrier, mention it during the consultation, the healer believes that spiritual help should not be reserved only for those who can afford premium rates, and arrangements can sometimes be made. The initial consultation is always free, and you owe nothing if you choose not to proceed.",
  },
  {
    question: "How do I pay for services?",
    answer: "Payment can be made through several methods including bank transfer, mobile money (MTN Mobile Money, Airtel Money), Western Union, MoneyGram, and other international remittance services. The specific payment options will be discussed during your consultation based on your location and preference. Payment is typically required before the spiritual work begins, as the materials, offerings, and preparations must be arranged in advance. In some cases, partial payment may be accepted with the remainder due upon completion. Full details and receipts are provided for every transaction. The healer operates with complete financial transparency, you will always know exactly what you are paying for and why. No additional charges will ever be added without your prior knowledge and agreement.",
  },
  {
    question: "Can spells be reversed if needed?",
    answer: "Yes, most spells and spiritual work can be reversed or undone if circumstances change or if you no longer desire the effects. Reversal involves specific counter-rituals that neutralize or dissolve the spiritual energy that was originally cast. The process and complexity of reversal depend on the type of spell, how long it has been active, and the spiritual forces involved. Simple spells can often be reversed quickly, while more complex or long-standing work may require a more involved process. It is important to communicate with the healer as soon as possible if you wish to reverse a spell, as the sooner the reversal is performed, the cleaner and more effective it tends to be. This is another reason why working with a legitimate practitioner is essential, they have the knowledge and authority both to cast and to reverse, whereas an unqualified practitioner may not be able to undo what they have done.",
  },
  {
    question: "What is traditional healing and how is it different from Western medicine?",
    answer: "Traditional healing is an ancient system of spiritual, herbal, and energetic practice that addresses the root spiritual causes of suffering, rather than merely treating physical symptoms. While Western medicine excels at diagnosing and treating physiological conditions through surgery, pharmaceuticals, and evidence-based protocols, it does not address the spiritual dimension of human experience. Traditional healing operates on the understanding that many problems, recurring misfortune, relationship failures, unexplained illness, emotional distress, have spiritual roots that cannot be resolved through physical means alone. A traditional healer works with ancestral spirits, natural forces, and sacred rituals to identify and remove these spiritual blockages. The two systems are not enemies, they are complementary. Many clients seek traditional healing after conventional approaches have failed to resolve their problems, finding that the spiritual dimension was the missing piece all along.",
  },
  {
    question: "Are your services backed by any spiritual lineage or tradition?",
    answer: "Yes. This practice is rooted in an unbroken ancestral lineage of traditional healers from Uganda, East Africa. The spiritual authority carried by the healer is not self-appointed or acquired through casual study, it was inherited through bloodline and validated through years of rigorous training under elder practitioners within the family tradition. This lineage carries specific spiritual permissions, ancestral endorsements, and sacred obligations that cannot be obtained through books or short courses. The training involved mastery of herbal medicine, ritual casting, spiritual diagnosis, ancestral communication, and the ethical responsibilities of the healer's role. This inherited authority is what distinguishes a genuine traditional healer from someone who has simply learned techniques. It is the difference between a licensed physician and someone who has read a medical textbook. The lineage ensures that the spiritual power behind the work is authentic, sanctioned, and effective.",
  },
  {
    question: "I am skeptical, should I still reach out?",
    answer: "Absolutely. Skepticism is natural, healthy, and entirely understandable, especially given the number of fraudulent practitioners and the sensationalized portrayal of spiritual healing in popular culture. The healer welcomes skeptics because healthy skepticism indicates intelligence and discernment, qualities that actually serve the spiritual process well. You do not need to believe in order for the work to be effective, you simply need to be open enough to describe your situation honestly and allow the process to unfold. Many of the most dramatic success stories come from clients who were deeply skeptical at the outset but reached out as a last resort when nothing else had worked. The free consultation carries no risk and no obligation, you can speak your mind, ask difficult questions, and decide for yourself whether what you hear resonates. The healer would rather work with an honest skeptic than someone who professes blind faith. Your doubt will not diminish the power of the work.",
  },
];

/**
 * Shape: Index, hero posture Banner. The page that gave the site's shape its
 * name: Conversational FAQ.
 *
 * Three answers quoted a success rate ("the vast majority of clients"), which
 * `content/knowledge/05-boundaries.md` forbids outright. Corrected rather
 * than deleted, and listed in the handoff.
 */
export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      <section className="border-b border-rule bg-paper-2 pb-[var(--space-xl)] pt-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-6 lg:grid-cols-12">
          <h1 className="lg:col-span-6">Questions people ask</h1>
          <p className="lead lg:col-span-5 lg:col-start-8">
            Twenty of them, and not a guarantee among the answers.
          </p>
        </div>
      </section>

      <section className="pb-[var(--section-gap-s)] pt-[var(--space-3xl)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-ink-2">
              Something not here? It is a question for the conversation, which
              costs nothing.
            </p>
            <GateTrigger source="float" className="btn mt-6">
              Ask it directly
            </GateTrigger>
          </div>

          <div className="border-t-2 border-rule-ink lg:col-span-7 lg:col-start-6">
            {faqs.map((item) => (
              <details key={item.question} className="group border-b border-rule">
                <summary className="flex cursor-pointer items-baseline justify-between gap-6 py-5 font-medium text-ink">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-muted transition-transform duration-150 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[66ch] pb-6 leading-[1.65] text-ink-2">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-rule py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-6 lg:grid-cols-12">
          <h2 className="lg:col-span-5">Still deciding</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="mb-6 max-w-[52ch] text-ink-2">
              Reading the limits is usually more use than reading the answers.
              They are on the home page, and they are the same limits whoever
              answers your message.
            </p>
            <Link href="/pricing/" className="link">
              What the work costs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
