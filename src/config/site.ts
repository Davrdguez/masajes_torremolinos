export const siteConfig = {
  businessName: 'Masajes del Tíbet',
  shortName: 'Masajes del Tíbet',
  professionalName: 'Iván Sánchez',
  city: 'Torrevieja',
  region: 'Alicante',
  phone: '34625118888',
  phoneDisplay: '625 11 88 88',
  availability: 'Todos los días · 9:00–22:00',
  topbarLocation: 'Torrevieja y alrededores',
  siteUrl: 'https://masajesdeltibet.com',
  instagram: 'https://www.instagram.com/masajesdeltibet?igsh=czZmZW83MjJhYW42&utm_source=qr',
  facebook: 'https://www.facebook.com/share/18u7S9iKqg/?mibextid=wwXIfr',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Masajes+del+T%C3%ADbet+Torrevieja',
  experience: 'Más de 20 años de experiencia',
  reviewCount: 140,
  ratingValue: 4.9,
  ga4MeasurementId: 'G-4Q3XCL1DLF',
  prices: {
    sixtyMinutes: 50,
    ninetyMinutes: 70,
    travelFee: 10,
  },
  serviceAreas: [
    'Torrevieja',
    'La Mata',
    'Guardamar del Segura',
    'Orihuela Costa',
    'La Zenia',
    'Punta Prima',
    'Ciudad Quesada',
  ],
} as const;

export const whatsappMessage =
  'Hola Iván, me gustaría reservar un masaje. ¿Qué disponibilidad tienes?';

export const whatsappUrl = `https://wa.me/${siteConfig.phone}?text=${encodeURIComponent(
  whatsappMessage,
)}`;

export function whatsappUrlWithSuffix(suffix: string) {
  return `https://wa.me/${siteConfig.phone}?text=${encodeURIComponent(`${whatsappMessage} ${suffix}`)}`;
}

export const navItems = [
  { label: 'Sobre mí', href: '/#sobre-mi' },
  { label: 'Servicio', href: '/#servicio' },
  { label: 'Tarifas', href: '/#tarifas' },
  { label: 'Zonas', href: '/#zonas' },
  { label: 'Opiniones', href: '/#resenas' },
  { label: 'Blog', href: '/blog' },
] as const;

export const testimonials = [
  {
    quote: 'Excelente me quito todos los dolores y me relajo mucho',
    name: 'Jhan Chara',
    detail: 'Reseña verificada en Google',
  },
  {
    quote:
      'Una experiencia muy gratificante, Iván súper profesional y muy atento a mis indicaciones…',
    name: 'Ana Pacheco Lopez D.',
    detail: 'Reseña verificada en Google',
  },
  {
    quote: 'Recomiendo el masaje con Iván, buen profesional',
    name: 'Raquel Sánchez',
    detail: 'Reseña verificada en Google',
  },
  {
    quote: 'Si son muy buenos los garantizo',
    name: 'Sandra Patricia M.',
    detail: 'Reseña verificada en Google',
  },
  {
    quote: 'Yo me hice un masaje con Iván y es un excelente masajista, son masajes relajantes…',
    name: 'Martha Valencia',
    detail: 'Reseña verificada en Google',
  },
] as const;

export const aboutBullets = [
  'Valoración inicial personalizada',
  'Más de 20 años de experiencia',
  'Aceites y material profesional',
  'Atención discreta y confidencial',
] as const;

export const serviceAreaKit = [
  'Camilla profesional',
  'Aceites de alta calidad',
  'Textiles y material de sesión',
  'Valoración antes de empezar',
] as const;

