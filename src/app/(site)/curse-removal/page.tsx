import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const CLIENT_NAME = process.env.NEXT_PUBLIC_CLIENT_NAME ?? "";
const CLIENT_TITLE = process.env.NEXT_PUBLIC_CLIENT_TITLE ?? "";

export function generateMetadata(): Metadata {
  return {
    title: "Curse removal, without the diagnosis",
    description:
      `Nobody can tell you from a message whether you are cursed. What ${CLIENT_TITLE} ${CLIENT_NAME} can do is say honestly whether this is work that fits. The first conversation is free.`,
    keywords: [
      "curse removal",
      "hex breaking",
      "generational curse",
      "break a curse",
      "curse cleanser",
    ],
    alternates: { canonical: "/curse-removal/" },
  };
}

export default function CurseRemovalPage() {
  const clientName = CLIENT_NAME;
  const clientTitle = CLIENT_TITLE;

  return (
    <ServicePageTemplate
      title="Curse Removal"
      heroImage="/images/services/curse-removal.jpg"
      seoH1="Curse removal, and why nobody can diagnose you"
      subheading="No one can know from a few lines. That is the honest answer."
      leadParagraph={`I am ${clientTitle} ${clientName}, and for over 13 years people have come to me believing something has been put on them. That belief usually arrives after a long run of things going wrong at once, and the fear in it is real whatever is behind it. Here is the part most pages like this leave out: I cannot tell from a message whether you are cursed, and neither can anyone else. A bad run has many explanations and most of them are ordinary. The first conversation is free precisely so that you can describe the whole of it to someone before deciding whether to spend anything — and so that I can tell you, as I often do, that I do not think there is work here for me.`}
      whatsappPreFill={`Hello%20${clientTitle}%20${clientName}%2C%20I%20think%20I%20am%20cursed%20and%20need%20help`}
      whatIsSection={[
        {
          _type: "block",
          _key: "cr-wi-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "cr-wi-s1",
              text: "In the tradition I was taught, a curse is harm deliberately directed at someone by a person with the knowledge to do it. Some are described as recent and aimed at one person; others are described as running in a family across generations. I want to be straight with you about what I can and cannot know. People come to me frightened, often after a long run of things going wrong at once, and that fear is real whatever is behind it. What I cannot do is tell you from a message that you are cursed. Nobody can. Anyone who tells you otherwise before they have spoken to you properly is either guessing or selling. A long run of bad luck has many explanations, and most of them are not this.",
              marks: [],
            },
          ],
          markDefs: [],
        },
        {
          _type: "block",
          _key: "cr-wi-2",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "cr-wi-s2",
              text: "The work is shaped by what the reading suggests. Some of it is fire ritual, some herbal cleansing, some ancestral work. Where the pattern is described as running in a family it is usually done in stages rather than in one sitting. I am not going to tell you how it will end. I do not know. What people have described afterwards varies, and some have described nothing at all.",
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      whoNeedsSection={[
        "Your family has seen the same kind of loss repeat across generations",
        "Someone has told you they cursed you, and things went badly afterwards",
        "Several parts of your life went wrong at once and you cannot account for it",
        "You have nightmares of being attacked, choked, or pursued",
        "You carry a heaviness that does not lift however the day goes",
        "Your relationships keep ending the same way",
        "Another practitioner told you there was a curse and then asked for more money",
        "You want someone to tell you honestly whether this is what it is",
      ]}
      processSteps={[
        "Comprehensive Curse Reading and Mapping — You contact me and describe your symptoms and any information you have about who might have cursed you. I perform a deep spiritual reading to determine the nature of the curse, its source, how long it has been in place, and whether it is a single curse or a layered attack. Some curses are straightforward — a single hex placed by a jealous rival. Others are complex — a network of spiritual bindings placed over years by multiple enemies. The reading reveals all of this before any work begins.",
        "Removal Protocol Design — Based on the reading, I design a removal protocol tailored to the specific curse. I determine which rituals are needed: fire rituals for burning away spiritual attachments, herbal cleansings for purifying the body and spirit, ancestral intervention for overriding the curse at its source, or a combination. For generational curses, I map out the layer-by-layer approach required to settle the accumulated spiritual debt. Each ritual is planned with precision.",
        "Layer-by-Layer Curse Removal — I perform the removal rituals in sequence, each one stripping away a layer of the spiritual bondage. Between sessions, I monitor your progress through follow-up readings to confirm each layer has been fully removed before proceeding to the next. Where the work is done in stages, each stage is finished before the next begins; that is how the tradition sets it out, not a warning about what happens otherwise. For simple recent curses, a single session suffices. For layered or generational curses, multiple sessions over two to four weeks are required.",
        "Sealing and Protection Installation — When the final layer of the curse is removed, The last stage is a sealing ritual, and protection work is usually offered after it as a separate piece. I will show you the simple daily practices that go with it, which cost nothing and do not need me. What I will not do is tell you a follow-up reading confirms anything is completely gone. A reading is not a test with a result, and treating it as one is how people end up paying for reassurance indefinitely.",
      ]}
      whatToExpect={[
        {
          _type: "block",
          _key: "cr-we-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "cr-we-s1",
              text: `You tell me what has been happening and for how long. I do a reading, usually within a day, and I tell you what I see — which sometimes is that I do not think this is a curse, and that there is nothing here for me to remove. That conversation is free, and it ends there as often as it goes on. If we do go on, the first cleansing is usually within a couple of days, and where the work is done in stages it has in the past run over two to four weeks. Those are ranges from previous work, not promises. I will not tell you what you will feel. I will tell you what I did, and I will tell you if I think it has not worked.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      testimonials={[
        {
          name: "Janet M.",
          location: "South Africa",
          quote: `Three generations of women in my family could never keep a husband. After ${clientTitle} ${clientName} broke the generational curse, I met someone genuine and we have been happily married for two years. The cycle is finally broken.`,
          rating: 5,
        },
        {
          name: "Robert C.",
          location: "United Kingdom",
          quote: "My ex told me she had cursed me and laughed about it. Within months, everything fell apart — my job, my health, my relationships. After the curse removal, my life turned around so fast it made my head spin. I am free now.",
          rating: 5,
        },
      ]}
      faqItems={[
        {
          question: "How do I know if I am cursed?",
          answer: [
            {
              _type: "block",
              _key: "cr-faq1",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "cr-faq1-s",
                  text: "People who come to me about this usually describe some of the same things: several parts of life going wrong at once, broken sleep or recurring bad dreams, a heaviness they cannot shake, and a feeling that something is working against them. None of that is proof of anything, and I will not pretend it is. Every one of those has ordinary explanations, and a reading is a conversation, not a test with a result. If what you are describing is mainly physical, see a doctor first — that is not me being cautious, it is me telling you where the better help is.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Can a curse be passed down through generations?",
          answer: [
            {
              _type: "block",
              _key: "cr-faq2",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "cr-faq2-s",
                  text: "It is one of the commonest things people ask me about: a pattern they can trace back through a family, where the same kind of loss seems to repeat. In the tradition it is understood as something placed on an ancestor and carried down. Families also repeat themselves for reasons that have nothing to do with the spirit world, and I would be doing you no favours by ignoring that. It is a good thing to bring to a first conversation precisely because there is time to look at it properly before anyone pays anything.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "What happens after a curse is removed?",
          answer: [
            {
              _type: "block",
              _key: "cr-faq3",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "cr-faq3-s",
                  text: "Honestly, it varies, and I am not going to flatten that into a promise. Some people describe feeling lighter quite quickly. Some describe nothing for a while. Some describe nothing at all, and I would rather you heard that here than discovered it later. Protection work is usually done afterwards and is a separate piece of work. It is offered, not assumed.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Can the person who cursed me just curse me again?",
          answer: [
            {
              _type: "block",
              _key: "cr-faq4",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "cr-faq4-s",
                  text: "In the tradition, yes, which is why protection work usually follows. I will not tell you it makes you permanently immune to anything — that is not a claim I can stand behind. I do not do work aimed at sending harm back to a person, whatever they are said to have done. If that is what you are looking for, I am not the right practitioner, and I would rather say so now than take your money first.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Why could other healers not remove my curse?",
          answer: [
            {
              _type: "block",
              _key: "cr-faq5",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "cr-faq5-s",
                  text: "There are a few honest answers. One is that the reading was rushed and missed something. One is that the work was not suited to what was actually going on. And one, which you will not often see written on a page like this, is that there was nothing there to remove and the problem was always something else. I take time over the first reading for that reason. It still does not make me right every time.",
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
        { title: "Traditional Healing", href: "/traditional-healing/" },
      ]}
      conversionCopy={{
        heading: "Nobody can tell you from a message",
        body: `No one can know from a few lines whether you are cursed, and anyone who says otherwise is selling. Tell ${clientTitle} ${clientName} what has been happening and he will say honestly whether this is work he can help with. The first conversation is free.`,
      }}
    />
  );
}
