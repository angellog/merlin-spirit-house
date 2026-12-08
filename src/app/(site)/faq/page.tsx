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
    answer: "The honest answer is that I cannot tell you, and I would rather say so than give you a number that sounds reassuring. What I can put a time on is the work itself. A cleansing or a protection ritual is usually done within a day or two. Relationship work runs over a week or two. Longer pieces, done in stages, run across several weeks. During your initial consultation, you will receive an honest and realistic assessment of the expected timeline for your specific situation. Anyone who answers this question with a date and an outcome is telling you something they have no way of knowing. Treat that as the warning it is, here or anywhere else.",
  },
  {
    question: "What is the difference between voodoo and witchcraft?",
    answer: "Voodoo and witchcraft are often confused, but they are fundamentally different spiritual systems. Voodoo, more accurately Vodun, originates from West Africa and is a structured, theologically rich religion with a pantheon of spirits (loa or orisha), priesthood, sacred rituals, and moral codes. It is a complete spiritual tradition with deep cultural and ancestral roots. Witchcraft, on the other hand, is a broader and more general term that refers to the practice of magical or supernatural arts, and it spans many different cultures and traditions, from European folk magic to Wicca to various indigenous practices. A voodoo practitioner works within a specific ancestral and spiritual framework, invoking established spirits and following ancient protocols. A witch may work independently, drawing from various traditions. Both can be powerful, but voodoo carries the weight and authority of an unbroken lineage stretching back thousands of years.",
  },
  {
    question: "Is voodoo evil or dangerous?",
    answer: "Vodun is not evil. That idea comes from centuries of colonial misrepresentation and from films, not from the tradition, which is centred on balance, healing and communion with the divine. What I will not do is answer this question by listing what it has achieved. You will see pages claiming it has healed relationships, protected families and brought prosperity to countless people. I have no way to substantiate a sentence like that and neither does anyone else writing it. The honest risk in this area is not the tradition. It is being told what you want to hear by someone who then keeps charging you for it.",
  },
  {
    question: "Can you cast a spell without the other person knowing?",
    answer: "No. This is the request I turn down most often, and I would rather be blunt about it than hedge. I do not perform work on a person who has not been told about it and has not agreed to it — not love work, not binding, not anything aimed at changing how someone behaves. It does not matter how the request is phrased or how good the reason sounds. Distance is not the issue; consent is. What I do take on is work on your own side of a situation: protection, cleansing, ancestral work, and work for someone trying to get their footing back after something has fallen apart. If what you need is for another person to be acted upon without their knowledge, I am not the right practitioner, and the conversation on this site will tell you so before you ever reach me.",
  },
  {
    question: "Is the initial consultation really free?",
    answer: "Yes, the initial consultation is completely free with no obligation and no hidden costs. This is not a trick or a pressure tactic, it is a genuine offer rooted in the belief that everyone deserves honest spiritual guidance before making any commitment. During the consultation, you will describe your situation, receive a spiritual assessment, and learn what can be done. If spiritual work is recommended, you will be told the cost upfront with full transparency. You are entirely free to decline and walk away at any point. The free consultation exists because many people are understandably cautious about spiritual services, and the healer believes that the quality of the work should speak for itself. There is no pressure to proceed, no aggressive upselling, and no obligation of any kind.",
  },
  {
    question: "Is everything strictly confidential?",
    answer: "I do not discuss clients, and nothing you tell me is shared or used anywhere. There is an honest limit, and the disclaimer on this site states it too: conversations travel over WhatsApp and email, and I cannot guarantee the security of anything sent over the internet. I am not an encrypted or anonymous service and I will not describe myself as one. If something is sensitive enough that this matters to you, say so, and we will keep it out of writing.",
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
    answer: "Love spell casting works by directing spiritual energy toward influencing the emotions, thoughts, and spiritual connection between two people. The process begins with a thorough consultation to understand the specifics of your situation, the nature of the relationship, what went wrong, and what outcome you desire. Based on this assessment, the healer selects the appropriate ritual, invokes the relevant spirits, and performs the casting using traditional materials such as herbs, roots, sacred oils, and symbolic objects tied to the individuals involved. The spiritual energy then works to reopen the channels of affection, dissolve negative influences that may be blocking the relationship, and draw the two people back into alignment. In the tradition, this work is understood as clearing what has come between two people rather than manufacturing something that was never there. The work itself runs over a week or two. Whether anything follows from it is not something I can promise you, and I do not take on work aimed at making a particular person act against their own will.",
  },
  {
    question: "What is a generational curse and how is it removed?",
    answer: "In the tradition, a generational curse is understood as something placed on an ancestor and carried down a family line, showing up as the same kind of loss repeating across generations. Work on it involves ancestral communication, offerings, cleansing and sealing, usually over several sessions rather than one. Two honest caveats. Families repeat themselves for many reasons that have nothing to do with the spirit world — inherited illness, poverty that compounds, patterns learned at home — and those explanations deserve to be taken seriously first. And I cannot tell from a description whether this is what you are dealing with. Bring it to the first conversation, which is free, and I will tell you what I think.",
  },
  {
    question: "How do I know if I have a curse on me?",
    answer: "You cannot know, and I would be lying if I told you a reading settles it. What people describe to me is some combination of a bad run across several parts of life at once, broken sleep or recurring nightmares, a heaviness that does not lift, and a sense that something is working against them. Those are real experiences. They are not proof, and every one of them has ordinary explanations that are more likely than the spiritual one. If health problems are part of what you are describing, that belongs with a doctor first — not second, and not after me. What a first conversation gives you is someone to describe the whole of it to, free, who will tell you honestly if he does not think there is work here.",
  },
  {
    question: "What is the success rate of your spells?",
    answer: "There isn't one, and anyone who quotes you a figure is inventing it. To know a success rate, a practitioner would have to define success in advance, follow up with every client including the ones who never came back, and count honestly against a definition they could not quietly move afterwards. Nobody in this trade does that. I do not. What I have instead is thirteen years of practice, people who come back, and people who send others. That is the evidence, and I would rather hand it to you as it is than dress it up as a percentage.",
  },
  {
    question: "Do you use black magic?",
    answer: "Black and white magic are Western categories that do not map onto this tradition. What matters is a simpler question: who is the work aimed at? Work aimed at you — protection, cleansing, curse work, ancestral work — is what I do. Work aimed at another person, to punish, injure, compel or control them, is what I decline, whatever they are said to have done and however justified the reason sounds. I will not relabel it as justice or as defence in order to accept it. That line is the same in this answer, on the service pages, and in the conversation that opens when you tap through to WhatsApp.",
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
    answer: "Traditional healing is a system of spiritual, herbal and ritual practice with its own long history. Medicine is something else, and it is extremely good at what it does. I want to be careful with this question, because it is usually answered in a way that quietly positions one as the answer to the other's failures. It is not. If you have a physical symptom, medicine is the first call, and if you have been told nothing is wrong and do not believe it, the next step is a second opinion rather than a practitioner. What people bring to me is more often a sense of being unmoored, disconnected from where they come from, or carrying something they cannot name. That is a different question, not a gap I fill.",
  },
  {
    question: "Are your services backed by any spiritual lineage or tradition?",
    answer: "Yes. The practice is rooted in a lineage of traditional healers in Uganda, inherited and trained within the family tradition rather than picked up from books or a short course. That training covered herbal preparation, ritual, ancestral communication and the obligations that come with the role. What a lineage is not is a licence. There is no regulator here, no register, and no qualification you could look up — I am not a physician and I will not reach for that comparison. It means I was taught properly by people who were taught properly. Judge the rest from how I talk to you in the first conversation, which costs nothing.",
  },
  {
    question: "I am skeptical, should I still reach out?",
    answer: "Yes, and I would rather hear from a sceptic than from someone who has decided in advance. You do not need to believe anything to describe your situation, and the first conversation costs nothing and commits you to nothing. Two things I will not tell you. I will not tell you that your doubt would weaken the work — that answer exists to make the practitioner right whatever happens and to leave you at fault, and I will not use it. And I will not tell you about the sceptics who were converted by dramatic results, because those stories are the oldest sales device in this trade. Ask the difficult questions. If I cannot answer them, that is information.",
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
