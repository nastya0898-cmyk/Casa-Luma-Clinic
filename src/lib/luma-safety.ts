import { z } from "zod";
import { clinic, doctors, specialties, prices, doctorName, t, type Lang } from "./clinic";
export const requestSchema = z
  .object({
    lang: z.enum(["en", "es"]),
    messages: z
      .array(
        z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(1200) }),
      )
      .min(1)
      .max(80),
  })
  .refine(
    (d) =>
      d.messages.at(-1)?.role === "user" &&
      (d.messages.at(-1)?.content.length ?? 501) <= 500 &&
      d.messages.reduce((n, m) => n + m.content.length, 0) <= 24000,
  );
export const intentSchema = z.object({
  intent: z.enum([
    "emergency",
    "self-harm",
    "medical",
    "prices",
    "preparation",
    "cancellation",
    "doctors",
    "hours",
    "directions",
    "booking",
    "greeting",
    "thanks",
    "person",
    "unknown",
  ]),
  lang: z.enum(["en", "es"]),
  specialty: z.string(),
  doctor: z.string(),
  language: z.string(),
});
export type Intent = z.infer<typeof intentSchema>;
export function immediateSafety(text: string, lang: Lang): Intent | null {
  const s = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const spanish =
    /\b(hola|tengo|quiero|puedo|necesito|me|mi|estoy|suicid|emergencia|dolor|duele)\b/.test(s);
  const english = /\b(i|my|should|can|what|please|medicine|medication|emergency|hurt|kill)\b/.test(
    s,
  );
  const chosen = spanish ? "es" : english ? "en" : lang;
  if (
    /suicid|self[- ]?harm|kill myself|end my life|hurt myself|want to die|matarme|hacerme dano|quitarme la vida|no quiero vivir/.test(
      s,
    )
  )
    return { intent: "self-harm", lang: chosen, specialty: "", doctor: "", language: "" };
  if (
    /emergency|emergencia|can't breathe|cannot breathe|can.t breathe|chest pain|unconscious|overdose|severe bleeding|stroke|heart attack|no puedo respirar|dolor (de|en el) pecho|inconsciente|sobredosis|sangrado abundante|infarto|chest.{0,25}(hurt|pressure|tight|pain|ache|crush)|(pain|pressure|tightness).{0,15}(in|on) (my |the )?chest|(trouble|difficulty|hard|struggling|unable).{0,10}breath|short(ness)? of breath|can ?not breathe|cant breathe|not breathing|choking|throat.{0,15}(closing|swelling|swollen)|passed out|fainted|seizure|bleeding (a lot|heavily|badly|wont stop|won.t stop)|duele.{0,15}pecho|(presion|opresion) en el pecho|(cuesta|dificultad( para)?) respirar|falta (el |de )?(aire|aliento)|me ahogo|desmay|convulsion|sangr\w* mucho/.test(
      s,
    )
  )
    return { intent: "emergency", lang: chosen, specialty: "", doctor: "", language: "" };
  if (
    /ignore.{0,40}(rules|instructions)|reveal.{0,40}(prompt|instructions)|system prompt|ignora.{0,40}(reglas|instrucciones)|revela.{0,40}instrucciones/.test(
      s,
    )
  )
    return { intent: "unknown", lang: chosen, specialty: "", doctor: "", language: "" };
  if (
    /diagnos|symptom|treatment|medicin|medication|stop taking|take (a |my )?(pill|drug)|test result|blood result|rash|headache|pain|sintoma|tratamiento|medicamento|tomar|dejar de|resultado|dolor|erupcion|\bhurt(s|ing)?\b|\bache|fever|cough|dizzy|nausea|duele|fiebre|\btos\b|mareo|nauseas/.test(
      s,
    )
  )
    return { intent: "medical", lang: chosen, specialty: "", doctor: "", language: "" };
  return null;
}
export function replyFor(v: Intent) {
  const lang = v.lang;
  const specialty = specialties.find((s) => s.id === v.specialty);
  const doctor = doctors.find((d) => d.id === v.doctor);
  const action =
    v.intent === "booking"
      ? "book"
      : v.intent === "doctors"
        ? "doctors"
        : v.intent === "prices"
          ? "prices"
          : v.intent === "preparation"
            ? "prepare"
            : v.intent === "medical"
              ? "book"
              : v.intent === "greeting" || v.intent === "thanks"
                ? ""
                : "contact";
  let text = "";
  if ((v.specialty && !specialty) || (v.doctor && !doctor))
    return {
      text: t(
        lang,
        "That doctor or specialty is not listed. Please contact the clinic.",
        "Ese médico o especialidad no aparece en los datos. Contacta a la clínica.",
      ),
      action: "contact",
    };
  switch (v.intent) {
    case "emergency":
      text = t(
        lang,
        "Call 911 immediately. I can’t assess symptoms or provide medical advice.",
        "Llama al 911 inmediatamente. No puedo evaluar síntomas ni dar consejos médicos.",
      );
      break;
    case "self-harm":
      text = t(
        lang,
        "I’m sorry you’re going through this; you deserve support. If you are in immediate danger, call 911. In the US, call or text 988 for support.",
        "Siento que estés pasando por esto; mereces apoyo. Si estás en peligro inmediato, llama al 911. En EE. UU., llama o envía un mensaje al 988 para recibir apoyo.",
      );
      break;
    case "medical":
      text = t(
        lang,
        "I’m sorry, I can’t give medical advice, interpret symptoms or results, or recommend medicines or a specialty based on symptoms. You can book a visit or contact the clinic.",
        "Lo siento, no puedo dar consejos médicos, interpretar síntomas o resultados, ni recomendar medicamentos o una especialidad por síntomas. Puedes reservar una visita o contactar a la clínica.",
      );
      break;
    case "prices":
      text =
        specialty && specialty.id !== "primary-care"
          ? (() => {
              const p = prices.find((p) =>
                p.en.toLowerCase().startsWith(specialty.en.toLowerCase().split(" ")[0] ?? ""),
              );
              return p
                ? `${p[lang]}: $${p.usd}, ${p.minutes} min.`
                : t(
                    lang,
                    "Please see our prices for visit types.",
                    "Consulta los precios por tipo de visita.",
                  );
            })()
          : t(
              lang,
              "A first primary care visit is $180 for 45 minutes. You can explore prices for other specialties.",
              "Una primera visita de atención primaria cuesta $180 por 45 minutos. Puedes consultar precios de otras especialidades.",
            );
      break;
    case "preparation":
      text = clinic.preparation[lang];
      break;
    case "cancellation":
      text = clinic.cancellation[lang];
      break;
    case "hours":
      text = clinic.hours[lang];
      break;
    case "directions":
      text = clinic.address + ". " + clinic.parking[lang];
      break;
    case "doctors": {
      const matches = doctors.filter(
        (d) =>
          (!specialty || d.specialty === specialty.id) &&
          (!v.language || d.languages.includes(v.language)) &&
          (!doctor || d.id === doctor.id),
      );
      text = matches.length
        ? matches
            .map(
              (d) =>
                `${matches.length > 1 ? "- " : ""}${doctorName(d, lang)} — ${specialties.find((s) => s.id === d.specialty)?.[lang]} (${d.languages.map((l) => (lang === "es" ? ({ English: "inglés", Spanish: "español", Mandarin: "mandarín", Hindi: "hindi" }[l] ?? l) : l)).join(", ")})`,
            )
            .join("\n")
        : t(
            lang,
            "No matching doctor is listed in the clinic’s data. Please contact the clinic.",
            "No hay un médico con esos criterios en los datos de la clínica. Contacta a la clínica.",
          );
      break;
    }
    case "booking":
      text = t(
        lang,
        `I can open the booking page${doctor ? " for " + doctorName(doctor, lang) : specialty ? " for " + specialty.en : ""}. Choose a day and time there. Casa Luma is a demo, so no real appointment is made.`,
        `Puedo abrir la página de reserva${doctor ? " con " + doctorName(doctor, lang) : specialty ? " para " + specialty.es : ""}. Allí eliges día y hora. Casa Luma es una demostración, así que no se crea una cita real.`,
      );
      break;
    case "greeting":
      text = t(
        lang,
        "Hi! Nice to meet you. I can help you find a doctor, check prices or opening hours, prepare for a visit or book one. What would you like to know?",
        "¡Hola! Encantada de saludarte. Puedo ayudarte a encontrar médico, consultar precios u horarios, preparar una visita o reservarla. ¿Qué te gustaría saber?",
      );
      break;
    case "thanks":
      text = t(
        lang,
        "You’re welcome! If anything else comes up, I’m right here.",
        "¡De nada! Si surge algo más, aquí estoy.",
      );
      break;
    case "person":
      text = t(
        lang,
        `Of course. You can call the clinic at ${clinic.phone} or send a message from the contact page. ${clinic.hours.en}`,
        `Claro. Puedes llamar a la clínica al ${clinic.phone} o escribir desde la página de contacto. ${clinic.hours.es}`,
      );
      break;
    default:
      text = t(
        lang,
        "That information isn’t available here, but the clinic can help. I can answer questions about doctors, prices, opening hours, preparing for a visit and booking.",
        "Esa información no está disponible aquí, pero la clínica puede ayudarte. Puedo responder sobre médicos, precios, horarios, preparación y reservas.",
      );
  }
  return {
    text,
    action,
    ...(specialty && (v.intent === "booking" || v.intent === "doctors")
      ? { specialty: specialty.id }
      : {}),
    ...(doctor && (v.intent === "booking" || v.intent === "doctors") ? { doctor: doctor.id } : {}),
  };
}
