import { doctors, prices } from "./clinic";
const background: Record<
  string,
  {
    en: string;
    es: string;
    education: string;
    educationEs: string;
    experience: string;
    experienceEs: string;
    focus: string[];
    focusEs: string[];
  }
> = {
  "elena-rivera": {
    en: "Elena takes time to understand your questions and your goals for a first visit. She offers primary care appointments in English and Spanish.",
    es: "Elena dedica tiempo a tus preguntas y a tus objetivos para la primera visita. Ofrece consultas de atención primaria en inglés y español.",
    education: "MD, Pacific Coast School of Medicine",
    educationEs: "Medicina, Escuela de Medicina Pacific Coast",
    experience: "Primary care at Arroyo Community Practice, 2014–2025",
    experienceEs: "Atención primaria en Arroyo Community Practice, 2014–2025",
    focus: [
      "Establishing care and reviewing your health history",
      "Discussing vaccination records at a routine visit",
      "Follow-up on previously recorded blood pressure readings",
    ],
    focusEs: [
      "Primera consulta y revisión de antecedentes de salud",
      "Conversación sobre el historial de vacunación",
      "Seguimiento de registros previos de presión arterial",
    ],
  },
  "james-chen": {
    en: "James brings a clear, conversational approach to primary care. He welcomes questions in English and Mandarin and explains the structure of each appointment.",
    es: "James ofrece una atención primaria clara y cercana. Recibe preguntas en inglés y mandarín y explica cómo se desarrolla cada consulta.",
    education: "MD, Westwood College of Medicine",
    educationEs: "Medicina, Facultad de Medicina Westwood",
    experience: "Family practice at Laurel Medical Group, 2012–2025",
    experienceEs: "Medicina familiar en Laurel Medical Group, 2012–2025",
    focus: [
      "Annual check-ups and health-history review",
      "Questions about screening records",
      "Follow-up after a previous primary care visit",
    ],
    focusEs: [
      "Revisiones anuales y antecedentes de salud",
      "Preguntas sobre registros de pruebas preventivas",
      "Seguimiento de una consulta previa de atención primaria",
    ],
  },
  "sofia-martinez": {
    en: "Sofia makes room for questions about skin, hair and nails. Her appointments in English and Spanish begin with a conversation about what you want to discuss.",
    es: "Sofia dedica espacio a tus preguntas sobre la piel, el cabello y las uñas. Sus consultas en inglés y español empiezan con una conversación sobre tus inquietudes.",
    education: "MD, California Meridian University",
    educationEs: "Medicina, Universidad California Meridian",
    experience: "Dermatology at Mar Vista Skin Practice, 2018–2025",
    experienceEs: "Dermatología en Mar Vista Skin Practice, 2018–2025",
    focus: [
      "Questions about acne or existing skin concerns",
      "Discussion of hair thinning and nail changes",
      "Follow-up of a previously examined mole",
    ],
    focusEs: [
      "Preguntas sobre acné u otras inquietudes de la piel",
      "Conversación sobre caída del cabello y cambios en las uñas",
      "Seguimiento de un lunar examinado anteriormente",
    ],
  },
  "oliver-reed": {
    en: "Oliver offers cardiology consultations with time to ask questions and discuss your existing records. Appointments are available in English and Spanish.",
    es: "Oliver ofrece consultas de cardiología con tiempo para preguntar y conversar sobre tus documentos existentes. Atiende en inglés y español.",
    education: "MD, Golden State College of Medicine",
    educationEs: "Medicina, Facultad de Medicina Golden State",
    experience: "Cardiology at Silver Lake Medical Practice, 2008–2025",
    experienceEs: "Cardiología en Silver Lake Medical Practice, 2008–2025",
    focus: [
      "Review of existing ECG and cardiology reports",
      "Discussion of recorded blood pressure readings",
      "Follow-up of a previously diagnosed heart condition",
    ],
    focusEs: [
      "Revisión de informes previos de ECG y cardiología",
      "Conversación sobre registros de presión arterial",
      "Seguimiento de una afección cardíaca diagnosticada previamente",
    ],
  },
  "isabel-torres": {
    en: "Isabel creates space for routine women’s health and reproductive health conversations. She offers appointments in English and Spanish.",
    es: "Isabel crea espacio para consultas habituales de salud de la mujer y conversaciones sobre salud reproductiva. Atiende en inglés y español.",
    education: "MD, Coastal Valley School of Medicine",
    educationEs: "Medicina, Escuela de Medicina Coastal Valley",
    experience: "Women’s health at Highland Park Practice, 2013–2025",
    experienceEs: "Salud de la mujer en Highland Park Practice, 2013–2025",
    focus: [
      "Questions about menstrual cycles",
      "Contraception and reproductive health discussions",
      "Perimenopause and menopause questions",
    ],
    focusEs: [
      "Preguntas sobre los ciclos menstruales",
      "Conversaciones sobre anticoncepción y salud reproductiva",
      "Preguntas sobre perimenopausia y menopausia",
    ],
  },
  "maya-patel": {
    en: "Maya offers a calm setting for dermatology questions and follow-up appointments. She speaks English and Hindi and welcomes a written list of questions.",
    es: "Maya ofrece un entorno tranquilo para preguntas de dermatología y citas de seguimiento. Habla inglés e hindi y recibe listas escritas de preguntas.",
    education: "MD, Sierra Pacific Medical College",
    educationEs: "Medicina, Facultad de Medicina Sierra Pacific",
    experience: "Dermatology at Oak Terrace Clinic, 2016–2025",
    experienceEs: "Dermatología en Oak Terrace Clinic, 2016–2025",
    focus: [
      "Questions about eczema or dry skin",
      "Discussion of existing mole examination records",
      "Follow-up of a previous dermatology visit",
    ],
    focusEs: [
      "Preguntas sobre eccema o piel seca",
      "Conversación sobre registros previos de lunares",
      "Seguimiento de una consulta dermatológica previa",
    ],
  },
};
export const profileFor = (id: string) => background[id];
export const visitPrices = (specialty: string) =>
  specialty === "primary-care"
    ? prices.slice(0, 2)
    : [prices[specialty === "dermatology" ? 2 : specialty === "cardiology" ? 3 : 4]].filter(
        (p): p is (typeof prices)[number] => !!p,
      );
