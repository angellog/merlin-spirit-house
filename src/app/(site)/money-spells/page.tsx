import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const CLIENT_NAME = process.env.NEXT_PUBLIC_CLIENT_NAME ?? "";
const CLIENT_TITLE = process.env.NEXT_PUBLIC_CLIENT_TITLE ?? "";

export function generateMetadata(): Metadata {
  return {
    title: "Money spells, and what is not advice",
    description:
      `Spiritual work on a financial situation, with no financial advice and no prediction attached. The first conversation with ${CLIENT_TITLE} ${CLIENT_NAME} is free.`,
    keywords: [
      "money spells that work",
      "wealth spells",
      "prosperity rituals",
      "financial breakthrough spell",
      "money spell caster",
    ],
    alternates: { canonical: "/money-spells/" },
  };
}

export default function MoneySpellsPage() {
  const clientName = CLIENT_NAME;
  const clientTitle = CLIENT_TITLE;

  return (
    <ServicePageTemplate
      title="Money Spells"
      heroImage="/images/services/money-spells.jpg"
      seoH1="Money spells, and no financial advice"
      subheading="For money that slips away, a business that stalled, a debt that will not move."
      leadParagraph={`I am ${clientTitle} ${clientName}, and for over 13 years people have come to me about money that will not move. In the tradition I was taught, this is understood as a blockage rather than a matter of effort. I want to be careful here, because money is where this trade does its worst. This work does not create money, I cannot tell you a sum or a date, and if you are in real financial trouble there is free debt advice in Britain and Ireland that is better at this than I am — please use it, with or without me. What I can offer is a free first conversation about what has actually been happening, which quite often ends with me saying there is nothing here I can help with.`}
      whatsappPreFill={`Hello%20${clientTitle}%20${clientName}%2C%20I%20need%20help%20with%20a%20financial%20situation`}
      whatIsSection={[
        {
          _type: "block",
          _key: "ms-wi-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "ms-wi-s1",
              text: "Money spells are rituals designed to remove the spiritual blockages that keep poverty, debt, and financial stagnation rooted in your life. In the traditional African understanding, wealth is not merely a matter of hard work or luck — it is a matter of spiritual alignment. When the channels of abundance are blocked by curses, jealousy, ancestral debts, or negative energy, no amount of effort brings prosperity. A money spell clears those channels and opens the doors that fate has shut. These spells draw upon ancestral healing and herbal medicine traditions that have addressed financial imbalance for centuries.",
              marks: [],
            },
          ],
          markDefs: [],
        },
        {
          _type: "block",
          _key: "ms-wi-2",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "ms-wi-s2",
              text: `There are many forms of money spells, and I use each one for the specific type of financial struggle you face. Some attract new opportunities — clients, jobs, contracts, windfalls. Others unblock stuck payments and debts owed to you. Some protect existing wealth from being drained by envious eyes or spiritual theft. I use a combination of herbal mixtures, candle rituals, ancestral invocation, and prosperity prayers to direct the flow of abundance toward you. Each spell is tailored to the specific nature of your financial struggle. Money spells do not create wealth from nothing — they remove what is blocking it and align your spirit with the energy of abundance. I am not going to list the windfalls other people have described. Those lists do one thing: they teach you what to hope for, and then what to report back. What I will say is that this work does not create money, and nobody should tell you otherwise.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      whoNeedsSection={[
        "You work hard and money will not stay",
        "Your business has stalled and you cannot see the reason",
        "Work or customers have dropped away without an obvious cause",
        "Money owed to you is being withheld",
        "You believe something has been put on your work or your business",
        "You feel there is a ceiling on what you can earn",
        "You want to look at it with someone before spending anything",
        "You are in real financial difficulty and want to be told honestly what this can and cannot do",
      ]}
      processSteps={[
        "Spiritual Diagnosis and Root Cause Identification — You contact me and describe your financial situation in detail. I perform an ancestral reading to identify the exact root cause of your financial blockage — whether it is a curse, an ancestral debt, spiritual theft by an enemy, or misalignment with the energy of prosperity. Until the cause is known, no ritual can be effective. This reading reveals what no financial advisor can see.",
        "Ritual Selection and Preparation — Based on the diagnosis, I select the appropriate ritual: a prosperity bath, a candle-and-herb working, an ancestral offering, or a combination of these. I prepare the herbal mixtures, select the candle colors, and determine the precise timing according to the spiritual calendar. Every element is chosen for its specific resonance with your unique financial situation.",
        "Spell Casting and Ancestral Invocation — I perform the money spell ritual in sacred space, calling upon the ancestral spirits and the forces of abundance to open the channels that have been blocked. The work is done as I was taught to and the precision that comes from decades of practice. You do not need to be physically present — spiritual work transcends distance.",
        "Follow-Up, Progress Monitoring, and Channel Maintenance — After the ritual, I perform follow-up readings to confirm that the channels of abundance have opened and are flowing correctly. If adjustments are needed, I make them. I also provide guidance on simple practices to keep the channels clear and prevent future blockages. Some situations require a single powerful ritual; others need a series of workings over several weeks. I guide you through every step.",
      ]}
      whatToExpect={[
        {
          _type: "block",
          _key: "ms-we-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "ms-we-s1",
              text: `The first conversation is about what has actually been happening with money — not a reading of your soul, but the facts. It is free, and it quite often ends with me saying there is nothing here I can help with. If we go on, the work is usually done within a week or two, and the longer pieces across a lunar cycle. I cannot tell you that money will arrive, or when. I do not know, and a practitioner who gives you a figure and a date for your finances is doing something worse than guessing. If you are in real financial trouble, please also talk to someone who deals in debt and money properly — in Britain and Ireland that help is free, and it is better at this than I am.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      testimonials={[
        {
          name: "David O.",
          location: "South Africa",
          quote: `My business had been stuck for two years. After ${clientTitle} ${clientName}'s money ritual, a contract I had been waiting on for months came through in eight days. Revenue has tripled since. I believe now.`,
          rating: 5,
        },
        {
          name: "Fatima B.",
          location: "Nigeria",
          quote: "I was buried in debt and could not see a way out. After the money spell, three separate payments I had given up on came through in the same week. I paid off my debts and have been financially free since.",
          rating: 5,
        },
      ]}
      faqItems={[
        {
          question: "Can a money spell make me rich overnight?",
          answer: [
            {
              _type: "block",
              _key: "ms-faq1",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ms-faq1-s",
                  text: "Not money, no. This work does not create money and I will not imply that it does. I am also not going to tell you what to expect, dramatically or otherwise. Whatever comes to you comes through ordinary channels — work, people, decisions you make. If someone promises you a sum or a timescale for your finances, that is the moment to stop and keep your money.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Why do I keep losing money no matter what I do?",
          answer: [
            {
              _type: "block",
              _key: "ms-faq2",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ms-faq2-s",
                  text: "Sometimes there is nothing spiritual in it at all, and I would be taking your money to pretend otherwise. Wages that have not moved in years, debt that compounds faster than it can be paid, an illness, a bad contract — these are the commonest reasons people cannot get ahead, and no ritual touches any of them. In the tradition there is a separate idea of a blockage, which is what people come to me about. I will look at it with you. I will not tell you that is what it is before we have spoken, and I will not tell you a reading removes it permanently.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "How long do money spell results last?",
          answer: [
            {
              _type: "block",
              _key: "ms-faq3",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ms-faq3-s",
                  text: "I do not know, and the structure of that question is worth noticing: it sets up an answer where the work was permanent unless something new arrived, which conveniently means it always worked and you always need more. I do not run a maintenance subscription. If you want to talk again, that conversation is free.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Will the money spell affect my job or business?",
          answer: [
            {
              _type: "block",
              _key: "ms-faq4",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ms-faq4-s",
                  text: "Nothing I do reaches into your workplace or your accounts. There is no mechanism by which it could, and I would be uneasy if you thought there was. What happens at work will happen through the ordinary means it always does. That is not me being modest about the work; it is the limit of it.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Is the consultation confidential?",
          answer: [
            {
              _type: "block",
              _key: "ms-faq5",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ms-faq5-s",
                  text: "I do not discuss clients, and nothing you tell me is shared or used anywhere. The honest limit is the one the disclaimer on this site also states: conversations travel over WhatsApp and email, and I cannot guarantee the security of anything sent over the internet. I am not an encrypted or anonymous service and I will not describe myself as one. If something is sensitive enough that this matters, tell me and we will keep it out of writing.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
      ]}
      relatedServices={[
        { title: "Spirit Blessings", href: "/spirit-blessings/" },
        { title: "Protection Spells", href: "/protection-spells/" },
      ]}
      conversionCopy={{
        heading: "Money work begins with the facts",
        body: `No financial advice is given here and no outcome is predicted. Tell ${clientTitle} ${clientName} what has been happening and he will say whether this is work that fits. The first conversation is free.`,
      }}
    />
  );
}
