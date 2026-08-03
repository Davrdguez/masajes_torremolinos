export interface ZonaPhoto {
  file: string;
  alt: string;
}

export interface ZonaContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  faqIds: string[];
}

export interface Zona {
  slug: string;
  /** Must match an entry in siteConfig.serviceAreas */
  name: string;
  heroPhoto: string;
  /** TODO: swap in client-provided photos for this zone as they arrive; currently reusing generic session photos as a placeholder where no location-specific photo exists yet. */
  photos: ZonaPhoto[];
  relatedBlogSlug?: string;
  es: ZonaContent;
  en: ZonaContent;
}

export const zonas: Zona[] = [
  {
    slug: 'alicante',
    name: 'Alicante',
    heroPhoto: 'ivan-masaje-terapeutico.png',
    photos: [
      { file: 'galeria-masaje-01.webp', alt: 'Sesión de masaje terapéutico a domicilio en Alicante' },
      { file: 'galeria-domicilio-04.webp', alt: 'Iván desplazándose con la camilla a una sesión en Alicante' },
    ],
    relatedBlogSlug: 'masaje-a-domicilio-alicante',
    es: {
      metaTitle: 'Masajista a domicilio en Alicante | Masajes del Tíbet',
      metaDescription:
        'Masajista a domicilio en Alicante. Masaje terapéutico, descontracturante, relajante y deportivo. Sesiones de 60 o 90 minutos con Iván Sánchez, más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masajista a domicilio en Alicante',
      intro:
        'Alicante es el centro de todo el servicio: aquí Iván atiende la mayoría de las sesiones de masaje a domicilio. Ya sea cerca del centro, la playa del Postiguet o cualquier barrio de la ciudad, el masaje terapéutico llega hasta tu casa con camilla profesional, aceites y todo el material necesario para una sesión completa sin desplazarte.',
      faqIds: ['home-service', 'duration', 'pricing', 'booking'],
    },
    en: {
      metaTitle: 'Massage therapist at home in Alicante | Masajes del Tíbet',
      metaDescription:
        'Home massage therapist in Alicante. Therapeutic, deep-tissue, relaxing and sports massage. 60 or 90-minute sessions with Iván Sánchez, over 20 years of experience. Book on WhatsApp.',
      h1: 'Massage therapist at home in Alicante',
      intro:
        "Alicante is where the service is based: it's where Iván carries out most of his home massage sessions. Whether you're near the city centre, Postiguet beach or any neighbourhood in the city, the therapeutic massage comes to your home with a professional table, oils and everything needed for a complete session without you having to travel.",
      faqIds: ['home-service', 'duration', 'pricing', 'booking'],
    },
  },
  {
    slug: 'playa-de-san-juan',
    name: 'Playa de San Juan',
    heroPhoto: 'blog-la-mata-hero.webp',
    photos: [{ file: 'blog-la-mata-hero.webp', alt: 'Sesión completa de masaje terapéutico a domicilio en Playa de San Juan' }],
    relatedBlogSlug: 'masajista-a-domicilio-playa-de-san-juan',
    es: {
      metaTitle: 'Masajista a domicilio en Playa de San Juan | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en Playa de San Juan (Alicante). Sesiones personalizadas de 60 o 90 minutos. Reserva por WhatsApp.',
      h1: 'Masajista a domicilio en Playa de San Juan',
      intro:
        'Playa de San Juan, con sus kilómetros de arena y su paseo marítimo, es una de las zonas donde más solicitan el servicio a domicilio. Iván se desplaza con toda la camilla y el material necesario, así que solo tienes que prepararte un rincón cómodo en casa y dejar que empiece la sesión.',
      faqIds: ['home-service', 'nearby-areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Massage therapist in Playa de San Juan | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in Playa de San Juan (Alicante). Personalised 60 or 90-minute sessions. Book on WhatsApp.',
      h1: 'Massage therapist in Playa de San Juan',
      intro:
        'Playa de San Juan, with its long sandy beach and seafront promenade, is one of the areas that books the home service most. Iván brings the massage table and everything needed, so all you have to do is prepare a comfortable spot at home and let the session begin.',
      faqIds: ['home-service', 'nearby-areas', 'duration', 'booking'],
    },
  },
  {
    slug: 'cabo-de-las-huertas',
    name: 'Cabo de las Huertas',
    heroPhoto: 'blog-guardamar-hero.webp',
    photos: [{ file: 'blog-guardamar-hero.webp', alt: 'Masaje a domicilio junto a una ventana con luz natural en Cabo de las Huertas' }],
    es: {
      metaTitle: 'Masaje a domicilio en Cabo de las Huertas | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en Cabo de las Huertas. Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en Cabo de las Huertas',
      intro:
        'Cabo de las Huertas, conocido por sus calas y su ambiente residencial junto al mar, también forma parte de la zona habitual de trabajo. El servicio funciona igual que en Alicante centro: escribes por WhatsApp, acordáis día y duración, e Iván llega con todo lo necesario para la sesión.',
      faqIds: ['home-service', 'nearby-areas', 'pricing', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in Cabo de las Huertas | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in Cabo de las Huertas. 60 or 90-minute sessions, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in Cabo de las Huertas',
      intro:
        "Cabo de las Huertas, known for its coves and residential seafront setting, is also part of the usual service area. It works exactly like in central Alicante: message on WhatsApp, agree on a day and duration, and Iván arrives with everything needed for the session.",
      faqIds: ['home-service', 'nearby-areas', 'pricing', 'booking'],
    },
  },
  {
    slug: 'albufereta',
    name: 'Albufereta',
    heroPhoto: 'blog-orihuela-costa-hero.webp',
    photos: [{ file: 'blog-orihuela-costa-hero.webp', alt: 'Masaje terapéutico a domicilio en un ambiente relajado en Albufereta' }],
    es: {
      metaTitle: 'Masaje a domicilio en Albufereta | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en Albufereta (Alicante). Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en Albufereta',
      intro:
        'Albufereta, entre el centro de Alicante y la Playa de San Juan, reúne varias urbanizaciones junto al mar, y el servicio a domicilio cubre toda la zona. Si vives en cualquiera de estas urbanizaciones, puedes reservar tu sesión igual que en el resto de Alicante.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in Albufereta | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in Albufereta (Alicante). 60 or 90-minute sessions, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in Albufereta',
      intro:
        'Albufereta, between central Alicante and Playa de San Juan, brings together several seafront urbanisations, and the home service covers the whole area. Wherever you live in these urbanisations, you can book your session the same way as in the rest of Alicante.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
  },
  {
    slug: 'vistahermosa',
    name: 'Vistahermosa',
    heroPhoto: 'blog-la-zenia-hero.webp',
    photos: [{ file: 'blog-la-zenia-hero.webp', alt: 'Persona relajada tras una sesión de masaje en Vistahermosa' }],
    es: {
      metaTitle: 'Masaje a domicilio en Vistahermosa | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en Vistahermosa (Alicante). Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en Vistahermosa',
      intro:
        'Vistahermosa, una de las zonas residenciales más tranquilas de Alicante, es una zona habitual del servicio a domicilio. Tanto si resides todo el año como si estás de paso, puedes reservar una sesión de masaje terapéutico sin moverte de casa.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in Vistahermosa | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in Vistahermosa (Alicante). 60 or 90-minute sessions, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in Vistahermosa',
      intro:
        "Vistahermosa, one of Alicante's quietest residential areas, is a regular area for the home service. Whether you live there year-round or you're just staying nearby, you can book a therapeutic massage session without leaving home.",
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
  },
  {
    slug: 'sant-joan-dalacant',
    name: 'Sant Joan d’Alacant',
    heroPhoto: 'galeria-masaje-01.webp',
    photos: [
      { file: 'galeria-masaje-01.webp', alt: 'Iván realizando un masaje terapéutico a domicilio en Sant Joan d’Alacant' },
      { file: 'ivan-sobre-mi.jpg', alt: 'Iván Sánchez, masajista profesional a domicilio' },
    ],
    relatedBlogSlug: 'masaje-sant-joan-dalacant',
    es: {
      metaTitle: 'Masaje a domicilio en Sant Joan d’Alacant | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en Sant Joan d’Alacant. Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en Sant Joan d’Alacant',
      intro:
        'Sant Joan d’Alacant, con su playa y su zona residencial en expansión, también está dentro de la zona de trabajo habitual. El funcionamiento es el mismo que en el resto de Alicante: escribes por WhatsApp, confirmáis duración y horario, e Iván se desplaza con todo el material para la sesión.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in Sant Joan d’Alacant | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in Sant Joan d’Alacant. 60 or 90-minute sessions, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in Sant Joan d’Alacant',
      intro:
        'Sant Joan d’Alacant, with its beach and its growing residential area, is also within the usual service area. It works the same way as everywhere else in Alicante: message on WhatsApp, confirm the duration and time, and Iván brings everything needed for the session.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
  },
  {
    slug: 'el-campello',
    name: 'El Campello',
    heroPhoto: 'blog-orihuela-costa-hero.webp',
    photos: [{ file: 'blog-orihuela-costa-hero.webp', alt: 'Masaje terapéutico a domicilio en un ambiente relajado en El Campello' }],
    relatedBlogSlug: 'masaje-el-campello',
    es: {
      metaTitle: 'Masaje a domicilio en El Campello | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en El Campello. Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en El Campello',
      intro:
        'El Campello, con su paseo del Muelle y su casco pesquero, es una de las zonas donde Iván se desplaza habitualmente para dar servicio a domicilio. El masaje terapéutico llega hasta tu casa con camilla profesional y todo el material necesario para una sesión completa.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in El Campello | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in El Campello. 60 or 90-minute sessions, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in El Campello',
      intro:
        "El Campello, with its harbour promenade and fishing quarter, is one of the areas where Iván regularly travels to provide the home service. The therapeutic massage comes to your home with a professional table and everything needed for a complete session.",
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
  },
  {
    slug: 'san-vicente-del-raspeig',
    name: 'San Vicente del Raspeig',
    heroPhoto: 'blog-la-zenia-hero.webp',
    photos: [{ file: 'blog-la-zenia-hero.webp', alt: 'Persona relajada tras una sesión de masaje en San Vicente del Raspeig' }],
    relatedBlogSlug: 'masaje-san-vicente-del-raspeig',
    es: {
      metaTitle: 'Masaje a domicilio en San Vicente del Raspeig | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en San Vicente del Raspeig. Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en San Vicente del Raspeig',
      intro:
        'San Vicente del Raspeig, junto al campus de la Universidad de Alicante, es una de las zonas donde más solicitan el servicio a domicilio. Iván se desplaza con toda la camilla y el material necesario, así que solo tienes que prepararte un rincón cómodo en casa y dejar que empiece la sesión.',
      faqIds: ['home-service', 'nearby-areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Massage therapist in San Vicente del Raspeig | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in San Vicente del Raspeig. Personalised 60 or 90-minute sessions. Book on WhatsApp.',
      h1: 'Massage therapist in San Vicente del Raspeig',
      intro:
        'San Vicente del Raspeig, next to the University of Alicante campus, is one of the areas that books the home service most. Iván brings the massage table and everything needed, so all you have to do is prepare a comfortable spot at home and let the session begin.',
      faqIds: ['home-service', 'nearby-areas', 'duration', 'booking'],
    },
  },
  {
    slug: 'mutxamel',
    name: 'Mutxamel',
    heroPhoto: 'galeria-domicilio-04.webp',
    photos: [
      { file: 'galeria-domicilio-04.webp', alt: 'Iván desplazándose con la camilla a una sesión a domicilio en Mutxamel' },
      { file: 'ivan-uniforme.webp', alt: 'Iván Sánchez, masajista profesional de Masajes del Tíbet' },
    ],
    es: {
      metaTitle: 'Masaje a domicilio en Mutxamel | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en Mutxamel. Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en Mutxamel',
      intro:
        'Mutxamel, municipio residencial muy próximo a Alicante capital, forma parte de la zona de servicio. Si tu zona no aparece en el resto de localidades listadas, consúltame igualmente: es habitual desplazarse también a las urbanizaciones cercanas.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in Mutxamel | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in Mutxamel. 60 or 90-minute sessions, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in Mutxamel',
      intro:
        "Mutxamel, a residential municipality very close to Alicante city, is part of the service area. If your area isn't listed among the other towns, just ask anyway — it's common to travel to nearby urbanisations too.",
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
  },
  {
    slug: 'urbanova',
    name: 'Urbanova',
    heroPhoto: 'ivan-masaje-terapeutico.png',
    photos: [
      { file: 'ivan-masaje-terapeutico.png', alt: 'Iván realizando un masaje terapéutico a domicilio en Urbanova' },
      { file: 'galeria-masaje-01.webp', alt: 'Sesión de masaje terapéutico a domicilio en Urbanova' },
    ],
    es: {
      metaTitle: 'Masaje a domicilio en Urbanova | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en Urbanova (Alicante). Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en Urbanova',
      intro:
        'Urbanova, junto a la playa y al aeropuerto de Alicante-Elche, es una zona residencial que también forma parte del área de servicio. Si tu zona no aparece en el resto de localidades listadas, consúltame igualmente: es habitual desplazarse también a las urbanizaciones cercanas.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in Urbanova | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in Urbanova (Alicante). 60 or 90-minute sessions, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in Urbanova',
      intro:
        "Urbanova, next to the beach and Alicante-Elche airport, is a residential area that is also part of the service area. If your area isn't listed among the other towns, just ask anyway — it's common to travel to nearby urbanisations too.",
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
  },
];
