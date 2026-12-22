export type Lang = "en" | "es";
export const specialties = [
  {
    id: "primary-care",
    en: "Primary care",
    es: "Atención primaria",
    description: "First visits, check-ups and follow-up appointments.",
    descEs: "Primeras visitas, revisiones y citas de seguimiento.",
  },
  {
    id: "dermatology",
    en: "Dermatology",
    es: "Dermatología",
    description: "Appointments to discuss skin, hair and nail concerns.",
    descEs: "Consultas sobre la piel, el cabello y las uñas.",
  },
  {
    id: "cardiology",
    en: "Cardiology",
    es: "Cardiología",
    description: "Consultations and follow-up for heart health.",
    descEs: "Consultas y seguimiento de la salud del corazón.",
  },
  {
    id: "womens-health",
    en: "Women’s health",
    es: "Salud de la mujer",
    description: "Routine appointments and reproductive health conversations.",
    descEs: "Consultas habituales y conversaciones sobre salud reproductiva.",
  },
];
export const doctors = [
  {
    id: "elena-rivera",
    name: "Dr. Elena Rivera",
    specialty: "primary-care",
    languages: ["English", "Spanish"],
    initials: "ER",
  },
  {
    id: "james-chen",
    name: "Dr. James Chen",
    specialty: "primary-care",
    languages: ["English", "Mandarin"],
    initials: "JC",
  },
  {
    id: "sofia-martinez",
    name: "Dr. Sofia Martinez",
    specialty: "dermatology",
    languages: ["English", "Spanish"],
    initials: "SM",
  },
  {
    id: "oliver-reed",
    name: "Dr. Oliver Reed",
    specialty: "cardiology",
    languages: ["English", "Spanish"],
    initials: "OR",
  },
  {
    id: "isabel-torres",
    name: "Dr. Isabel Torres",
    specialty: "womens-health",
    languages: ["English", "Spanish"],
    initials: "IT",
  },
  {
    id: "maya-patel",
    name: "Dr. Maya Patel",
    specialty: "dermatology",
    languages: ["English", "Hindi"],
    initials: "MP",
  },
];
export function doctorName(doctor: (typeof doctors)[number], lang: Lang) {
  const female = ["elena-rivera", "sofia-martinez", "isabel-torres", "maya-patel"].includes(
    doctor.id,
  );
  return lang === "es" && female ? doctor.name.replace(/^Dr\./, "Dra.") : doctor.name;
}
export const prices = [
  {
    en: "First visit · Primary care",
    es: "Primera visita · Atención primaria",
    minutes: 45,
    usd: 180,
  },
  { en: "Follow-up · Primary care", es: "Seguimiento · Atención primaria", minutes: 30, usd: 120 },
  { en: "Dermatology consultation", es: "Consulta de dermatología", minutes: 30, usd: 220 },
  { en: "Cardiology consultation", es: "Consulta de cardiología", minutes: 45, usd: 280 },
  { en: "Women’s health consultation", es: "Consulta de salud de la mujer", minutes: 45, usd: 200 },
];
export const clinic = {
  phone: "(323) 555-0148",
  email: "hello@casaluma.example",
  address: "1250 Luma Avenue, Los Angeles, CA 90026",
  hours: {
    en: "Monday–Friday, 8 am–6 pm. Saturday, 9 am–1 pm. Closed Sunday.",
    es: "Lunes a viernes, 8:00–18:00. Sábado, 9:00–13:00. Cerrado el domingo.",
  },
  parking: {
    en: "Complimentary parking behind the clinic, accessed from Luma Avenue. An accessible entrance is beside the parking area.",
    es: "Estacionamiento gratuito detrás de la clínica, con acceso desde Luma Avenue. La entrada accesible está junto al estacionamiento.",
  },
  preparation: {
    en: "Bring a photo ID, your medication list and any relevant records you already have. Arrive 15 minutes early. Contact the clinic for visit-specific preparation.",
    es: "Trae identificación con foto, tu lista de medicamentos y los documentos relevantes que ya tengas. Llega 15 minutos antes. Contacta a la clínica para preparación específica.",
  },
  cancellation: {
    en: "Please contact the clinic at least 24 hours before your visit to cancel or reschedule. ",
    es: "Contacta a la clínica al menos 24 horas antes para cancelar o cambiar tu visita. ",
  },
};
export const t = (lang: Lang, en: string, es: string) => (lang === "es" ? es : en);
export const titleFor = (page: string, lang: Lang) =>
  ({
    home: t(lang, "Care that feels like home.", "Atención que se siente como en casa."),
    doctors: t(lang, "Meet your doctor", "Conoce a tu médico"),
    specialties: t(lang, "Care, centered on you", "Atención centrada en ti"),
    prices: t(lang, "Clear prices. No guesswork.", "Precios claros. Sin dudas."),
    prepare: t(
      lang,
      "A little preparation. A calmer visit.",
      "Un poco de preparación. Una visita más tranquila.",
    ),
    about: t(lang, "A different kind of clinic", "Una clínica diferente"),
    contact: t(lang, "Find your way to us", "Encuéntranos"),
    book: t(lang, "Your next step starts here", "Tu próximo paso empieza aquí"),
    privacy: t(lang, "Privacy notice", "Aviso de privacidad"),
    legal: t(lang, "Legal notice", "Aviso legal"),
  })[page] ?? page;
