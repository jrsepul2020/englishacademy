/**
 * Contenido de cursos Kids / Teens / Adultos
 * Fuentes: Home Educana + academiaeducana.com/academia-de-ingles-en-sevilla-este
 */

export type CourseId = "kids" | "teens" | "adultos";

export interface CoursePage {
  id: CourseId;
  slug: string;
  accent: string;
  accentInk: string;
  category: string;
  title: string;
  heroTitle: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  eyebrow: string;
  lead: string;
  intro: string[];
  highlights: { title: string; text: string }[];
  audience: string;
  goals: string[];
  modalitiesNote: string;
}

export const coursePages: Record<CourseId, CoursePage> = {
  kids: {
    id: "kids",
    slug: "ingles-kids",
    accent: "#F49B00",
    accentInk: "#14213D",
    category: "Kids",
    title: "Inglés para niños",
    heroTitle: "Inglés para niños en Sevilla Este.",
    metaTitle: "Inglés para niños",
    metaDescription:
      "Cursos de inglés para niños en Sevilla Este. Los más pequeños aprenden el idioma mientras se divierten y ganan confianza en Academia Educana.",
    image: "/images/cursos/kids.jpg",
    imageAlt: "Niños aprendiendo inglés con letras de colores en Academia Educana",
    eyebrow: "Cursos de inglés Kids",
    lead: "Los más pequeños de la casa aprenden el idioma al mismo tiempo que se divierten en nuestras clases de inglés para Kids.",
    intro: [
      "En nuestra academia de inglés en Sevilla Este encontrarás cursos adaptados a la edad infantil, con un ritmo amable y mucho refuerzo de la confianza.",
      "Trabajamos la motivación desde el primer día: vocabulario elemental, frases de uso frecuente y destrezas para comunicarse en el día a día, sin perder el juego y la curiosidad.",
    ],
    highlights: [
      {
        title: "Aprender jugando",
        text: "Clases pensadas para que los niños asimilen el inglés mientras se divierten y participan activamente.",
      },
      {
        title: "Confianza desde el principio",
        text: "Ganan seguridad para expresarse en inglés en un entorno cercano y motivador.",
      },
      {
        title: "Grupos reducidos",
        text: "Grupos reducidos para que cada alumno asimile mejor los conocimientos y reciba atención personalizada.",
      },
    ],
    audience: "Niños que empiezan o ya tienen un primer contacto con el inglés.",
    goals: [
      "Iniciar o reforzar el inglés de forma natural y divertida",
      "Construir vocabulario y frases útiles para el día a día",
      "Ganar confianza para hablar y participar en clase",
      "Preparar una base sólida hacia niveles A2 y superiores",
    ],
    modalitiesNote:
      "Consultamos contigo el curso y el horario que mejor encajan con la edad y el ritmo de tu hijo o hija.",
  },
  teens: {
    id: "teens",
    slug: "ingles-teens",
    accent: "#D60A51",
    accentInk: "#FFFFFF",
    category: "Teens",
    title: "Inglés para adolescentes",
    heroTitle: "Inglés para adolescentes en Sevilla Este.",
    metaTitle: "Inglés para adolescentes",
    metaDescription:
      "Cursos de inglés para jóvenes y adolescentes en Sevilla Este. Todos los niveles, con foco en expresión oral y escrita en Academia Educana.",
    image: "/images/cursos/teens.jpg",
    imageAlt: "Adolescentes en clase de inglés en Academia Educana Sevilla Este",
    eyebrow: "Cursos de inglés Teens",
    lead: "Si eres joven y quieres aprender inglés de cualquiera de los niveles, este es tu curso: trabajarás lenguaje oral y escrito con un enfoque claro y motivador.",
    intro: [
      "Nuestros cursos de inglés para adolescentes en Sevilla Este están pensados para jóvenes de todos los niveles, con foco en expresión oral y escrita.",
      "Te ayudamos a alcanzar el nivel que necesitas y a prepararte para acreditarlo con títulos oficiales cuando sea el momento: Trinity, Cambridge, Escuela Oficial de Idiomas o Aptis.",
    ],
    highlights: [
      {
        title: "Oral y escrito",
        text: "Equilibrio entre speaking, listening, reading y writing para desenvolverte con seguridad.",
      },
      {
        title: "Todos los niveles",
        text: "Desde refuerzo inicial hasta preparación de B1, B2 o C1 según tu objetivo académico.",
      },
      {
        title: "Preparación de exámenes",
        text: "Profesores titulados y con experiencia, conocedores de la estructura de los exámenes oficiales.",
      },
    ],
    audience: "Adolescentes y jóvenes que quieren mejorar su inglés o acreditar un nivel oficial.",
    goals: [
      "Mejorar fluidez oral y comprensión auditiva",
      "Reforzar lectura y expresión escrita",
      "Preparar niveles B1, B2 o C1 según tu meta",
      "Practicar con Test Trialling gratuito antes de examinarte",
    ],
    modalitiesNote:
      "Puedes elegir curso de invierno, intensivo de invierno o intensivo de verano según tu calendario escolar.",
  },
  adultos: {
    id: "adultos",
    slug: "ingles-adultos",
    accent: "#1C70B7",
    accentInk: "#FFFFFF",
    category: "Adultos",
    title: "Inglés para adultos",
    heroTitle: "Inglés para adultos en Sevilla Este.",
    metaTitle: "Inglés para adultos",
    metaDescription:
      "Cursos de inglés para adultos en Sevilla Este. Mejora tu nivel para viajar, trabajar o acreditar B1, B2 o C1 en Academia Educana.",
    image: "/images/cursos/adultos.jpg",
    imageAlt: "Adultos aprendiendo inglés en Academia Educana Sevilla Este",
    eyebrow: "Cursos de inglés Adultos",
    lead: "En Educana hay cabida para todo tipo de estudiantes, incluidos quienes quieren aprender a su ritmo para viajar, trabajar o desenvolverse con seguridad.",
    intro: [
      "¿Quieres aprender o mejorar tu nivel de inglés? ¿Necesitas acreditar oficialmente un nivel como B1, B2, C1 o C2?",
      "En nuestra academia de inglés en Sevilla Este encontrarás cursos para adultos de distintos niveles, con profesores experimentados y métodos actualizados en formaciones anuales.",
    ],
    highlights: [
      {
        title: "Objetivos reales",
        text: "Inglés para viajar, el trabajo, la universidad o el día a día: adaptamos el ritmo a tu meta.",
      },
      {
        title: "Más de 20 años",
        text: "Nos avalan más de 20 años impartiendo clases en Sevilla Este, con grupos reducidos y atención cercana.",
      },
      {
        title: "Título oficial",
        text: "Preparación para Trinity, Cambridge, EOI y Aptis. Somos Centro Examinador Oficial de Trinity College London.",
      },
    ],
    audience: "Adultos y seniors que quieren mejorar el inglés o conseguir un certificado oficial.",
    goals: [
      "Comunicarte con más fluidez en situaciones cotidianas y profesionales",
      "Alcanzar o acreditar B1, B2 o C1",
      "Ganar autonomía como usuario independiente del idioma (MCER)",
      "Examinarte en nuestro propio centro cuando estés listo",
    ],
    modalitiesNote:
      "Horarios de mañana o tarde en los cursos de invierno; el intensivo de verano se imparte en horario exclusivo de mañana.",
  },
};

