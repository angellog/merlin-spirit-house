import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const CLIENT_NAME = process.env.NEXT_PUBLIC_CLIENT_NAME ?? "";
const CLIENT_TITLE = process.env.NEXT_PUBLIC_CLIENT_TITLE ?? "";

export function generateMetadata(): Metadata {
  return {
    title: "Traditional African healing, alongside medicine",
    description:
      `Herbal and ancestral work that sits beside medical care and never replaces it. What ${CLIENT_TITLE} ${CLIENT_NAME} can help with, and what belongs with a doctor.`,
    keywords: [
      "traditional african healing",
      "herbal medicine",
      "ancestral healing",
      "traditional healer",
      "spiritual healing",
    ],
    alternates: { canonical: "/traditional-healing/" },
  };
}

export default function TraditionalHealingPage() {
  const clientName = CLIENT_NAME;
  const clientTitle = CLIENT_TITLE;

  return (
    <ServicePageTemplate
      title="Traditional Healing"
      heroImage="/images/services/traditional-healing.jpg"
      seoH1="Traditional healing, alongside a doctor"
      subheading="Herbs and ancestral work beside whatever your doctor is doing. Never instead of it."
      leadParagraph={`I am ${clientTitle} ${clientName}, a traditional healer with over 13 years of practice: spiritual reading, herbal preparation, ancestral communication, cleansing. It is an old tradition and I was taught it the way it has been taught for generations. What it is not is medicine. I do not diagnose, I do not treat illness, and I do not know what is wrong with your body — a doctor does. If you have been told nothing is wrong and you do not believe it, go back, or ask for a second opinion; that is better advice than anything I could sell you. I will never tell you to stop a treatment or delay seeing someone qualified, and most of the people I work with are seeing a doctor at the same time. That is the right order.`}
      whatsappPreFill={`Hello%20${clientTitle}%20${clientName}%2C%20I%20need%20traditional%20healing%20help`}
      whatIsSection={[
        {
          _type: "block",
          _key: "th-wi-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "th-wi-s1",
              text: "Traditional African healing is not primitive or backward — it is a complete and sophisticated system that addresses the root cause of illness rather than merely suppressing symptoms. Traditional healers understand that most physical and emotional problems have a spiritual origin: an ancestral disturbance, a curse, a spiritual blockage, or a disconnection from one's purpose and lineage. Herbs are selected not just for their medicinal properties but for their spiritual resonance — each plant carries a specific energy that addresses a specific type of imbalance. The healer combines these herbs into remedies taken internally, used in baths, or burned as part of cleansing rituals. This is the original medicine, tested across generations and refined through centuries of ancestral healing practice.",
              marks: [],
            },
          ],
          markDefs: [],
        },
        {
          _type: "block",
          _key: "th-wi-2",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "th-wi-s2",
              text: `The work has four parts: a spiritual reading, herbal preparation, ancestral communication, and cleansing. The herbs are combined into remedies taken internally, used in baths, or burned. It is a tradition with its own long history, and I was taught it the way it has been taught for generations. What it is not is medicine. I do not diagnose illness, I do not treat it, and I do not know what is wrong with your body — a doctor does. People most often come to me about things they describe as chronic misfortune, a sense of spiritual disturbance, or a pattern they cannot break, and often they are seeing a doctor at the same time. That is the right order. I will never tell you to stop a treatment, leave a prescription, or delay seeing someone qualified, and if you tell me you are thinking about it I will say the same thing then.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      whoNeedsSection={[
        "You feel disconnected from your ancestors and your roots",
        "A run of bad luck has followed you and you want to look at it",
        "You are exhausted by recurring nightmares or broken sleep",
        "You want to work alongside the medical care you are already getting",
        "You have been to doctors, therapists and others, and want a different kind of conversation",
        "You want to reconnect with traditional African practice and your lineage",
        "Someone in your family kept this tradition and you want to take it up",
        "You want an honest answer about whether this is the right place to bring it",
      ]}
      processSteps={[
        "Spiritual Reading and Root Cause Diagnosis — You contact me and describe your symptoms, your history, and what you have already tried. I perform a spiritual reading to identify the root cause — whether it lies in the ancestral realm, in spiritual attack, in energetic imbalance, or in a combination of factors. Every person's illness has a unique spiritual fingerprint, and the treatment must match it precisely. This reading reveals what no medical test can detect.",
        "Personalized Treatment Plan — Based on the reading, I prepare a personalized treatment plan that includes herbal remedies, spiritual baths, ancestral offerings, cleansing rituals, and ongoing spiritual guidance. Herbs are selected for their specific spiritual resonance with your condition and prepared according to traditional methods — some are brewed as teas, others combined into powders or pastes, and some used in spiritual baths. Every remedy is prepared specifically for you; there are no pre-made generic mixtures.",
        "Ritual and remedies — the rituals are performed on their own timing in the ancestral calendar, and any remedies are usually prepared and sent within a day or two of that. You receive clear instructions on how to use each remedy and what to expect as the healing progresses. Spiritual work is not limited by distance — I treat clients across the world effectively.",
        "Follow-Up Sessions and Progress Monitoring — After the initial treatment, I monitor your progress through follow-up readings and adjust the approach if needed. Chronic conditions or deep ancestral issues require several weeks of treatment. I give you a realistic timeline during the initial consultation. Follow-up sessions ensure that the healing is progressing and I remain available for ongoing spiritual guidance until you are fully restored.",
      ]}
      whatToExpect={[
        {
          _type: "block",
          _key: "th-we-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "th-we-s1",
              text: `The first conversation is about what has been happening, how long it has gone on, and what you have already tried. It costs nothing and it does not commit you to anything. I then do a reading, and I tell you what I see — including, sometimes, that this is not the right kind of help and you should look elsewhere. If you decide to go on, preparation of any remedies usually starts within a day or two, and the ritual work is set by its own timing rather than by a calendar. In past work this kind of thing has run over several weeks. That is a range from experience, not a schedule I can hold you to. What I cannot tell you is what it will do. I do not know, nobody does, and anyone who gives you a date and an outcome is selling you something. What I can tell you is that you will hear from me throughout, that you can stop at any point, and that I will say so plainly if I think it is not working.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      testimonials={[
        {
          name: "Ngozi O.",
          location: "Nigeria",
          quote: `I had been trying to get pregnant for five years. Doctors said nothing was wrong. After two months of traditional healing with ${clientTitle} ${clientName}, I conceived. My daughter is now two years old and perfectly healthy.`,
          rating: 5,
        },
        {
          name: "Samuel D.",
          location: "Kenya",
          quote: "I was always sick — one thing after another. No doctor could find the cause. The healer identified an ancestral disturbance affecting my family for three generations. After the healing, my health improved dramatically and has stayed strong.",
          rating: 5,
        },
      ]}
      faqItems={[
        {
          question: "Is traditional healing safe?",
          answer: [
            {
              _type: "block",
              _key: "th-faq1",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "th-faq1-s",
                  text: "Yes, when performed by an experienced and initiated healer like myself. The herbs I use are time-tested and carefully selected for each individual. I never use toxic or harmful substances. Spiritual rituals are conducted with strict protocols that ensure safety. Traditional healing has been practiced safely for millennia — the key is working with a genuine practitioner.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Can I use traditional healing alongside Western medicine?",
          answer: [
            {
              _type: "block",
              _key: "th-faq2",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "th-faq2-s",
                  text: "Absolutely. Traditional healing and Western medicine address different dimensions of the same problem. One treats the body; the other treats the spirit. Many clients use both simultaneously with excellent results. I never advise you to stop taking prescribed medication or abandon medical treatment. The two systems complement each other perfectly.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "How are the herbal remedies prepared?",
          answer: [
            {
              _type: "block",
              _key: "th-faq3",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "th-faq3-s",
                  text: "Herbs are selected based on the spiritual reading and prepared according to traditional methods — some are dried and brewed as teas, others combined into powders or pastes, and some used in spiritual baths. Every remedy is prepared specifically for the individual client. I also pray over the herbs to activate their spiritual properties. No pre-made generic mixtures are ever used.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "How long does traditional healing take?",
          answer: [
            {
              _type: "block",
              _key: "th-faq4",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "th-faq4-s",
                  text: "I cannot give you a timeline for an improvement, because I would be making it up. What I can time is the work: shorter pieces take days, longer ones run over weeks. If what you are describing is a physical condition, the timeline that matters is your doctor's, not mine. Please do not wait on me instead of them. I give you a realistic account of the work during the first conversation based on the spiritual reading. I never rush the process — healing must unfold at the pace the spirit dictates for lasting results.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Can traditional healing help someone who is far away?",
          answer: [
            {
              _type: "block",
              _key: "th-faq5",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "th-faq5-s",
                  text: "Yes. Spiritual work is not limited by physical distance. I perform readings and rituals remotely, and herbal remedies are dispatched to any location worldwide. Many of my clients are based in different countries and receive effective treatment through remote consultations and shipped remedies. Distance does not weaken ancestral healing.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
      ]}
      relatedServices={[
        { title: "Curse Removal", href: "/curse-removal/" },
        { title: "Spirit Blessings", href: "/spirit-blessings/" },
      ]}
      conversionCopy={{
        heading: "Alongside a doctor, never instead",
        body: `If you are unwell, keep seeing whoever is treating you. Tell ${clientTitle} ${clientName} what has been happening and he will say honestly where this work can sit beside that. The first conversation is free.`,
      }}
    />
  );
}
