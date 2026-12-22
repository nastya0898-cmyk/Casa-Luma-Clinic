import { Link } from "@tanstack/react-router";
import { doctors, specialties, clinic, doctorName, t, type Lang } from "@/lib/clinic";
import { portraits, specialtyImages } from "@/lib/clinic-images";
import { profileFor, visitPrices, similarDoctors, specialtyContent } from "@/lib/clinic-profiles";
import { RevealImage, MeetDoctors, languagesText } from "./clinic-editorial";
export function DoctorDetail({ id, lang }: { id: string; lang: Lang }) {
  const doctor = doctors.find((d) => d.id === id);
  const bio = profileFor(id);
  if (!doctor || !bio) return null;
  return (
    <main id="main-content">
      <section className="section profile-hero">
        <RevealImage src={portraits[id] ?? ""} alt={doctorName(doctor, lang)} priority />
        <div>
          <Link className="text-link" to="/$lang/doctors" params={{ lang }}>
            {t(lang, "All doctors", "Todos los médicos")}
          </Link>
          <h1>{doctorName(doctor, lang)}</h1>
          <p className="profile-specialty">
            {specialties.find((s) => s.id === doctor.specialty)?.[lang]}
          </p>
          <p>{bio[lang]}</p>
          <p>{languagesText(doctor.languages, lang)}</p>
          <Link
            className="button"
            to="/$lang/book"
            params={{ lang }}
            search={{ specialty: doctor.specialty, doctor: id }}
          >
            {t(lang, "Book a visit", "Reservar una visita")}
          </Link>
        </div>
      </section>
      <section className="section profile-background">
        <div>
          <h2>{t(lang, "Areas of focus", "Áreas de atención")}</h2>
          <ul>
            {(lang === "es" ? bio.focusEs : bio.focus).map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{t(lang, "Education & experience", "Formación y experiencia")}</h2>
          <p>{lang === "es" ? bio.educationEs : bio.education}</p>
          <p>{lang === "es" ? bio.experienceEs : bio.experience}</p>
        </div>
      </section>
      <section className="section">
        <h2>{t(lang, "Visit types & prices", "Tipos de visita y precios")}</h2>
        <div className="price-list">
          {visitPrices(doctor.specialty).map((p) => (
            <div key={p.en}>
              <h3>{p[lang]}</h3>
              <span>{p.minutes} min</span>
              <strong>${p.usd}</strong>
            </div>
          ))}
        </div>
        <Link className="text-link" to="/$lang/prepare" params={{ lang }}>
          {t(lang, "Prepare for your visit", "Prepara tu visita")}
        </Link>
      </section>
      <section className="similar-section">
        <div className="section similar-heading">
          <h2>{t(lang, "Other doctors to meet", "Otros médicos que puedes conocer")}</h2>
        </div>
        <MeetDoctors lang={lang} items={similarDoctors(id)} heading={false} />
      </section>
    </main>
  );
}
export function SpecialtyDetail({ id, lang }: { id: string; lang: Lang }) {
  const specialty = specialties.find((s) => s.id === id);
  const content = specialtyContent[id];
  if (!specialty || !content) return null;
  const price = visitPrices(id)[0];
  const photo = specialtyImages[id] ?? "";
  return (
    <main id="main-content">
      <section className="section specialty-detail-hero">
        <div>
          <Link className="text-link" to="/$lang/specialties" params={{ lang }}>
            {t(lang, "All specialties", "Todas las especialidades")}
          </Link>
          <h1>{specialty[lang]}</h1>
          <p>{lang === "es" ? specialty.descEs : specialty.description}</p>
          {price && (
            <p className="visit-summary">
              {price.minutes} {t(lang, "minutes", "minutos")} · ${price.usd}
            </p>
          )}
          <Link className="button" to="/$lang/book" params={{ lang }} search={{ specialty: id }}>
            {t(lang, "Book a visit", "Reservar una visita")}
          </Link>
        </div>
        <RevealImage src={photo} alt={specialty[lang]} priority />
      </section>
      <section className="section profile-background">
        <div>
          <h2>{t(lang, "Common reasons to visit", "Motivos habituales de consulta")}</h2>
          <ul>
            {(lang === "es" ? content.reasonsEs : content.reasons).map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{t(lang, "At your appointment", "En tu consulta")}</h2>
          <p>{lang === "es" ? content.appointmentEs : content.appointment}</p>
          <p>
            {t(
              lang,
              "These descriptions are general information about appointments, not medical advice.",
              "Estas descripciones son información general sobre las consultas, no consejos médicos.",
            )}
          </p>
        </div>
      </section>
      <MeetDoctors lang={lang} items={doctors.filter((d) => d.specialty === id)} />
      <section className="section specialty-faq">
        <h2>{t(lang, "Before your visit", "Antes de tu visita")}</h2>
        {[
          [
            t(lang, "How long is the appointment?", "¿Cuánto dura la consulta?"),
            price
              ? t(
                  lang,
                  `This visit is ${price.minutes} minutes and costs $${price.usd}.`,
                  `Esta visita dura ${price.minutes} minutos y cuesta $${price.usd}.`,
                )
              : "",
          ],
          [t(lang, "What should I bring?", "¿Qué debo traer?"), clinic.preparation[lang]],
          [
            t(lang, "Can I cancel or reschedule?", "¿Puedo cancelar o cambiar mi cita?"),
            clinic.cancellation[lang],
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
