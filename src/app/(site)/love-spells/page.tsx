import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const CLIENT_NAME = process.env.NEXT_PUBLIC_CLIENT_NAME ?? "";
const CLIENT_TITLE = process.env.NEXT_PUBLIC_CLIENT_TITLE ?? "";

export function generateMetadata(): Metadata {
  return {
    title: "Love spells, honestly explained",
    description:
      `What love work is, who it suits, what it costs and what nobody can promise you about it. The first conversation with ${CLIENT_TITLE} ${CLIENT_NAME} is free.`,
    keywords: [
      "love spells that work",
      "bring back lost lover",
      "love spell caster",
      "binding love spells",
      "return lover spell",
    ],
    alternates: { canonical: "/love-spells/" },
  };
}

export default function LoveSpellsPage() {
  const clientName = CLIENT_NAME;
  const clientTitle = CLIENT_TITLE;

  return (
    <ServicePageTemplate
      title="Love Spells"
      heroImage="/images/services/love-spells.jpg"
      seoH1="Love spells, and what they cannot do"
      subheading="Work for a relationship that has gone cold, gone quiet, or gone."
      leadParagraph={`I am ${clientTitle} ${clientName}, and I have done this work for over 13 years, mostly for people whose relationship has broken down and who have run out of people to tell. Love is the thing I am asked about most. What I will not do is tell you I can bring a particular person back, put a date on it, or quote you a number of couples reunited. I have no record that could support a figure like that, and nor does anyone who offers you one. I also do not take on work aimed at making someone act against their own will, or work on a person who does not know about it. The first conversation is free, and it is where I tell you honestly what I think.`}
      whatsappPreFill={`Hello%20${clientTitle}%20${clientName}%2C%20I%20need%20help%20with%20a%20love%20situation`}
      whatIsSection={[
        {
          _type: "block",
          _key: "ls-wi-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "ls-wi-s1",
              text: "Love spells are among the oldest and most powerful forms of spiritual work known to humanity. Rooted in West African Vodun and ancestral healing traditions that stretch back thousands of years, love spells channel spiritual force toward the deepest human desire: to love and be loved in return. A love spell is not superstition or wishful thinking — it is a deliberate, precise invocation of ancestral spirits and natural energies that clears the blockages preventing love from flowing between two hearts.",
              marks: [],
            },
          ],
          markDefs: [],
        },
        {
          _type: "block",
          _key: "ls-wi-2",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "ls-wi-s2",
              text: `When I cast a love spell, the work begins long before any ritual is performed. I conduct a deep spiritual reading to assess the energies surrounding your relationship, your partner's heart, and the specific obstacles standing between you and the love you deserve. Only then does the healing begin. Using herbal medicine, sacred candles, ancestral invocation, and the voice of the spirits, I open the channels that fate and negative influences have closed. There are many types of love spells — return-lover spells that pull a partner back, binding spells that deepen commitment and loyalty, attraction spells that draw new love into an empty life. Each one is customized, because no two hearts are the same and no two spells should be either.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      whoNeedsSection={[
        "Your partner has grown cold or distant and will not say why",
        "Someone has left and you have not been able to put it down",
        "You keep ending up in the same kind of relationship",
        "Something outside the relationship has been interfering with it",
        "You and your partner both want to repair it",
        "You feel blocked from relationships altogether",
        "A separation is happening and you want to talk to someone before you act",
        "You want to know whether this work is even the right thing to ask for",
      ]}
      processSteps={[
        "Consultation and Spiritual Reading — You contact me via WhatsApp and describe your love situation in full detail. I perform a spiritual reading to identify the root cause of the separation, coldness, or blockage. I tell you honestly whether the spell will work and what kind of results to expect. This reading reveals what no ordinary person can see.",
        "Ritual Preparation — Based on the reading, I select the exact combination of herbs, candle colors, ancestral prayers, and ritual timing required for your unique situation. Every element is chosen for its specific spiritual resonance — I never use generic or one-size-fits-all approaches. The spirits respond to precision, and I prepare with exactitude.",
        "Spell Casting and Ancestral Invocation — I perform the ritual in sacred space, calling upon the ancestral spirits and the forces of love to open the channels between you and your beloved. The work is done as I was taught to and decades of proven practice. You do not need to be present — spiritual work transcends physical distance.",
        "Follow-Up and Confirmation — After the ritual, I monitor the spiritual progress through follow-up readings. I check whether the spirits have accepted the work and whether the energy is moving as intended. If adjustments are needed, I make them. You receive clear guidance on what signs to watch for and when to expect results. I remain available until the work is complete.",
      ]}
      whatToExpect={[
        {
          _type: "block",
          _key: "ls-we-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "ls-we-s1",
              text: `You usually hear back the same day. The first conversation is about what happened, in your own words, and it costs nothing. I will tell you what I think — including, often enough, that I do not think there is work here worth you paying for. If we go ahead, the work begins within a few days, and the longer pieces run across a lunar cycle. What I will not do is tell you what they are going to do. Not a text in three days, not a change of heart in a month. I cannot see that, nobody can, and a list of signs to watch for only trains you to read every ordinary thing that happens as proof. You will hear from me about what I have done. The rest you will judge for yourself.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      testimonials={[
        {
          name: "Grace N.",
          location: "Kenya",
          quote: `I had completely given up on my marriage. After ${clientTitle} ${clientName}'s return-lover spell, my husband returned within three weeks, changed and loving. I cannot explain what happened — but it worked.`,
          rating: 5,
        },
        {
          name: "Thandi M.",
          location: "South Africa",
          quote: "My boyfriend of four years suddenly left for someone else. I was destroyed. After the return-lover spell, he came back apologizing, saying he could not stop thinking about me. We are now engaged.",
          rating: 5,
        },
      ]}
      faqItems={[
        {
          question: "Do love spells really work?",
          answer: [
            {
              _type: "block",
              _key: "ls-faq1",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ls-faq1-s",
                  text: "I can tell you what I honestly can: this is an old tradition, I have practised it for thirteen years, and people come back and send others. That is the evidence I have. What I will not claim is consistency, or thousands of confirmed results. I do not keep a record that could support it, and neither does anyone else who tells you they do.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "How long before I see results from a love spell?",
          answer: [
            {
              _type: "block",
              _key: "ls-faq2",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ls-faq2-s",
                  text: "The work itself is usually done within a few days, and the longer pieces across a lunar cycle or more. That is how long the work takes, and it is the only part of this I can put a time on. When anything changes, or whether it does, is not something I can date for you.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Is a love spell the same as mind control?",
          answer: [
            {
              _type: "block",
              _key: "ls-faq3",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ls-faq3-s",
                  text: "It should not be, and where someone wants it to be, I decline. In the tradition this work is understood as clearing what sits between two people rather than compelling one of them. But the distinction only means something if a practitioner holds to it, so here is where I hold it: I do not take on work aimed at making a specific person act against their own will, however it is phrased. If that is what you are after, I will say no.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Can a love spell bring back an ex who has been gone for years?",
          answer: [
            {
              _type: "block",
              _key: "ls-faq4",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ls-faq4-s",
                  text: "People ask me this often, usually after a long time of hoping. I am not going to promise you that it can, and I am not going to quote you a decade-long reunion to make the sale. The longer the separation, the more likely it is that the honest answer is no — and that is an answer I would rather give you for free, now, than after you have paid for something. Bring it to the first conversation. It will cost you nothing to hear.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Will the person know a spell was cast on them?",
          answer: [
            {
              _type: "block",
              _key: "ls-faq5",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ls-faq5-s",
                  text: "This is the question I am most careful about, because of what is usually behind it. I do not do work on a person who does not know about it and has not agreed to it. Covert work on someone else is exactly the kind of request I turn down, and I would rather lose the enquiry than take it. If you are asking because you want someone back and do not want to be embarrassed, that is a different thing, and it is fine — the work I would do in that case is on your side of it, and there is nothing to hide.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
      ]}
      relatedServices={[
        { title: "Voodoo Spells", href: "/voodoo-spells/" },
        { title: "Protection Spells", href: "/protection-spells/" },
      ]}
      conversionCopy={{
        heading: "Say what happened, in your own words",
        body: `Five questions here, then ${clientTitle} ${clientName} reads them himself. The first conversation is free, nothing is promised in it, and you decide afterwards whether there is anything worth doing.`,
      }}
    />
  );
}