declare const __SITE_URL__: string | undefined;
const SITE_URL = typeof __SITE_URL__ === "string" ? __SITE_URL__ : "";
const SHARE_IMAGE = SITE_URL + "/og-image.jpg";
const descriptions: Record<string, [en: string, es: string]> = {
  home: [
    "Primary care, dermatology, cardiology and women’s health in Los Angeles, in English and Spanish. See doctors and prices before you book. Fictional clinic, website design by Boldline.",
    "Atención primaria, dermatología, cardiología y salud de la mujer en Los Ángeles, en inglés y español. Consulta médicos y precios. Clínica ficticia, diseño web de Boldline.",
  ],
  doctors: [
    "Meet the six doctors at Casa Luma. Filter by specialty and by language: English, Spanish, Mandarin or Hindi.",
    "Conoce a los seis médicos de Casa Luma. Filtra por especialidad y por idioma: inglés, español, mandarín o hindi.",
  ],
  specialties: [
    "Primary care, dermatology, cardiology and women’s health at one Los Angeles address. See what each visit covers.",
    "Atención primaria, dermatología, cardiología y salud de la mujer en una sola dirección de Los Ángeles. Mira qué incluye cada visita.",
  ],
  prices: [
    "Self-pay prices and visit lengths at Casa Luma: first primary care visit $180 for 45 minutes, follow-up $120, specialist visits from $200.",
    "Precios de pago privado y duración de las visitas en Casa Luma: primera visita $180 por 45 minutos, seguimiento $120, especialistas desde $200.",
  ],
  prepare: [
    "What to bring, when to arrive and how to change or cancel your visit to Casa Luma.",
    "Qué traer, a qué hora llegar y cómo cambiar o cancelar tu visita a Casa Luma.",
  ],
  about: [
    "Four specialties and six doctors under one roof in Los Angeles, with prices published before you book.",
    "Cuatro especialidades y seis médicos bajo un mismo techo en Los Ángeles, con precios publicados antes de reservar.",
  ],
  contact: [
    "Address, opening hours, parking, phone and contact form for Casa Luma Clinic in Los Angeles.",
    "Dirección, horario, estacionamiento, teléfono y formulario de contacto de Casa Luma Clinic en Los Ángeles.",
  ],
  book: [
    "Choose your doctor, day and time at Casa Luma and see the price before you confirm.",
    "Elige médico, día y hora en Casa Luma y mira el precio antes de confirmar.",
  ],
  privacy: [
    "What happens to the information you enter on the Casa Luma website, in the forms and in the Luma chat.",
    "Qué ocurre con la información que escribes en el sitio de Casa Luma, en los formularios y en el chat de Luma.",
  ],
  legal: [
    "Casa Luma is a fictional clinic. Read about the content, medical disclaimer, bookings and prices on this website.",
    "Casa Luma es una clínica ficticia. Lee sobre el contenido, el aviso médico, las reservas y los precios de este sitio.",
  ],
};
export const pageHead = (
  page: string,
  lang: Lang,
  detail?: { title: string; description: string; path: string },
) => {
  const title = (detail?.title ?? titleFor(page, lang)) + " | Casa Luma Clinic";
  const [en, es] = descriptions[page] ?? descriptions["home"] ?? ["", ""];
  const description = detail?.description ?? t(lang, en, es);
  const slug = detail?.path ?? (page === "home" ? "" : "/" + page);
  return {
    links: [
      {
        rel: "alternate",
        hrefLang: "en",
        href: SITE_URL + "/en" + slug,
      },
      {
        rel: "alternate",
        hrefLang: "es",
        href: SITE_URL + "/es" + slug,
      },
    ],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
  };
};
