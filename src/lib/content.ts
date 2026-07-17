export const FAQS = [
  {
    question: "How does the AI Shade Finder work?",
    answer:
      "Our Shade Finder analyzes the average tone and undertone of a sampled region of your selfie entirely on your device — no image is ever uploaded to a server. It then matches you to the closest shade in our 24-shade range with a confidence score.",
  },
  {
    question: "Are your products cruelty-free and vegan?",
    answer:
      "All LUMIÈRE products are 100% cruelty-free and never tested on animals. The majority of our formulas are vegan; any exceptions are clearly labelled on the product page.",
  },
  {
    question: "What is your shipping policy?",
    answer:
      "We offer complimentary carbon-neutral shipping on all orders over $75. Standard delivery arrives in 2–4 business days, with express and overnight options at checkout.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer free returns within 30 days of delivery, even on opened products. If a formula isn't right for you, our concierge will help you find one that is.",
  },
  {
    question: "How do I earn and redeem rewards points?",
    answer:
      "Join LUMIÈRE Rewards to earn 1 point per $1 spent, plus bonuses for reviews, referrals, and birthdays. Redeem points for discounts, deluxe minis, and exclusive products as you rise from Bronze to Diamond.",
  },
  {
    question: "Can I speak to a beauty advisor?",
    answer:
      "Absolutely. Our AI Beauty Concierge is available on every page, day or night, for personalized routines, shade matching, and ingredient guidance. For complex needs, it can connect you to a human artist.",
  },
];

export const POLICIES: Record<
  string,
  {
    title: string;
    eyebrow: string;
    sections: { heading: string; body: string }[];
  }
> = {
  privacy: {
    title: "Privacy Policy",
    eyebrow: "Your trust",
    sections: [
      {
        heading: "What we collect",
        body: "We collect only the information necessary to fulfil your orders and personalize your experience — your name, contact details, and order history. Shade Finder analysis runs entirely on your device and is never transmitted or stored.",
      },
      {
        heading: "How we use it",
        body: "Your data is used to process orders, provide support, and — with your consent — send you tailored recommendations and offers. We never sell your personal information.",
      },
      {
        heading: "Your rights",
        body: "You may access, correct, or delete your data at any time from your account settings, or by contacting our concierge. We honor all applicable privacy regulations including GDPR and CCPA.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    eyebrow: "The details",
    sections: [
      {
        heading: "Use of the site",
        body: "By accessing LUMIÈRE you agree to use the site lawfully and respectfully. All content, imagery, and formulations are the intellectual property of the house.",
      },
      {
        heading: "Orders & pricing",
        body: "All prices are listed in USD and are subject to change. We reserve the right to refuse or cancel orders in cases of pricing errors or suspected fraud.",
      },
      {
        heading: "Limitation of liability",
        body: "Products are cosmetic and provided as-is. Always patch-test and review the ingredient list. Consult a professional for specific skin concerns.",
      },
    ],
  },
  accessibility: {
    title: "Accessibility Statement",
    eyebrow: "For everyone",
    sections: [
      {
        heading: "Our commitment",
        body: "LUMIÈRE is committed to WCAG 2.2 AA. We design with semantic HTML, full keyboard navigation, ARIA labelling, visible focus states, and respect for reduced-motion preferences.",
      },
      {
        heading: "Ongoing work",
        body: "Accessibility is a continuous practice. We audit regularly and welcome feedback so every client can shop with ease and dignity.",
      },
      {
        heading: "Contact us",
        body: "If you encounter any barrier, please reach our concierge and we will resolve it as a priority.",
      },
    ],
  },
};
