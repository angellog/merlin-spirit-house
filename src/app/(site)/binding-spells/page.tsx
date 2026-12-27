import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const CLIENT_NAME = process.env.NEXT_PUBLIC_CLIENT_NAME ?? "";
const CLIENT_TITLE = process.env.NEXT_PUBLIC_CLIENT_TITLE ?? "";

export function generateMetadata(): Metadata {
  return {
    title: "Binding spells, and the consent question",
    description:
      `Why binding work is the most requested and the most often redirected, and what ${CLIENT_TITLE} ${CLIENT_NAME} will and will not take on. The first conversation is free.`,
    keywords: [
      "binding spells that work",
      "bind a lover spell",
      "commitment binding spell",
      "faithfulness spell",
      "tie someone to you spell",
      "relationship binding ritual",
    ],
    alternates: { canonical: "/binding-spells/" },
  };
}

export default function BindingSpellsPage() {
  const clientName = CLIENT_NAME;
  const clientTitle = CLIENT_TITLE;

  return (
    <ServicePageTemplate
      title="Binding Spells"
      heroImage="/images/hero/ritual-altar.jpg"
      seoH1="Binding spells, and the question of consent"
      subheading="Asked for most often, and redirected from most often. Here is why."
      leadParagraph={`I am ${clientTitle} ${clientName}, and I have practised binding work for over 13 years. It is among the oldest spiritual practices there is: the Greeks called it katadesmos and carved it into lead tablets, and in West African Vodun it is knot magic, where the tying of a cord stands for the securing of a bond. I was taught both. What I should say plainly, before you read any further, is what I do not do. I do not take on work meant to hold a person who has decided to leave, and I do not take on work aimed at someone who has not been told about it. If that is what you are looking for, you will find it elsewhere, and I would rather tell you now than after you have paid.`}
      whatsappPreFill={`Hello%20${clientTitle}%20${clientName}%2C%20I%20need%20a%20binding%20spell%20to%20secure%20my%20relationship`}
      whatIsSection={[
        {
          _type: "block",
          _key: "bs-wi-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "bs-wi-s1",
              text: "Binding spells are ancient spiritual rituals designed to tie, secure, lock, or hold something in place. The Greek tradition called them katadesmos — inscribed tablets used to bind a person, a contract, or an outcome. The Roman equivalent was the defixio, the fixing-down spell that pinned a spiritual bond so it could not be undone. In West African Vodun, binding takes the form of cord-tying and knot magic — the physical act of tying knots during ritual becomes the spiritual act of locking a bond in place. Each knot represents a layer of binding energy, and once tied, the bond is held fast by ancestral authority. African ancestral binding ceremonies also invoke the spirits of the lineage to witness and enforce the tie, making the binding a covenant witnessed by the dead and upheld by the living. Binding, in this tradition, is about securing rather than harming. It needs saying clearly, though, what that does and does not mean here: I do not do work aimed at holding a particular person in place against their wishes. Where someone has already decided to go, that is their decision, and no ritual of mine is going to override it. What I am asked for far more often, and what I do take on, is work on a bond both people still want and on whatever is pulling at it from outside.",
              marks: [],
            },
          ],
          markDefs: [],
        },
        {
          _type: "block",
          _key: "bs-wi-2",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "bs-wi-s2",
              text: `When I perform a binding spell, the work begins with a spiritual reading to determine the exact nature of the bond and the forces threatening to break it. I do not cast a generic binding — every situation requires a specific type of tie. A lover-binding uses different herbs, prayers, and ritual elements than an enemy-binding or a business-binding. In the West African Vodun knot magic tradition, I select the cord material — certain fibers carry specific spiritual properties — and I tie the knots at precise ritual moments, invoking the ancestral spirits with each one. The defixio tradition influences my work as well: I inscribe the binding intention onto sacred materials that anchor the spell in the physical and spiritual realms simultaneously. The work is structured rather than improvised, and I have been doing it for over thirteen years. I am not going to describe the results as consistent, because they are not, and any practitioner who says otherwise is describing a sales record rather than a practice.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      whoNeedsSection={[
        "Your partner has pulled away and you do not know why",
        "Something outside the relationship is pulling at it and you can feel it",
        "You and your partner both want this to hold and it is not holding",
        "A commitment that matters to you — personal or in business — is wavering",
        "You want the bond marked and secured rather than left to drift",
        "You are being pushed to decide something before you are ready",
        "You want to talk it through with someone before spending anything",
        "You are not sure this is the right work, and want an honest answer",
      ]}
      processSteps={[
        "Contact and Spiritual Assessment — You reach out to me via WhatsApp and describe your situation in full detail — the person you want to bind, the nature of the relationship, and the threats to the bond. I perform a spiritual reading to assess the strength of the existing connection, the forces working against it, and whether a binding spell is the right approach. I tell you honestly what is achievable and what to expect.",
        "Consultation and Ritual Design — Based on the reading, I design the specific binding ritual for your situation. I select the cord materials, knot patterns, herbs, candle colors, and ancestral prayers that correspond to your unique bond. I determine whether the binding requires knot magic in the West African Vodun tradition, a katadesmos-style inscription, or an ancestral binding ceremony — or a combination of all three. Every element is chosen with precision.",
        "Binding Ritual Performance — I perform the binding ritual in sacred space, tying the spiritual knots that hold your bond in place. Each knot is tied with an invocation to the ancestral spirits, calling them to witness and enforce the binding. The ritual is performed as I was taught to and the weight of decades of proven practice. You do not need to be physically present — spiritual work transcends distance. The binding takes hold as the knots are tied and the ancestral covenant is sealed.",
        "Results Secured and Follow-Up — After the ritual, I monitor the spiritual progress through follow-up readings. I confirm that the binding has taken hold and that the energy is holding as intended. If reinforcement is needed, I perform it. You receive clear guidance on what signs to watch for and when to expect the full manifestation of the binding. I remain available until the work is complete and the bond is secured.",
      ]}
      whatToExpect={[
        {
          _type: "block",
          _key: "bs-we-1",
          style: "normal",
          children: [
            {
              _type: "span",
              _key: "bs-we-s1",
              text: `You usually hear back the same day. The first conversation is about what has happened and what you are hoping for, and it is free. It is also where I will tell you if what you are describing is something I do not take on. If we go ahead, the ritual is normally performed within a day or two. I am not going to tell you what your partner will do. I do not know, and describing their future behaviour to you — more attentive, less distracted — would be inventing something I have no way of seeing. What I will tell you is what I did and when, and I will keep answering your questions afterwards for as long as you have them.`,
              marks: [],
            },
          ],
          markDefs: [],
        },
      ]}
      testimonials={[
        {
          name: "Dorcas A.",
          location: "Nigeria",
          quote: `My husband was spending more and more time away from home. I knew someone was pulling him. After ${clientTitle} ${clientName}'s binding spell, he stopped going out, became more loving than he had been in years, and the other woman disappeared from his life. The bond is strong again.`,
          rating: 5,
        },
        {
          name: "Samuel R.",
          location: "Tanzania",
          quote: "A business partner was about to break our agreement and side with a competitor. I contacted Prof. Ndaula for a binding spell. Within one week, my partner recommitted fully and the deal went through. The binding held and so did our partnership.",
          rating: 5,
        },
      ]}
      faqItems={[
        {
          question: "Do binding spells really work?",
          answer: [
            {
              _type: "block",
              _key: "bs-faq1",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "bs-faq1-s",
                  text: "Binding is certainly old and well documented — the Greek katadesmos tablets are in museums, and the knot traditions of West African Vodun have been practised for centuries. That is a historical fact, and it is a different question from whether it works. On that, I can tell you what I have practised for thirteen years and what people have told me afterwards. I cannot tell you it is verifiable, because it is not, and I would be lying if I said the results were consistent.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Is a binding spell the same as a love spell?",
          answer: [
            {
              _type: "block",
              _key: "bs-faq2",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "bs-faq2-s",
                  text: "No. A love spell draws love toward you — it attracts, awakens, or rekindles romantic feelings. A binding spell secures what is already there — it locks loyalty in place, prevents a bond from breaking, and holds a commitment so it cannot drift. Love spells open the door; binding spells lock it shut. Many clients benefit from both — a love spell to draw the person and a binding spell to keep them. I advise you on which approach your situation requires during the consultation.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Can a binding spell make someone stay who wants to leave?",
          answer: [
            {
              _type: "block",
              _key: "bs-faq3",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "bs-faq3-s",
                  text: "Then they leave, and nothing I do should stop them. I want to be straightforward about that rather than leave you hoping. It is a hard thing to hear when you are the one being left, and it is the reason the first conversation is free: so that you can say the whole of it to someone before deciding whether to spend anything. Sometimes what comes out of that conversation is work on your own footing rather than on them.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "How long does a binding spell last?",
          answer: [
            {
              _type: "block",
              _key: "bs-faq4",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "bs-faq4-s",
                  text: "I have no honest way to answer that in years or months, so I will not give you a number. Anyone who tells you a binding holds permanently is telling you something they cannot know. What I will say is that I do not operate a schedule of reinforcements, and I will not tell you a new rival has appeared in order to sell you another ritual. If you want to talk again, that conversation is free.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
        {
          question: "Is binding someone against their will ethical?",
          answer: [
            {
              _type: "block",
              _key: "bs-faq5",
              style: "normal",
              children: [
                {
                  _type: "span",
                  _key: "bs-faq5-s",
                  text: "It is a fair question and it deserves a straight answer rather than a reassuring one. In the tradition, binding is understood as preserving something that exists rather than compelling someone. That is the frame I work in. But the honest position is this: I will not take on work whose purpose is to make a particular person stay, act, or feel something against their own will, and if that is what is being asked for I will say no rather than reframe it as preservation. If you are not sure which of those describes your situation, say it plainly in the first conversation. That is what it is for.",
                  marks: [],
                },
              ],
              markDefs: [],
            },
          ],
        },
      ]}
      relatedServices={[
        { title: "Love Spells", href: "/love-spells/" },
        { title: "Protection Spells", href: "/protection-spells/" },
      ]}
      conversionCopy={{
        heading: "Before anything is bound, a conversation",
        body: `This is the work people ask for most often and get redirected from most often, because it is usually really about their own position. Tell ${clientTitle} ${clientName} what is happening and he will say plainly which it is. The first conversation is free.`,
      }}
    />
  );
}