export const similarDoctors = (id: string) => {
  const d = doctors.find((x) => x.id === id);
  const matches = doctors.filter((x) => x.id !== id && x.specialty === d?.specialty);
  return matches.length ? matches : doctors.filter((x) => x.id !== id).slice(0, 2);
};
export const specialtyContent: Record<
  string,
  { reasons: string[]; reasonsEs: string[]; appointment: string; appointmentEs: string }
> = {
  "primary-care": {
    reasons: [
      "Establishing care and reviewing your health history",
      "An annual check-up with questions about vaccination or screening records",
      "Following up on a previous primary care appointment",
    ],
    reasonsEs: [
      "Primera consulta y revisión de antecedentes de salud",
      "Revisión anual con preguntas sobre vacunación o pruebas preventivas",
      "Seguimiento de una consulta previa de atención primaria",
    ],
    appointment:
      "Your doctor begins with your questions and relevant records. You have time to discuss the purpose of your visit and ask about the next steps.",
    appointmentEs:
      "Tu médico empieza con tus preguntas y documentos relevantes. Tendrás tiempo para conversar sobre el motivo de la visita y los próximos pasos.",
  },
  dermatology: {
    reasons: [
      "Discussing acne, eczema or an existing skin concern",
      "Questions about a mole, hair thinning or nail changes",
      "Following up on a previous skin examination",
    ],
    reasonsEs: [
      "Conversación sobre acné, eccema o una inquietud de la piel",
      "Preguntas sobre un lunar, caída del cabello o cambios en las uñas",
      "Seguimiento de un examen previo de la piel",
    ],
    appointment:
      "The consultation begins with what you want to discuss. Your doctor explains the appointment process and leaves time for your questions.",
    appointmentEs:
      "La consulta empieza con lo que deseas conversar. Tu médico explica el proceso de la visita y dedica tiempo a tus preguntas.",
  },
  cardiology: {
    reasons: [
      "Reviewing existing ECG or cardiology reports at a scheduled visit",
      "Discussing recorded blood pressure or cholesterol results",
      "Following up on a previously diagnosed heart condition",
    ],
    reasonsEs: [
      "Revisión de informes previos de ECG o cardiología en una cita programada",
      "Conversación sobre registros de presión arterial o colesterol",
      "Seguimiento de una afección cardíaca diagnosticada previamente",
    ],
    appointment:
      "Bring relevant records you already have. Your doctor will discuss the reason for your scheduled consultation and answer your questions during the visit.",
    appointmentEs:
      "Trae los documentos relevantes que ya tengas. Tu médico conversará sobre el motivo de la consulta programada y responderá tus preguntas durante la visita.",
  },
  "womens-health": {
    reasons: [
      "Questions about menstrual cycles at a routine visit",
      "Discussing contraception or reproductive health",
      "Questions about perimenopause or menopause",
    ],
    reasonsEs: [
      "Preguntas sobre los ciclos menstruales en una visita habitual",
      "Conversaciones sobre anticoncepción o salud reproductiva",
      "Preguntas sobre perimenopausia o menopausia",
    ],
    appointment:
      "Your visit begins with a conversation about your questions. The doctor explains the appointment and makes space for you to ask about the next steps.",
    appointmentEs:
      "Tu visita empieza con una conversación sobre tus preguntas. La médica explica la consulta y dedica espacio a tus preguntas sobre los próximos pasos.",
  },
};
