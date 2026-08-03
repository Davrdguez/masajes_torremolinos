// English translations for the /en/ homepage, mirroring the shape of config/site.ts content.

export const enNav = {
  aboutMe: 'About me',
  service: 'Treatment',
  pricing: 'Prices',
  areas: 'Areas',
  reviews: 'Reviews',
  bookButton: 'Book now',
  topbarAvailability: 'Every day · 9am–10pm',
} as const;

export const enHero = {
  eyebrow: 'Home massages in Alicante · Over 20 years of experience',
  h1: 'Massage therapist at home in Alicante',
  subtitle:
    'Enjoy a professional massage in the comfort of your home, with a treatment fully tailored to your needs. Over 20 years of experience.',
  whatsappCta: 'Book on WhatsApp',
  phoneCta: 'or call',
  stat1Label: 'years of experience',
  stat2Label: 'Google reviews',
  stat3Label: 'home visits',
} as const;

export const enReviews = {
  eyebrow: 'Google reviews',
  heading: 'Trust is earned, one session at a time.',
  googleLabel: 'Google reviews',
  ctaLink: 'See all reviews on Google Maps',
} as const;

export const enAbout = {
  eyebrow: 'About me',
  heading: "Hi, I'm Iván Sánchez.",
  paragraphs: [
    'Masajes del Tíbet is a professional home massage service in Alicante with over 20 years of experience, specialising in therapeutic, deep-tissue, relaxing and sports massage.',
    'A personalised service to relieve muscle knots, back pain, neck tension, stress and muscle overload, adapting every session to each client’s needs.',
    'I bring a professional massage table, quality oils and all the equipment needed to your home in Alicante and nearby areas, for a comfortable, professional, top-quality experience.',
  ],
  bullets: [
    'Personalised initial assessment',
    'Over 20 years of experience',
    'Professional oils and equipment',
    'Discreet and confidential service',
  ],
  cta: 'Ask about my case',
  captionRole: 'Professional massage therapist · Tibet Method®',
} as const;

export const enService = {
  eyebrow: 'Treatment',
  heading: 'Therapeutic Massage',
  subheading: "Masajes del Tíbet's exclusive method",
  paragraph1:
    "Everyone is different. That's why every massage is adapted to your needs, combining different techniques to offer a fully personalised treatment.",
  paragraph2:
    "A massage designed to relieve built-up tension, improve your wellbeing and help you switch off from daily life, always with close, professional care. Also known as a deep-tissue massage, it's ideal for easing muscle knots and tension.",
  minutesLabel: 'minutes',
  ctaPrimary: 'Book on WhatsApp',
  ctaSecondary: 'See prices',
} as const;

export const enPricing = {
  eyebrow: 'Clear pricing',
  heading: 'Choose your duration.',
  copy: 'A personal session, tailored to your needs. The price is always confirmed before booking.',
  label: 'Therapeutic Massage',
  minutesLabel: 'minutes',
  card60Description: 'Perfect for a first session or to focus on your most recent tension.',
  card90Description: 'The most complete treatment, unhurried, for deep, thorough work.',
  travelNote: 'Travel included within Alicante city. Ask about other areas.',
  badge: 'Most complete',
  cta: 'Book now',
  helpTitle: 'Not sure which to choose?',
  helpText: "Tell us what you need and we'll help you choose the right duration.",
  helpCta: 'Ask on WhatsApp',
} as const;

export const enBenefits = {
  eyebrow: 'Why choose us',
  heading: 'Why choose Masajes del Tíbet?',
  items: [
    {
      icon: 'sparkles',
      title: 'Fully personalised care',
      description: 'Every session is adapted to your needs to give you a unique treatment.',
    },
    {
      icon: 'star',
      title: 'Over 20 years of experience',
      description: 'An extensive career dedicated to wellbeing and professional massage.',
    },
    {
      icon: 'home',
      title: 'Exclusive at-home service',
      description: 'Enjoy a quality massage without having to travel.',
    },
    {
      icon: 'shield',
      title: 'Professional equipment',
      description: 'Massage table, natural oils and everything needed, so all you have to do is relax.',
    },
    {
      icon: 'message',
      title: 'Quick booking',
      description: 'Contact us on WhatsApp and book your appointment in minutes.',
    },
  ],
} as const;

export const enAreas = {
  eyebrow: 'Areas I cover',
  heading: 'Home massages in Alicante with over 20 years of experience',
  paragraph:
    'I offer home massages in Playa de San Juan, San Vicente del Raspeig and El Campello, as well as the rest of Alicante and the surrounding area. Iván brings the massage table, oils and all the equipment needed. Just prepare a comfortable space and let your session begin.',
  note: "If your area isn't listed, just ask — no obligation.",
  cta: 'Ask about my area',
  boxHeading: 'Everything set up for you',
  boxItems: [
    'Professional massage table',
    'High-quality oils',
    'Linens and session equipment',
    'Assessment before we begin',
  ],
  boxNote: 'For areas outside the usual zone, check availability and travel costs before booking.',
} as const;

