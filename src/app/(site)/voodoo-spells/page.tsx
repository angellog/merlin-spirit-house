import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const CLIENT_NAME = process.env.NEXT_PUBLIC_CLIENT_NAME ?? "";
const CLIENT_TITLE = process.env.NEXT_PUBLIC_CLIENT_TITLE ?? "";

export function generateMetadata(): Metadata {
  return {
    title: "Authentic voodoo spells and Vodun ritual",
    description:
      `What Vodun practice actually is, who it suits, and the work ${CLIENT_TITLE} ${CLIENT_NAME} refuses to take. The first conversation is free.`,
    keywords: [
      "voodoo spells",
      "vodun rituals",
      "voodoo spell caster",
      "authentic voodoo",
      "voodoo for justice",
    ],
    alternates: { canonical: "/voodoo-spells/" },
  };
}

export default function VoodooSpellsPage() {
  const clientName = CLIENT_NAME;
  const clientTitle = CLIENT_TITLE;

  return (
    <ServicePageTemplate
      title="Voodoo Spells"
      heroImage="/images/services/voodoo-rituals.jpg"
      seoH1="Voodoo spells, and nothing against anyone"
      subheading="Vodun, for people who were wronged. No work is taken to injure a person."
      leadParagraph={`I am ${clientTitle} ${clientName}, an initiated practitioner of West African Vodun with over 13 years of practice. Vodun is widely misunderstood: it is a complete system for approaching the unseen world, with its own structure of ritual, offering and invocation, handed down rather than improvised. It is also talked about in terms of justice and retribution, so let me be exact about what happens here. I do not take on work meant to punish, injure or control anyone, whatever they are said to have done, and I will not reframe it as justice in order to accept it. What I do take on is protection, curse work, ancestral work, and work for people whose lives have come apart. If you are after the other thing, I am not your practitioner.`}
      whatsappPreFill={`Hello%20${clientTitle}%20${clientName}%2C%20I%20need%20help%20with%20a%20voodoo%20matter`}
      whatIsSection={[
        {
          _type: "block",
          _key: "vs-wi-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "vs-wi-s1",
              text: "Voodoo — or Vodun, as it is properly known in its West African origin — is one of the most misunderstood spiritual traditions on earth. Originating in the kingdoms of Dahomey and Kongo and carried across oceans by those who refused to abandon their ancestral ways, Vodun is not darkness or evil. It is a complete spiritual system for communicating with the unseen world. It covers healing, protection and matters of the heart. The spirits it calls on — the Loa, the ancestors, the forces of nature — are approached with offerings and invocation by someone who has been initiated to do it. It is also worth saying plainly what I do not take on: I do not do work meant to punish, injure or control anyone. That is a real part of how Vodun is talked about, and it is not part of what I offer.",
              marks: [],
            },
          ],
          markDefs: [],
        },
        {
          _type: "block",
          _key: "vs-wi-2",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "vs-wi-s2",
              text: `Vodun work is more structured than general spellwork. It calls on named spirits and uses particular materials — herbs, fire, earth, water — chosen by the tradition rather than by preference, and the sequence matters. What I am asked for, and what I take on, is protection, curse work, ancestral work, and work for someone whose relationship has broken down. What I decline is anything aimed at a person: binding someone to you, punishing them, compelling them, or making them act against their own will. You will find practitioners who offer that. I am not one, and the conversation on this site will say so before you ever reach me.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      whoNeedsSection={[
        "You are frightened and want a stronger form of protection",
        "You believe a curse or hex has been placed on you",
        "You want ancestral work done properly rather than improvised",
        "A hard thing has been done to you and you want to talk to someone about it",
        "Your life has come apart and you do not know where to start",
        "You want a blessing or a cleansing in this tradition specifically",
        "You feel called to Vodun as a path and want authentic guidance",
        "You want to know what this tradition actually involves before asking for anything",
      ]}
      processSteps={[
        "Consultation and assessment — You tell me what has happened and what you are hoping for. I will say whether I think Vodun is the right approach, and whether what you are asking for is something I take on at all. This conversation is free and it commits you to nothing.",
        "Spirit identification and preparation — Working from that, I determine which Loa and ancestral spirits are involved, what materials and offerings are called for, and the timing the tradition sets for the ritual. I prepare everything myself and tell you what it consists of.",
        "The ritual — I perform it according to the tradition I was initiated into: the spirits are called, the offerings made, the sequence kept. I tell you when it was done and what it involved.",
        "Afterwards — I do a follow-up reading and tell you what I see, including when that is nothing much. I stay available for your questions. What I will not do is put a date on a result, or tell you to keep paying until one arrives.",
      ]}
      whatToExpect={[
        {
          _type: "block",
          _key: "vs-we-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "vs-we-s1",
              text: `You describe what has been happening, and I tell you whether this is the right approach — which sometimes means telling you it is not, or that what you are asking for is something I do not do. Simpler work is usually done within a few days. Longer work has, in the past, run across one to three lunar cycles. Those are ranges from previous work, not a schedule. I will not give you a list of signs to watch for. A list like that mostly teaches you to read ordinary events as confirmation, and I would rather you judged this for yourself.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      testimonials={[
        {
          name: "Kwame A.",
          location: "Ghana",
          quote: `My business partner stole everything from me and the courts did nothing. After ${clientTitle} ${clientName}'s voodoo work, he came back begging to return what he took. Justice was served when every other path failed.`,
          rating: 5,
        },
        {
          name: "Patricia R.",
          location: "United States",
          quote: "I was being harassed by someone who would not stop. The protection voodoo spell created a wall around me that nothing could penetrate. The harassment stopped completely within a week. I finally have peace.",
          rating: 5,
        },
      ]}
      faqItems={[
        {
          question: "Is voodoo dangerous?",
          answer: [
            {
              _type: "block",
              _key: "vs-faq1",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "vs-faq1-s",
                  text: "Nothing I do is done to you — there is no substance to take and nothing physical performed on you — so the honest answer is that the risk to you is not physical. The real risk with this tradition is being told what you want to hear by someone who then keeps charging you for it. That is worth more of your caution than the ritual itself.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Can voodoo be used for justice against someone who wronged me?",
          answer: [
            {
              _type: "block",
              _key: "vs-faq2",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "vs-faq2-s",
                  text: "No. Not here. I understand why people ask, and the wish is usually the result of something genuinely bad being done to them. But I do not take on work meant to punish or harm a person, whatever they have done, and I am not going to make an exception by calling it justice. What I will do instead is protection work, and work on your own position — which is, in my experience, what people actually wanted.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "How is voodoo different from other spells?",
          answer: [
            {
              _type: "block",
              _key: "vs-faq3",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "vs-faq3-s",
                  text: "Vodun calls on named spirits — the Loa and the ancestors — through a set structure of ritual, offering and invocation, with materials and procedures handed down rather than improvised. General spellwork is looser. That is the practical difference.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "How quickly do voodoo spells work?",
          answer: [
            {
              _type: "block",
              _key: "vs-faq4",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "vs-faq4-s",
                  text: "The work itself is usually done within a few days for the simpler pieces, and across one to three lunar cycles for the longer ones. That is how long the work takes. How long anything takes to show is a different question, and not one I can answer. I will tell you what I have done and when, and I will not put a date on an outcome.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Will I need to provide anything for the ritual?",
          answer: [
            {
              _type: "block",
              _key: "vs-faq5",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "vs-faq5-s",
                  text: "Sometimes a photograph, or a name written down. Most of what is needed I provide, and you are told exactly what it is before you agree to anything. I do not ask for items belonging to another person without their knowledge, and I do not ask for anything you would be uncomfortable handing over. If anyone in this line of work asks you for money to buy materials on top of an agreed price, that is worth questioning.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
      ]}
      relatedServices={[
        { title: "Protection Spells", href: "/protection-spells/" },
        { title: "Curse Removal", href: "/curse-removal/" },
      ]}
      conversionCopy={{
        heading: "No work is taken against anyone",
        body: `Nothing here is meant to injure or punish a person, however they have behaved. Tell ${clientTitle} ${clientName} what has happened and he will say what can honestly be done. The first conversation is free.`,
      }}
    />
  );
}