export const benefits = [
  {
    icon: 'sparkles',
    title: 'Atención totalmente personalizada',
    description: 'Cada sesión se adapta a tus necesidades para ofrecerte un tratamiento único.',
  },
  {
    icon: 'star',
    title: 'Más de 20 años de experiencia',
    description: 'Una amplia trayectoria dedicada al bienestar y al masaje profesional.',
  },
  {
    icon: 'home',
    title: 'Servicio exclusivo a domicilio',
    description: 'Disfruta de un masaje de calidad sin desplazarte.',
  },
  {
    icon: 'shield',
    title: 'Material profesional',
    description: 'Camilla, aceites naturales y todo lo necesario para que solo tengas que relajarte.',
  },
  {
    icon: 'message',
    title: 'Reserva rápida',
    description: 'Contacta por WhatsApp y reserva tu cita en pocos minutos.',
  },
] as const;

export const howItWorks = [
  {
    icon: 'message',
    title: 'Cuéntanos qué necesitas',
    description: 'Escribe por WhatsApp, dinos tu zona y qué molestias quieres tratar.',
  },
  {
    icon: 'calendar',
    title: 'Confirma tu cita',
    description: 'Acordamos duración, horario, dirección y precio antes de reservar.',
  },
  {
    icon: 'home',
    title: 'Relájate en casa',
    description: 'Iván lleva camilla, aceites y todo el material para preparar la sesión.',
  },
] as const;

export const faqs = [
  {
    id: 'home-service',
    question: '¿El masaje se realiza a domicilio?',
    answer:
      'Sí. Iván se desplaza con camilla, aceites naturales y todo el material necesario para preparar una sesión profesional en tu domicilio.',
  },
  {
    id: 'duration',
    question: '¿Qué duración debería elegir?',
    answer:
      'El masaje terapéutico está disponible en sesiones de 60 o 90 minutos. Para una primera sesión o para centrarte en la tensión más reciente, 60 minutos suele ser suficiente. Si prefieres un tratamiento más completo y sin prisas, elige 90 minutos.',
  },
  {
    id: 'method',
    question: '¿En qué consiste el Método Tíbet?',
    answer:
      'Es un masaje terapéutico exclusivo de Masajes del Tíbet que combina distintas técnicas adaptadas a cada persona, pensado para aliviar la tensión acumulada, mejorar tu bienestar y ayudarte a desconectar del ritmo diario.',
  },
  {
    id: 'areas',
    question: '¿En qué zonas está disponible?',
    answer:
      'El servicio cubre Torrevieja, La Mata, Guardamar del Segura, Orihuela Costa, La Zenia, Punta Prima y Ciudad Quesada. Si tu zona no aparece, consúltame sin compromiso.',
  },
  {
    id: 'booking',
    question: '¿Cómo puedo reservar?',
    answer:
      'Escribe por WhatsApp indicando tu zona, el día que prefieres y la duración que te interesa. Recibirás una respuesta personal con la disponibilidad.',
  },
  {
    id: 'pricing',
    question: '¿Cuánto cuesta un masaje a domicilio en Torrevieja?',
    answer:
      'El masaje terapéutico cuesta 50 € por 60 minutos o 70 € por 90 minutos, más 10 € de desplazamiento. El precio se confirma siempre antes de cerrar la cita.',
  },
  {
    id: 'contraindications',
    question: '¿Hay alguna contraindicación?',
    answer:
      'Si estás embarazada, tienes una lesión reciente, fiebre o una condición médica diagnosticada, coméntalo antes de reservar. El masaje no sustituye la valoración de un profesional sanitario.',
  },
  {
    id: 'deep-tissue',
    question: '¿Es un masaje descontracturante?',
    answer:
      'Sí. El masaje terapéutico de Masajes del Tíbet incluye trabajo descontracturante para aliviar contracturas y tensión muscular, combinado con otras técnicas según lo que necesites en cada sesión.',
  },
  {
    id: 'nearby-areas',
    question: '¿Trabajáis en La Mata, Guardamar u Orihuela Costa?',
    answer:
      'Sí, ofrezco masajes a domicilio en La Mata, Guardamar del Segura y Orihuela Costa, además de en Torrevieja, La Zenia, Punta Prima y Ciudad Quesada.',
  },
] as const;
