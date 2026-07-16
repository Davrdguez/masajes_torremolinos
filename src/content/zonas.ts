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
    slug: 'torrevieja',
    name: 'Torrevieja',
    heroPhoto: 'ivan-masaje-terapeutico.png',
    photos: [
      { file: 'galeria-masaje-01.webp', alt: 'Sesión de masaje terapéutico a domicilio en Torrevieja' },
      { file: 'galeria-domicilio-04.webp', alt: 'Iván desplazándose con la camilla a una sesión en Torrevieja' },
    ],
    relatedBlogSlug: 'masaje-a-domicilio-torrevieja',
    es: {
      metaTitle: 'Masaje a domicilio en Torrevieja | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en Torrevieja. Sesiones de 60 o 90 minutos con Iván Sánchez, más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en Torrevieja',
      intro:
        'Torrevieja es el centro de todo el servicio: aquí vive y trabaja Iván, y es donde se realizan la mayoría de las sesiones. Ya sea cerca del centro, del paseo marítimo o de las lagunas, el masaje terapéutico llega hasta tu casa con camilla profesional, aceites y todo el material necesario para una sesión completa sin desplazarte.',
      faqIds: ['home-service', 'duration', 'pricing', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in Torrevieja | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in Torrevieja. 60 or 90-minute sessions with Iván Sánchez, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in Torrevieja',
      intro:
        "Torrevieja is where the service is based: it's where Iván lives and works, and where most sessions take place. Whether you're near the town centre, the seafront promenade or the lagoons, the therapeutic massage comes to your home with a professional table, oils and everything needed for a complete session without you having to travel.",
      faqIds: ['home-service', 'duration', 'pricing', 'booking'],
    },
  },
  {
    slug: 'la-mata',
    name: 'La Mata',
    heroPhoto: 'blog-la-mata-hero.webp',
    photos: [{ file: 'blog-la-mata-hero.webp', alt: 'Sesión completa de masaje terapéutico a domicilio en La Mata' }],
    relatedBlogSlug: 'masajista-a-domicilio-la-mata',
    es: {
      metaTitle: 'Masajista a domicilio en La Mata | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en La Mata (Torrevieja). Sesiones personalizadas de 60 o 90 minutos. Reserva por WhatsApp.',
      h1: 'Masajista a domicilio en La Mata',
      intro:
        'La Mata, con su laguna y su playa tranquila, es una de las zonas donde más solicitan el servicio a domicilio. Iván se desplaza con toda la camilla y el material necesario, así que solo tienes que prepararte un rincón cómodo en casa y dejar que empiece la sesión.',
      faqIds: ['home-service', 'nearby-areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Massage therapist in La Mata | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in La Mata (Torrevieja). Personalised 60 or 90-minute sessions. Book on WhatsApp.',
      h1: 'Massage therapist in La Mata',
      intro:
        'La Mata, with its lagoon and quiet beach, is one of the areas that books the home service most. Iván brings the massage table and everything needed, so all you have to do is prepare a comfortable spot at home and let the session begin.',
      faqIds: ['home-service', 'nearby-areas', 'duration', 'booking'],
    },
  },
  {
    slug: 'guardamar-del-segura',
    name: 'Guardamar del Segura',
    heroPhoto: 'blog-guardamar-hero.webp',
    photos: [{ file: 'blog-guardamar-hero.webp', alt: 'Masaje a domicilio junto a una ventana con luz natural en Guardamar del Segura' }],
    relatedBlogSlug: 'masaje-guardamar-del-segura',
    es: {
      metaTitle: 'Masaje a domicilio en Guardamar del Segura | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en Guardamar del Segura. Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en Guardamar del Segura',
      intro:
        'Guardamar del Segura, conocido por su pinar y sus dunas junto a la desembocadura del río Segura, también forma parte de la zona habitual de trabajo. El servicio funciona igual que en Torrevieja: escribes por WhatsApp, acordáis día y duración, e Iván llega con todo lo necesario para la sesión.',
      faqIds: ['home-service', 'nearby-areas', 'pricing', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in Guardamar del Segura | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in Guardamar del Segura. 60 or 90-minute sessions, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in Guardamar del Segura',
      intro:
        "Guardamar del Segura, known for its pine forest and dunes near the mouth of the Segura river, is also part of the usual service area. It works exactly like in Torrevieja: message on WhatsApp, agree on a day and duration, and Iván arrives with everything needed for the session.",
      faqIds: ['home-service', 'nearby-areas', 'pricing', 'booking'],
    },
  },
  {
    slug: 'orihuela-costa',
    name: 'Orihuela Costa',
    heroPhoto: 'blog-orihuela-costa-hero.webp',
    photos: [{ file: 'blog-orihuela-costa-hero.webp', alt: 'Masaje terapéutico a domicilio en un ambiente relajado en Orihuela Costa' }],
    relatedBlogSlug: 'masaje-orihuela-costa',
    es: {
      metaTitle: 'Masaje a domicilio en Orihuela Costa | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en Orihuela Costa. Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en Orihuela Costa',
      intro:
        'Orihuela Costa reúne varias urbanizaciones a lo largo de la costa —entre ellas La Zenia, Cabo Roig, Playa Flamenca y Punta Prima— y el servicio a domicilio cubre toda la zona. Si vives en cualquiera de estas urbanizaciones, puedes reservar tu sesión igual que en Torrevieja.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in Orihuela Costa | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in Orihuela Costa. 60 or 90-minute sessions, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in Orihuela Costa',
      intro:
        'Orihuela Costa brings together several urbanisations along the coast — including La Zenia, Cabo Roig, Playa Flamenca and Punta Prima — and the home service covers the whole area. Wherever you live in these urbanisations, you can book your session the same way as in Torrevieja.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
  },
  {
    slug: 'la-zenia',
    name: 'La Zenia',
    heroPhoto: 'blog-la-zenia-hero.webp',
    photos: [{ file: 'blog-la-zenia-hero.webp', alt: 'Persona relajada tras una sesión de masaje en La Zenia' }],
    relatedBlogSlug: 'masaje-la-zenia',
    es: {
      metaTitle: 'Masaje a domicilio en La Zenia | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en La Zenia. Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en La Zenia',
      intro:
        'La Zenia, una de las urbanizaciones más conocidas de Orihuela Costa, es una zona habitual del servicio a domicilio. Tanto si resides todo el año como si estás de vacaciones, puedes reservar una sesión de masaje terapéutico sin moverte de casa.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in La Zenia | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in La Zenia. 60 or 90-minute sessions, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in La Zenia',
      intro:
        "La Zenia, one of the best-known urbanisations in Orihuela Costa, is a regular area for the home service. Whether you live there year-round or you're on holiday, you can book a therapeutic massage session without leaving home.",
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
  },
  {
    slug: 'punta-prima',
    name: 'Punta Prima',
    heroPhoto: 'galeria-masaje-01.webp',
    photos: [
      { file: 'galeria-masaje-01.webp', alt: 'Iván realizando un masaje terapéutico a domicilio' },
      { file: 'ivan-sobre-mi.jpg', alt: 'Iván Sánchez, masajista profesional a domicilio' },
    ],
    es: {
      metaTitle: 'Masaje a domicilio en Punta Prima | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en Punta Prima. Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en Punta Prima',
      intro:
        'Punta Prima, en el extremo sur de Orihuela Costa, también está dentro de la zona de trabajo habitual. El funcionamiento es el mismo que en el resto de localidades: escribes por WhatsApp, confirmáis duración y horario, e Iván se desplaza con todo el material para la sesión.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in Punta Prima | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in Punta Prima. 60 or 90-minute sessions, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in Punta Prima',
      intro:
        'Punta Prima, at the southern edge of Orihuela Costa, is also within the usual service area. It works the same way as everywhere else: message on WhatsApp, confirm the duration and time, and Iván brings everything needed for the session.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
  },
  {
    slug: 'ciudad-quesada',
    name: 'Ciudad Quesada',
    heroPhoto: 'galeria-domicilio-04.webp',
    photos: [
      { file: 'galeria-domicilio-04.webp', alt: 'Iván desplazándose con la camilla a una sesión a domicilio' },
      { file: 'ivan-uniforme.webp', alt: 'Iván Sánchez, masajista profesional de Masajes del Tíbet' },
    ],
    es: {
      metaTitle: 'Masaje a domicilio en Ciudad Quesada | Masajes del Tíbet',
      metaDescription:
        'Masaje terapéutico a domicilio en Ciudad Quesada. Sesiones de 60 o 90 minutos con más de 20 años de experiencia. Reserva por WhatsApp.',
      h1: 'Masaje a domicilio en Ciudad Quesada',
      intro:
        'Ciudad Quesada, urbanización residencial del municipio de Rojales muy próxima a Torrevieja, forma parte de la zona de servicio. Si tu zona no aparece en el resto de localidades listadas, consúltame igualmente: es habitual desplazarse también a las urbanizaciones cercanas.',
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
    en: {
      metaTitle: 'Home massage in Ciudad Quesada | Masajes del Tíbet',
      metaDescription:
        'Therapeutic home massage in Ciudad Quesada. 60 or 90-minute sessions, over 20 years of experience. Book on WhatsApp.',
      h1: 'Home massage in Ciudad Quesada',
      intro:
        "Ciudad Quesada, a residential urbanisation in the municipality of Rojales very close to Torrevieja, is part of the service area. If your area isn't listed among the other towns, just ask anyway — it's common to travel to nearby urbanisations too.",
      faqIds: ['home-service', 'areas', 'duration', 'booking'],
    },
  },
];
