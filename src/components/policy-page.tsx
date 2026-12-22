import { t, type Lang } from "@/lib/clinic";

type Section = { title: string; text: string };

const privacy = (lang: Lang): Section[] => [
  {
    title: t(lang, "About this website", "Sobre este sitio"),
    text: t(
      lang,
      "Casa Luma is a fictional clinic. Boldline designed and runs this website to show its work, so there is no patient service behind it and we do not ask for medical records.",
      "Casa Luma es una clínica ficticia. Boldline diseñó y gestiona este sitio para mostrar su trabajo; no hay un servicio para pacientes detrás y no pedimos historiales médicos.",
    ),
  },
  {
    title: t(lang, "Booking and contact forms", "Reservas y formulario de contacto"),
    text: t(
      lang,
      "What you choose or type in the booking page and the contact form stays in your browser. It is not sent to us, and it disappears when you leave or reload the page.",
      "Lo que eliges o escribes en la página de reservas y en el formulario de contacto se queda en tu navegador. No se nos envía y desaparece al salir o recargar la página.",
    ),
  },
  {
    title: t(lang, "Luma, the chat assistant", "Luma, la asistente del chat"),
    text: t(
      lang,
      "Your chat messages are sent to our server only to choose a reply, and this website does not save them. They may be processed by an AI provider for the same purpose. Please do not share personal or health information in the chat.",
      "Tus mensajes del chat se envían a nuestro servidor solo para elegir una respuesta y este sitio no los guarda. Un proveedor de IA puede procesarlos con el mismo fin. No compartas información personal o de salud en el chat.",
    ),
  },
  {
    title: t(lang, "Cookies and technical data", "Cookies y datos técnicos"),
    text: t(
      lang,
      "This website sets no advertising or analytics cookies. Your browser temporarily remembers your scroll position. Our hosting provider, Vercel, and Google Fonts receive technical data such as your IP address in order to deliver the pages and fonts.",
      "Este sitio no usa cookies de publicidad ni de análisis. Tu navegador recuerda temporalmente la posición de la página. Nuestro proveedor de alojamiento, Vercel, y Google Fonts reciben datos técnicos, como tu dirección IP, para mostrar las páginas y las fuentes.",
    ),
  },
];

const legal = (lang: Lang): Section[] => [
  {
    title: t(lang, "A fictional clinic", "Una clínica ficticia"),
    text: t(
      lang,
      "Casa Luma, its doctors, their education and experience, the address, phone number, email and prices are invented. Any resemblance to a real clinic or person is accidental.",
      "Casa Luma, sus médicos, su formación y experiencia, la dirección, el teléfono, el correo y los precios son inventados. Cualquier parecido con una clínica o persona real es casual.",
    ),
  },
  {
    title: t(lang, "No medical services or advice", "Sin servicios ni consejos médicos"),
    text: t(
      lang,
      "This website does not offer medical care, and nothing on it, including replies from Luma, is medical advice. Speak to a licensed professional about your health. In an emergency in the United States, call 911.",
      "Este sitio no ofrece atención médica y nada de lo que contiene, incluidas las respuestas de Luma, es un consejo médico. Consulta a un profesional autorizado sobre tu salud. En una emergencia en Estados Unidos, llama al 911.",
    ),
  },
  {
    title: t(lang, "Bookings and prices", "Reservas y precios"),
    text: t(
      lang,
      "The booking page shows how online booking could work. It does not create appointments, and the prices are not an offer.",
      "La página de reservas muestra cómo podría funcionar la reserva en línea. No crea citas y los precios no son una oferta.",
    ),
  },
  {
    title: t(lang, "Design and content", "Diseño y contenido"),
    text: t(
      lang,
      "The website design, texts and images were prepared by Boldline. Please ask before reusing them.",
      "Boldline preparó el diseño, los textos y las imágenes del sitio. Pide permiso antes de reutilizarlos.",
    ),
  },
];

export function PolicyPage({ page, lang }: { page: "privacy" | "legal"; lang: Lang }) {
  return (
    <div className="prose-page">
      {(page === "privacy" ? privacy : legal)(lang).map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          <p>{s.text}</p>
        </section>
      ))}
      <p className="policy-contact">
        {t(
          lang,
          "Questions about this website? Contact ",
          "¿Preguntas sobre este sitio? Contacta a ",
        )}
        <a href="https://boldlinesmm.com/en" target="_blank" rel="noopener">
          Boldline
        </a>
        .
      </p>
    </div>
  );
}
