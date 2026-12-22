import { Link, useParams, useSearch, useNavigate } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ArrowRight, MapPin, Clock, ChevronDown } from "lucide-react";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "./ui/select";
import {
  specialties,
  doctors,
  prices,
  clinic,
  doctorName,
  t,
  titleFor,
  type Lang,
} from "@/lib/clinic";
import { MeetDoctors, EditorialSpecialties, RevealImage, FinalVisit } from "./clinic-editorial";
import { portraits, photos } from "@/lib/clinic-images";
const image = { url: "/images/clinic-morning.webp" };
import { ClinicWalkthrough } from "./clinic-walkthrough";
export function ClinicPage({ page = "home" }: { page?: string }) {
  const params = useParams({ strict: false });
  const lang: Lang = params.lang === "es" ? "es" : "en";
  const search = useSearch({ strict: false }) as {
    specialty?: string;
    doctor?: string;
    language?: string;
  };
  const reduce = useReducedMotion();
  const book = (specialty = "", doctor = "") => (
    <Link className="button" to="/$lang/book" params={{ lang }} search={{ specialty, doctor }}>
      {t(lang, "Book a visit", "Reservar una visita")}
    </Link>
  );
  const heading = titleFor(page, lang);
  const filtered = doctors.filter(
    (d) =>
      (!search.specialty || d.specialty === search.specialty) &&
      (!search.language || d.languages.includes(search.language)),
  );
  return (
    <main id="main-content">
      {page === "home" ? (
        <>
          <section className="hero">
            <div className="morning-light" aria-hidden="true" />
            <div className="leaf-shadow" aria-hidden="true" />
            <div className="hero-copy">
              <div className="eyebrow">
                <span />{" "}
                {t(lang, "A PRIVATE CLINIC IN LOS ANGELES", "CLÍNICA PRIVADA EN LOS ÁNGELES")}
              </div>
              <h1>
                {[
                  t(lang, "Care that feels", "Atención que se siente"),
                  t(lang, "like home.", "como en casa."),
                ].map((line, i) => (
                  <motion.span
                    key={line}
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: i * 0.12 }}
                  >
                    {line}
                  </motion.span>
                ))}
              </h1>
              <p>
                {t(
                  lang,
                  "Primary care, dermatology, cardiology and women’s health, with visits in English and Spanish. Find your doctor and see prices before you book.",
                  "Atención primaria, dermatología, cardiología y salud de la mujer, con visitas en inglés y español. Encuentra a tu médico y consulta precios antes de reservar.",
                )}
              </p>
              <div className="hero-actions">
                {book()}
                <Link className="text-link" to="/$lang/doctors" params={{ lang }}>
                  {t(lang, "Meet our doctors", "Conoce a nuestros médicos")}
                </Link>
              </div>
              <div className="hero-foot">
                <span className="sun-symbol">☼</span>
                {t(
                  lang,
                  "Thoughtful care. In your own language.",
                  "Atención dedicada. En tu idioma.",
                )}
              </div>
            </div>
            <div className="hero-image">
              <img
                src={image.url}
                alt={t(
                  lang,
                  "Sunlit clinic reception with an olive tree and cream seating",
                  "Recepción iluminada con olivo y asientos claros",
                )}
                fetchPriority="high"
                width={1448}
                height={1086}
              />
              <div className="image-caption">
                <span>
                  {t(lang, "A softer place to start.", "Un lugar tranquilo para empezar.")}
                </span>
                <span>LOS ANGELES, CA</span>
              </div>
            </div>
            <div className="hero-bottom">
              {t(lang, "WELCOME TO CASA LUMA", "BIENVENIDO A CASA LUMA")}
              <span>
                {t(lang, "FOUR SPECIALTIES, ONE CLINIC", "CUATRO ESPECIALIDADES, UNA CLÍNICA")}
              </span>
            </div>
          </section>
          <section className="finder section">
            <div>
              <div className="eyebrow">
                {t(lang, "LET’S FIND YOUR PERSON", "ENCUENTRA A TU MÉDICO")}
              </div>
              <h2>
                {t(
                  lang,
                  "Find a doctor who speaks your language.",
                  "Encuentra a un médico que hable tu idioma.",
                )}
              </h2>
            </div>
            <div className="finder-controls">
              <DoctorFilters lang={lang} compact />
              <Link
                to="/$lang/doctors"
                params={{ lang }}
                search={{ specialty: search.specialty ?? "", language: search.language ?? "" }}
                className="button"
              >
                {t(lang, "Find a doctor", "Buscar médico")}
              </Link>
            </div>
          </section>
          <MeetDoctors lang={lang} />
          <section className="section specialties">
            <div className="section-top">
              <div>
                <div className="eyebrow">
                  {t(lang, "ROOM FOR YOUR WELLBEING", "ESPACIO PARA TU BIENESTAR")}
                </div>
                <h2>
                  {t(
                    lang,
                    "Four specialties. One familiar place.",
                    "Cuatro especialidades. Un lugar cercano.",
                  )}
                </h2>
              </div>
              <Link className="text-link" to="/$lang/specialties" params={{ lang }}>
                {t(lang, "Explore specialties", "Explorar especialidades")}
              </Link>
            </div>
            <EditorialSpecialties lang={lang} />
          </section>
          <ClinicWalkthrough lang={lang} />
          <section className="section">
            <div className="section-top">
              <h2>{t(lang, "A few things you might wonder.", "Algunas preguntas frecuentes.")}</h2>
              <Link className="text-link" to="/$lang/prepare" params={{ lang }}>
                {t(lang, "Prepare for your visit", "Prepara tu visita")}
              </Link>
            </div>
            {[
              [
                t(lang, "How much is a first visit?", "¿Cuánto cuesta la primera visita?"),
                t(
                  lang,
                  "A first primary care visit is $180 for 45 minutes. Explore our prices for other specialties.",
                  "Una primera visita de atención primaria cuesta $180 por 45 minutos. Consulta los precios de otras especialidades.",
                ),
              ],
              [t(lang, "What should I bring?", "¿Qué debo traer?"), clinic.preparation[lang]],
              [
                t(lang, "Can I change my appointment?", "¿Puedo cambiar mi cita?"),
                clinic.cancellation[lang],
              ],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <ChevronDown size={18} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </section>
          <section className="full-photo">
            <RevealImage
              src={photos.conversation}
              alt={t(
                lang,
                "A doctor and patient talking in a sunlit consultation room",
                "Médica y paciente conversando en una consulta luminosa",
              )}
            />
            <div>
              <h2>
                {t(
                  lang,
                  "Time to talk. Space to ask.",
                  "Tiempo para hablar. Espacio para preguntar.",
                )}
              </h2>
              <p>
                {t(
                  lang,
                  "Your first primary care visit includes 45 minutes with your doctor.",
                  "Tu primera visita de atención primaria incluye 45 minutos con tu médico.",
                )}
              </p>
            </div>
          </section>
          <Location lang={lang} />
          <FinalVisit lang={lang} />
        </>
      ) : (
        <section className="section inner-page">
          <div className="eyebrow">
            CASA LUMA · {t(lang, "A LITTLE MORE PERSONAL", "ATENCIÓN MÁS PERSONAL")}
          </div>
          <h1>{heading}</h1>
          {page === "doctors" && (
            <>
              <p>
                {t(
                  lang,
                  "Compare specialties and languages, then open a profile to learn more.",
                  "Compara especialidades e idiomas y abre un perfil para conocer más.",
                )}
              </p>
              <DoctorFilters lang={lang} />
              <div className="doctor-list">
                {filtered.map((d) => (
                  <article key={d.id}>
                    <Link to="/$lang/doctors/$doctor" params={{ lang, doctor: d.id }}>
                      <img
                        className="doctor-list-portrait"
                        src={portraits[d.id]}
                        alt={doctorName(d, lang)}
                        width={300}
                        height={400}
                        loading="lazy"
                      />
                    </Link>
                    <div>
                      <h3>
                        <Link to="/$lang/doctors/$doctor" params={{ lang, doctor: d.id }}>
                          {doctorName(d, lang)}
                        </Link>
                      </h3>
                      <p>{specialties.find((s) => s.id === d.specialty)?.[lang]}</p>
                      <small>
                        {d.languages
                          .map((l) =>
                            lang === "es"
                              ? ({
                                  English: "Inglés",
                                  Spanish: "Español",
                                  Mandarin: "Mandarín",
                                  Hindi: "Hindi",
                                }[l] ?? l)
                              : l,
                          )
                          .join(" · ")}
                      </small>
                    </div>
                    {book(d.specialty, d.id)}
                  </article>
                ))}
              </div>
              {!filtered.length && (
                <p>
                  {t(
                    lang,
                    "No doctors match these filters. Try another language or specialty.",
                    "No hay médicos con esos filtros. Prueba otro idioma o especialidad.",
                  )}
                </p>
              )}
            </>
          )}
          {page === "specialties" && <EditorialSpecialties lang={lang} />}
          {page === "prices" && (
            <>
              <p>
                {t(
                  lang,
                  "Self-pay prices. Contact us with insurance questions.",
                  "Precios de pago privado. Contáctanos si tienes preguntas sobre seguros.",
                )}
              </p>
              <div className="price-list">
                {prices.map((p) => (
                  <div key={p.en}>
                    <h3>{p[lang]}</h3>
                    <span>{p.minutes} min</span>
                    <strong>${p.usd}</strong>
                  </div>
                ))}
              </div>
              {book()}
            </>
          )}
          {page === "prepare" && (
            <div className="prose-page">
              <h3>{t(lang, "Before you arrive", "Antes de llegar")}</h3>
              <p>{clinic.preparation[lang]}</p>
              <h3>{t(lang, "Changes and cancellations", "Cambios y cancelaciones")}</h3>
              <p>{clinic.cancellation[lang]}</p>
              {book()}
            </div>
          )}
          {page === "about" && (
            <div className="about-layout">
              <img
                src={photos.hallway}
                width={1200}
                height={900}
                fetchPriority="high"
                alt={t(lang, "Sunlit clinic hallway", "Pasillo luminoso de la clínica")}
              />
              <div>
                <h2>{t(lang, "A space to feel at ease.", "Un espacio para sentirte a gusto.")}</h2>
                <p>
                  {t(
                    lang,
                    "Our four specialties share one address in Los Angeles. Choose from six doctors, with English, Spanish, Mandarin and Hindi spoken across the team.",
                    "Nuestras cuatro especialidades comparten una dirección en Los Ángeles. Elige entre seis médicos; el equipo habla inglés, español, mandarín e hindi.",
                  )}
                </p>
                <p>
                  {t(
                    lang,
                    "We publish self-pay prices and visit durations, so you can plan before you arrive. Bring your questions, a photo ID and any relevant records.",
                    "Publicamos precios y duración de las visitas para que puedas planear. Trae tus preguntas, identificación con foto y documentos relevantes.",
                  )}
                </p>
              </div>
            </div>
          )}
          {page === "contact" && (
            <>
              <p>{t(lang, "In an emergency, call 911.", "En una emergencia, llama al 911.")}</p>
              <Location lang={lang} contact />
            </>
          )}
          {page === "book" && (
            <div className="booking-placeholder">
              <h2>{t(lang, "Let’s make time for you.", "Hagamos tiempo para ti.")}</h2>
              {search.doctor && (
                <p>
                  {(() => {
                    const selected = doctors.find((d) => d.id === search.doctor);
                    return selected ? doctorName(selected, lang) : "";
                  })()}
                </p>
              )}
              {search.specialty && (
                <p>{specialties.find((s) => s.id === search.specialty)?.[lang]}</p>
              )}
              <p>
                {t(
                  lang,
                  "Your selection is ready. Online booking is a concept placeholder; no appointment will be created.",
                  "Tu selección está lista. Las reservas son un ejemplo conceptual; no se creará ninguna cita.",
                )}
              </p>
              <Link className="button" to="/$lang/contact" params={{ lang }}>
                {t(lang, "Contact the clinic", "Contactar a la clínica")}
              </Link>
            </div>
          )}
          {(page === "privacy" || page === "legal") && (
            <p>
              {t(
                lang,
                "Concept placeholder. This fictional website does not create appointments or store chat messages. Do not share personal or health information with Luma.",
                "Página conceptual. Este sitio ficticio no crea citas ni guarda mensajes del chat. No compartas información personal o de salud con Luma.",
              )}
            </p>
          )}
        </section>
      )}
    </main>
  );
}
export function DoctorFilters({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const search = useSearch({ strict: false }) as { specialty?: string; language?: string };
  const navigate = useNavigate();
  return (
    <div className={compact ? "filter-fields" : "filter-fields full"}>
      <div>
        <label>{t(lang, "Specialty", "Especialidad")}</label>
        <Select
          value={search.specialty || "all"}
          onValueChange={(v) =>
            navigate({
              to: "/$lang/doctors",
              params: { lang },
              search: { specialty: v === "all" ? "" : v, language: search.language ?? "" },
            })
          }
        >
          <SelectTrigger aria-label={t(lang, "Specialty", "Especialidad")}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              {t(lang, "All specialties", "Todas las especialidades")}
            </SelectItem>
            {specialties.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                {s[lang]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <label>{t(lang, "Language", "Idioma")}</label>
        <Select
          value={search.language || "all"}
          onValueChange={(v) =>
            navigate({
              to: "/$lang/doctors",
              params: { lang },
              search: { specialty: search.specialty ?? "", language: v === "all" ? "" : v },
            })
          }
        >
          <SelectTrigger aria-label={t(lang, "Language", "Idioma")}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t(lang, "Any language", "Cualquier idioma")}</SelectItem>
            {["English", "Spanish", "Mandarin", "Hindi"].map((l) => (
              <SelectItem key={l} value={l}>
                {lang === "es"
                  ? ({
                      English: "Inglés",
                      Spanish: "Español",
                      Mandarin: "Mandarín",
                      Hindi: "Hindi",
                    }[l] ?? l)
                  : l}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
export function Location({ lang, contact = false }: { lang: Lang; contact?: boolean }) {
  return (
    <section className="location">
      <div>
        <div className="eyebrow">{t(lang, "COME ON IN", "TE ESPERAMOS")}</div>
        <h2>{t(lang, "Your neighborhood.\nYour clinic.", "Tu vecindario.\nTu clínica.")}</h2>
        <p>
          <MapPin size={18} />
          {clinic.address}
        </p>
        <p>
          <Clock size={18} />
          {clinic.hours[lang]}
        </p>
        <p>{clinic.parking[lang]}</p>
        <p>
          <a href="tel:+13235550148">{clinic.phone}</a>
        </p>
        {!contact && (
          <Link className="text-link" to="/$lang/contact" params={{ lang }}>
            {t(lang, "Directions & contact", "Direcciones y contacto")}
          </Link>
        )}
      </div>
      <RevealImage
        className="location-exterior"
        src={photos.exterior}
        alt={t(
          lang,
          "Casa Luma exterior and accessible entry path",
          "Exterior de Casa Luma y camino de entrada accesible",
        )}
      />
    </section>
  );
}