export const enHowItWorks = {
  eyebrow: 'How it works',
  heading: 'Taking care of you, with no travel required.',
  paragraph:
    'A simple booking process and completely personal care. You choose the time; we bring the treatment to your home.',
  steps: [
    {
      icon: 'message',
      title: 'Tell us what you need',
      description: "Message us on WhatsApp, letting us know your area and what you'd like to treat.",
    },
    {
      icon: 'calendar',
      title: 'Confirm your appointment',
      description: 'We agree on duration, time, address and price before booking.',
    },
    {
      icon: 'home',
      title: 'Relax at home',
      description: 'Iván brings the massage table, oils and everything needed to set up the session.',
    },
  ],
} as const;

export const enGallery = {
  eyebrow: 'Real sessions',
  heading: 'This is what a home massage with Masajes del Tíbet looks like.',
  paragraph:
    'Every therapeutic massage session takes place in your own home, in Alicante, Playa de San Juan, San Vicente del Raspeig, El Campello and Sant Joan d’Alacant. Iván brings a professional massage table, natural oils and everything needed, so all you have to do is relax.',
  cta: 'Book on WhatsApp',
} as const;

export const enFaqs = [
  {
    id: 'home-service',
    question: 'Is the massage done at my home?',
    answer:
      'Yes. Iván brings a massage table, natural oils and everything needed to set up a professional session at your home.',
  },
  {
    id: 'duration',
    question: 'How long should my session be?',
    answer:
      "The therapeutic massage is available in 60 or 90-minute sessions. For a first session, or to focus on recent tension, 60 minutes is usually enough. If you'd prefer a more complete, unhurried treatment, choose 90 minutes.",
  },
  {
    id: 'method',
    question: 'What does the Tibet Method involve?',
    answer:
      "It's Masajes del Tíbet's exclusive therapeutic massage, combining different techniques adapted to each person, designed to relieve built-up tension, improve your wellbeing and help you switch off from daily life.",
  },
  {
    id: 'areas',
    question: 'Which areas do you cover?',
    answer:
      "The service covers Alicante, Playa de San Juan, Cabo de las Huertas, Albufereta, Vistahermosa, Sant Joan d’Alacant, El Campello, San Vicente del Raspeig, Mutxamel and Urbanova. If your area isn't listed, just ask — no obligation.",
  },
  {
    id: 'booking',
    question: 'How do I book?',
    answer:
      "Message us on WhatsApp with your area, your preferred day and the session length you'd like. You'll get a personal reply with availability.",
  },
  {
    id: 'pricing',
    question: 'How much does a home massage in Alicante cost?',
    answer: 'The therapeutic massage costs €60 for 60 minutes or €80 for 90 minutes. Travel is included within Alicante city; for other areas, ask about the travel fee before booking. The price is always confirmed before booking.',
  },
  {
    id: 'contraindications',
    question: 'Are there any contraindications?',
    answer:
      "If you're pregnant, have a recent injury, a fever or a diagnosed medical condition, please mention it before booking. Massage is not a substitute for advice from a healthcare professional.",
  },
  {
    id: 'deep-tissue',
    question: 'Is this a deep-tissue massage?',
    answer:
      'Yes. The Masajes del Tíbet therapeutic massage includes deep-tissue work to ease muscle knots and tension, combined with other techniques depending on what you need in each session.',
  },
  {
    id: 'nearby-areas',
    question: 'Do you work in Playa de San Juan, San Vicente or El Campello?',
    answer:
      'Yes, I offer home massages in Playa de San Juan, San Vicente del Raspeig and El Campello, as well as Alicante, Cabo de las Huertas, Albufereta, Vistahermosa, Sant Joan d’Alacant, Mutxamel and Urbanova.',
  },
] as const;

export const enFaqSection = {
  eyebrow: 'Frequently asked questions',
  heading: 'Before your first session.',
  paragraph: 'We answer the most common questions so you can book with all the information you need.',
  ctaLink: 'Ask another question',
} as const;

export const enFinalCta = {
  eyebrow: 'Treat yourself to a moment of wellbeing',
  heading: 'Book your home massage.',
  paragraph: 'Quick, comfortable, and without leaving home. Message us on WhatsApp and Iván will help you choose the right duration for you.',
  whatsappCta: 'Book on WhatsApp',
} as const;

export const enFooter = {
  tagline: 'Professional at-home therapeutic massage in Alicante and the surrounding area.',
  linksHeading: 'Links',
  contactHeading: 'Contact',
  copyright: 'All rights reserved.',
  legalLink: 'Legal notice',
  privacyLink: 'Privacy',
  cookiesLink: 'Cookies',
} as const;

export const enNavItems = [
  { label: 'About me', href: '/en/#sobre-mi' },
  { label: 'Treatment', href: '/en/#servicio' },
  { label: 'Prices', href: '/en/#tarifas' },
  { label: 'Areas', href: '/en/#zonas' },
  { label: 'Reviews', href: '/en/#resenas' },
] as const;
