import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const CLIENT_NAME = process.env.NEXT_PUBLIC_CLIENT_NAME ?? "";
const CLIENT_TITLE = process.env.NEXT_PUBLIC_CLIENT_TITLE ?? "";

export function generateMetadata(): Metadata {
  return {
    title: "Spirit blessings and ancestral favour",
    description:
      `Blessing work for a new house, a marriage, a business or the end of a hard year. What it is, what it costs, and what is not promised.`,
    keywords: [
      "spirit blessings",
      "ancestral favour",
      "divine blessings",
      "ancestral rituals",
      "spiritual blessing",
    ],
    alternates: { canonical: "/spirit-blessings/" },
  };
}

export default function SpiritBlessingsPage() {
  const clientName = CLIENT_NAME;
  const clientTitle = CLIENT_TITLE;

  return (
    <ServicePageTemplate
      title="Spirit Blessings"
      heroImage="/images/services/spirit-blessings.jpg"
      seoH1="Spirit blessings for something beginning"
      subheading="A house, a marriage, a business, or a hard year finally ending."
      leadParagraph={`I am ${clientTitle} ${clientName}, and for over 13 years I have performed blessings — calling on ancestral spirits, nature spirits and divine forces, with the offerings each one is owed. In the West African Vodun tradition a blessing is an exchange rather than a request, and the form it takes is set by the tradition, not by what you spend. People usually ask for one when something is beginning: a new home, a marriage, a birth, or the end of a hard stretch. I will tell you what was done and what was offered. I will not tell you what follows from it, because I do not know. Of everything I am asked for, this is the one people most often describe as being the point in itself.`}
      whatsappPreFill={`Hello%20${clientTitle}%20${clientName}%2C%20I%20want%20to%20receive%20spirit%20blessings`}
      whatIsSection={[
        {
          _type: "block",
          _key: "sb-wi-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "sb-wi-s1",
              text: "Spirit blessings are rituals of invocation and offering that call upon ancestral spirits, nature spirits, and divine forces to bestow favour, protection, and prosperity upon a person or household. Unlike spells that target a specific problem, blessings are broader in scope — they align your entire life with the flow of divine grace. What people describe wanting from it is usually a sense of things being settled rather than any one problem solved. I am not going to tell you what it will bring, because I do not know. In the ancestral healing traditions of West Africa, this alignment is achieved through precise rituals that honour the spirits and invite their active participation in your life.",
              marks: [],
            },
          ],
          markDefs: [],
        },
        {
          _type: "block",
          _key: "sb-wi-2",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "sb-wi-s2",
              text: "Spirit blessings are particularly powerful at key moments in life: before a new venture, after a birth, before marriage, when entering a new home, or when recovering from a period of hardship. They are also deeply valuable as ongoing spiritual maintenance — regular blessings keep your life aligned with divine favour and prevent negative forces from gaining a foothold. People also ask for it simply because something is beginning and they want it marked, which seems to me a decent enough reason on its own. The rituals involve specific offerings — foods, herbs, candles, drinks — that each spirit favours, combined with ancestral prayers and the channeling of divine energy into your life or home. This is the ancient practice that keeps families and lineages thriving across generations.",
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      whoNeedsSection={[
        "Something is beginning — a business, a job, a venture — and you want it marked",
        "You have moved into a new home",
        "You are preparing for a marriage and want the union blessed",
        "A child has been born, or you want a blessing for your children",
        "You have come through an illness or a hard stretch",
        "Your family feels stuck and you want something done for it as a whole",
        "You feel disconnected from your lineage and want to honour it",
        "You want the ritual itself, for its own sake",
      ]}
      processSteps={[
        "Spirit Identification and Reading — You contact me and describe your situation and what kind of blessing you seek. I perform a spiritual reading to determine which spirits — ancestral, nature, or divine — are most relevant to your situation and most likely to respond. Not every spirit is called for every situation. The reading reveals exactly which forces of the unseen world are aligned with your needs and ready to be invoked.",
        "Offering Preparation and Ritual Design — Based on the reading, I prepare the appropriate offerings: specific foods, herbs, candles, drinks, and other items that each spirit favours. Each spirit requires different offerings and different forms of invocation. I design the blessing ritual to include the correct prayers, the right sequence of offerings, and the proper channeling of divine energy. Everything is prepared in sacred space with full reverence.",
        "Blessing Ritual and Ancestral Invocation — I perform the blessing ritual, invoking the identified spirits, making the offerings, and channeling divine energy into your life, home, or family. The ritual involves prayer, offering, and the deliberate opening of channels between the spirit world and your life. Some are done in one sitting; others run as a series of rituals across several days. Which it is depends on what is being asked for, not on what you spend.",
        "Guidance and Blessing Maintenance — After the blessing, I provide guidance on simple personal practices to maintain the blessing and keep your life aligned with divine favour. I also advise on when to seek renewal or additional blessings — at key life transitions or during periods of increased spiritual pressure. Many clients request regular blessings every few months as spiritual maintenance. The goal is a sustained elevation in your spiritual state that continues to benefit you long after the ritual is complete.",
      ]}
      whatToExpect={[
        {
          _type: "block",
          _key: "sb-we-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "sb-we-s1",
              text: `We talk about what is happening or what is beginning, and I work out which spirits are involved and what offerings are called for. The ritual itself is usually within a few days of that conversation. I will tell you what was done and what was offered. I will not tell you what follows from it, or when, or list the signs you should expect to notice — that last one is the oldest trick in this trade, and it works by making ordinary weeks look like confirmation. Of everything I am asked for, this is the one where people most often describe the ritual itself as the point.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      testimonials={[
        {
          name: "Beatrice K.",
          location: "Uganda",
          quote: `After the ancestral blessing from ${clientTitle} ${clientName}, my entire family's fortune shifted. My son got a scholarship, my business picked up, and the constant arguing in our home stopped. The spirits truly smiled on us.`,
          rating: 5,
        },
        {
          name: "Emmanuel N.",
          location: "Ghana",
          quote: "I was about to start a new business and wanted spiritual backing. After the blessing, everything fell into place effortlessly — the funding, the location, the clients. It felt like the doors were already open and waiting for me.",
          rating: 5,
        },
      ]}
      faqItems={[
        {
          question: "What is the difference between a blessing and a spell?",
          answer: [
            {
              _type: "block",
              _key: "sb-faq1",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "sb-faq1-s",
                  text: "A spell targets a specific outcome — returning a lover, attracting money, breaking a curse. A blessing is broader: it invites divine favour and alignment into your entire life. Blessings elevate your overall spiritual state, making good things flow more naturally toward you. Spells are precise; blessings are expansive. Both are powerful, and they work well together. Many clients combine a specific spell with a general blessing for maximum effect.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "How often should I receive a spirit blessing?",
          answer: [
            {
              _type: "block",
              _key: "sb-faq2",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "sb-faq2-s",
                  text: "Major blessings are recommended at key life transitions — new home, new business, marriage, birth. Some clients also request regular blessings every few months as spiritual maintenance to keep their lives aligned with divine favour. I advise you on what is appropriate for your situation during the consultation.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Can a blessing protect me from curses?",
          answer: [
            {
              _type: "block",
              _key: "sb-faq3",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "sb-faq3-s",
                  text: "In the tradition they are understood as different pieces of work: a blessing is not a removal, and if someone believes something is already on them that is a separate conversation. I will not tell you a blessing makes a curse significantly harder to take hold, because that is a claim with a number hiding inside it and I have no number.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "What offerings are used in a blessing ritual?",
          answer: [
            {
              _type: "block",
              _key: "sb-faq4",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "sb-faq4-s",
                  text: "Offerings vary depending on which spirits are being invoked. Common offerings include specific foods, drinks, herbs, candles, and symbolic items rooted in ancestral healing traditions. I determine what each spirit requires and prepare everything on your behalf. You do not need to source anything yourself — all materials and offerings are handled by me.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Can I request a blessing for someone else?",
          answer: [
            {
              _type: "block",
              _key: "sb-faq5",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "sb-faq5-s",
                  text: "Yes, and for your own children it is among the commonest things I am asked for. For another adult, I would rather they knew about it. A blessing is not work done against anyone, so it is a softer case than most — but I still do not like doing things to people who have not been told.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
      ]}
      relatedServices={[
        { title: "Money Spells", href: "/money-spells/" },
        { title: "Traditional Healing", href: "/traditional-healing/" },
      ]}
      conversionCopy={{
        heading: "Tell him what is beginning",
        body: `A new house, a marriage, a business, a hard year ending. Five questions here, then ${clientTitle} ${clientName} reads them himself, and the first conversation is free.`,
      }}
    />
  );
}
