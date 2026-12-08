import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const CLIENT_NAME = process.env.NEXT_PUBLIC_CLIENT_NAME ?? "";
const CLIENT_TITLE = process.env.NEXT_PUBLIC_CLIENT_TITLE ?? "";

export function generateMetadata(): Metadata {
  return {
    title: "Protection spells and spiritual shielding",
    description:
      `For people who feel watched, threatened or relentlessly unlucky. What the work is, what it costs, and what ${CLIENT_TITLE} ${CLIENT_NAME} will not claim about it.`,
    keywords: [
      "protection spells",
      "spiritual shielding",
      "evil eye protection",
      "black magic defense",
      "spiritual protection",
    ],
    alternates: { canonical: "/protection-spells/" },
  };
}

export default function ProtectionSpellsPage() {
  const clientName = CLIENT_NAME;
  const clientTitle = CLIENT_TITLE;

  return (
    <ServicePageTemplate
      title="Protection Spells"
      heroImage="/images/services/protection-spells.jpg"
      seoH1="Protection work for people who feel watched"
      subheading="For a feeling worth taking seriously, whatever turns out to be behind it."
      leadParagraph={`I am ${clientTitle} ${clientName}, and protection is the commonest thing I am asked for in over 13 years of practice. People come to me frightened — broken sleep, a heaviness, a sense of being watched — and that is worth taking seriously whatever turns out to be behind it. What I will not tell you is that I can make you untouchable. There is no such thing, and a practitioner who offers it is describing something they cannot deliver. I will also not tell you that a run of bad luck proves someone is working against you. The first conversation costs nothing, and sometimes the honest outcome of it is that no work is needed at all.`}
      whatsappPreFill={`Hello%20${clientTitle}%20${clientName}%2C%20I%20need%20protection%20from%20spiritual%20attack`}
      whatIsSection={[
        {
          _type: "block",
          _key: "ps-wi-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "ps-wi-s1",
              text: "Protection work is old and it is the commonest thing I am asked for. In the tradition, it is understood as putting something between you and whatever is said to be directed at you, and the form it takes depends on what that is — guarding against the evil eye is a different piece of work from blocking a curse. The first job is working out what is actually going on, which is a conversation rather than a procedure. Some of this work is done once; some of it is a holding measure while something larger is dealt with.",
              marks: [],
            },
          ],
          markDefs: [],
        },
        {
          _type: "block",
          _key: "ps-wi-2",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "ps-wi-s2",
              text: `People also ask for it when nothing is wrong — before travelling, before something that matters, or in a bad stretch after a break-up or an illness. That is a reasonable thing to want and I am happy to do it. I will not tell you it makes you untouchable. There is no such thing, and a practitioner who offers it is describing something they cannot deliver. I will also show you the simple daily practices that go with it, because they cost nothing and they do not require me.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      whoNeedsSection={[
        "You feel watched or followed by something you cannot see",
        "Things keep going wrong in a way that does not feel ordinary to you",
        "Someone has threatened to curse you or send something against you",
        "Your home or your business feels heavy to be in",
        "People around you leave you drained",
        "You are going through a major change and feel exposed",
        "You want protection before something begins, with nothing wrong yet",
        "You want to be told honestly whether any work is needed at all",
      ]}
      processSteps={[
        "Spiritual Reading and Threat Assessment — You contact me and describe the symptoms you are experiencing and any known enemies or sources of spiritual threat. I perform a remote spiritual reading to determine whether you are already under attack, the source of the threat, and the type of protection needed. This reading reveals the exact nature of the spiritual danger you face.",
        "Shield Construction and Ritual Selection — Based on the reading, I select the appropriate ritual — which includes herbal baths, candle shieldings, ancestral wall construction, or mirror spells that reflect attacks back to their sender. I prepare the specific herbs, candles, and materials required for your unique defense. No generic shield covers everything; each protection is built for the specific threat you face.",
        "Protection Ritual Performance — I perform the protection ritual in sacred space, constructing the spiritual barrier around you, your home, or your business. The ritual is performed within 24 to 48 hours of your consultation. The shield is built layer by layer — each layer addressing a different type of attack. For households, I create a perimeter shield that nothing hostile can cross.",
        "Maintenance Guidance and Reinforcement — After the initial protection, I teach you simple daily practices rooted in ancestral healing and herbal medicine to maintain your shield. If the threat level increases or a new enemy emerges, the shield is reinforced. Regular spiritual check-ups are recommended for those living in environments with high spiritual conflict. I remain available to strengthen your defense whenever needed.",
      ]}
      whatToExpect={[
        {
          _type: "block",
          _key: "ps-we-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "ps-we-s1",
              text: `You tell me what has been happening. I do a reading before recommending anything, and sometimes the honest recommendation is that no work is needed. Where it is, the first ritual is usually within a day or two, and in past work the fuller piece has run over a week or two. Those are ranges from experience. I am not going to list the things you will feel afterwards. What people describe varies, including describing nothing, and setting out three signs in advance only teaches you what to report back.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      testimonials={[
        {
          name: "Amina J.",
          location: "United Kingdom",
          quote: `I felt something dark following me everywhere. Bad luck, broken relationships, illness. After ${clientTitle} ${clientName}'s protection spell, I feel like myself again for the first time in years. The darkness is gone.`,
          rating: 5,
        },
        {
          name: "Joseph K.",
          location: "Uganda",
          quote: "My mother-in-law was known for sending spirits against people she hated. After the protection spell, everything she tried bounced back. My family is safe now. The shield has held for over a year.",
          rating: 5,
        },
      ]}
      faqItems={[
        {
          question: "How do I know if I am under spiritual attack?",
          answer: [
            {
              _type: "block",
              _key: "ps-faq1",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ps-faq1-s",
                  text: "What people describe to me is usually some combination of a bad run across several parts of life at once, broken sleep, a heaviness, and a sense of being watched. I am not going to tell you that a pattern proves anything — runs of bad luck are, quite often, runs of bad luck, and a reading is a conversation rather than a test that returns a verdict. If illness is part of what you are describing, start with a doctor.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Can protection spells protect my family and home too?",
          answer: [
            {
              _type: "block",
              _key: "ps-faq2",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ps-faq2-s",
                  text: "Yes — this work is often asked for over a household rather than one person, and that is a normal thing to request. I will describe what I am doing and what it covers. What I will not do is tell you that nothing can cross it.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Is protection different from curse removal?",
          answer: [
            {
              _type: "block",
              _key: "ps-faq3",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ps-faq3-s",
                  text: "Yes. Curse removal eliminates an existing curse that is already affecting you. Protection prevents future attacks from reaching you. If you are already cursed, you need removal first and protection afterward. If you are not yet attacked but feel vulnerable, protection alone is sufficient. I advise you on which approach is needed during the consultation.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Do protection spells need to be renewed?",
          answer: [
            {
              _type: "block",
              _key: "ps-faq4",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ps-faq4-s",
                  text: "Some people ask for it once and never come back; some come back when something changes. I will tell you honestly which I think you need, and that answer is quite often neither. I do not sell a schedule of renewals. If you want to check in, you can, and the conversation is free.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Can someone bypass a protection spell?",
          answer: [
            {
              _type: "block",
              _key: "ps-faq5",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "ps-faq5-s",
                  text: "It might. I would rather say that than give you the usual answer, which is that the work is sound and any failure is down to your fear or your doubt. That answer makes the practitioner right whatever happens and leaves you blaming yourself, and I will not give it to you. If something is not working, tell me, and we will look at it again.",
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
        { title: "Voodoo Spells", href: "/voodoo-spells/" },
      ]}
      conversionCopy={{
        heading: "Tell him what you have been feeling",
        body: `Fear is worth taking seriously whatever is behind it. Five questions here, then ${clientTitle} ${clientName} reads them himself, and the first conversation is free.`,
      }}
    />
  );
}
