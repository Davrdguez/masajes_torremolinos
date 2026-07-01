export const siteConfig = {
  businessName: 'Masajes del Tíbet',
  shortName: 'Masajes del Tíbet',
  professionalName: 'Iván Sánchez Martín',
  city: 'Torrevieja',
  phone: '34625118888',
  phoneDisplay: '625 11 88 88',
  availability: 'Todos los días · 9:00–22:00',
  siteUrl: 'https://masajesdeltibet.com',
  instagram: 'https://www.instagram.com/masajesdeltibet',
  facebook: 'https://www.facebook.com/share/18frcm5wZA/',
  experience: 'Más de 20 años de experiencia',
  reviewCount: 137,
  prices: {
    sixtyMinutes: 50,
    ninetyMinutes: 70,
  },
  serviceAreas: [
    'Torrevieja',
    'La Mata',
    'Guardamar',
    'Orihuela Costa',
    'Ciudad Quesada',
  ],
} as const;

export const whatsappMessage =
  'Hola Iván, me gustaría reservar una sesión de masaje terapéutico.';

export const whatsappUrl = `https://wa.me/${siteConfig.phone}?text=${encodeURIComponent(
  whatsappMessage,
)}`;

export const navItems = [
  { label: 'Método Tíbet', href: '#metodo' },
  { label: 'Tratamientos', href: '#servicios' },
  { label: 'Tarifas', href: '#tarifas' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Preguntas', href: '#preguntas' },
] as const;

export const services = [
  {
    title: 'Masaje terapéutico',
    description:
      'Trabajo profundo y preciso para aliviar dolor muscular, rigidez y tensión acumulada.',
    benefit: 'Dolor y movilidad',
    icon: 'body',
  },
  {
    title: 'Masaje descontracturante',
    description:
      'Tratamiento localizado de espalda, cervicales y hombros para liberar contracturas persistentes.',
    benefit: 'Espalda y cervicales',
    icon: 'activity',
  },
  {
    title: 'Masaje relajante',
    description:
      'Ritmo pausado y presión adaptada para bajar el estrés y recuperar una sensación de calma real.',
    benefit: 'Estrés y descanso',
    icon: 'sparkles',
  },
  {
    title: 'Masaje deportivo',
    description:
      'Descarga muscular orientada a personas activas, antes o después del esfuerzo físico.',
    benefit: 'Recuperación muscular',
    icon: 'heart',
  },
] as const;

export const testimonials = [
  {
    quote: 'El tratamiento es muy bueno. Se sienten las mejorías.',
    name: 'Kristine L. S.',
    detail: 'Reseña verificada en Google',
  },
  {
    quote: 'Magnífica experiencia, espalda como nueva.',
    name: 'Iván T.',
    detail: 'Reseña verificada',
  },
  {
    quote: 'Un gran profesional.',
    name: 'Domingo P.',
    detail: 'Reseña verificada',
  },
] as const;

export const faqs = [
  {
    question: '¿El masaje se realiza a domicilio?',
    answer:
      'Sí. Iván se desplaza con camilla, aceites y el material necesario para preparar una sesión profesional en tu domicilio.',
  },
  {
    question: '¿Qué duración debería elegir?',
    answer:
      'La sesión de 60 minutos permite trabajar una necesidad concreta. La de 90 minutos es la opción más completa para tratar varias zonas con más profundidad y sin prisas.',
  },
  {
    question: '¿Qué masaje es mejor para mí?',
    answer:
      'Cuéntanos qué molestias notas al reservar. Antes de empezar se realiza una valoración breve y la sesión se adapta a tu cuerpo, intensidad y objetivo.',
  },
  {
    question: '¿En qué zonas está disponible?',
    answer:
      'El servicio cubre Torrevieja, La Mata, Guardamar, Orihuela Costa y Ciudad Quesada. El importe del desplazamiento, si lo hubiera, se confirma siempre antes de cerrar la cita.',
  },
  {
    question: '¿Cómo puedo reservar?',
    answer:
      'Escribe por WhatsApp indicando tu zona, el día que prefieres y si quieres una sesión de 60 o 90 minutos. Recibirás una respuesta personal con la disponibilidad.',
  },
  {
    question: '¿Hay alguna contraindicación?',
    answer:
      'Si estás embarazada, tienes una lesión reciente, fiebre o una condición médica diagnosticada, coméntalo antes de reservar. El masaje no sustituye la valoración de un profesional sanitario.',
  },
] as const;