export const courseList = Object.values(coursePages);

export const sharedModalities = [
  {
    name: "Curso de Invierno",
    levels: "A2 · B1 · B2 · C1",
    duration: "9 meses (octubre — junio)",
    hours: "3 horas / semana (2 días · 1,5 h)",
    schedule: "Mañanas o tardes",
  },
  {
    name: "Intensivo de Invierno",
    levels: "B1",
    duration: "6 meses (enero — junio)",
    hours: "3 horas / semana (2 días · 1,5 h)",
    schedule: "Mañanas o tardes",
  },
  {
    name: "Intensivo de Verano",
    levels: "B1 · B2",
    duration: "2 meses y 1 semana (julio, agosto y 1ª semana de septiembre)",
    hours: "6 horas / semana (lunes a jueves · 1,5 h)",
    schedule: "Solo mañanas",
  },
];

export const sharedBenefits = [
  {
    title: "Grupos reducidos",
    text: "Así el alumno asimila mejor los conocimientos y participa activamente.",
  },
  {
    title: "Profesores titulados",
    text: "Titulados, bilingües y con experiencia, motivados para ayudarte en lo que necesitas.",
  },
  {
    title: "Test Trialling gratuito",
    text: "Practica el formato de examen en condiciones similares a las reales y gana confianza.",
  },
  {
    title: "Matrícula gratuita",
    text: "Sin costes de inscripción adicionales. Infórmate sin compromiso.",
  },
];
