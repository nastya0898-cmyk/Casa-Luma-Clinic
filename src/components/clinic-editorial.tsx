import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { doctors, specialties, doctorName, t, type Lang } from "@/lib/clinic";
import { portraits, photos, specialtyImages } from "@/lib/clinic-images";
export function RevealImage({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`reveal-image ${className}`}
      initial={false}
      whileInView={reduce ? {} : { clipPath: "inset(0% 0% 0% 0% round 8px)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.img
        src={src}
        alt={alt}
        width={1200}
        height={900}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        initial={false}
        whileInView={reduce ? {} : { scale: 1 }}
        style={{ scale: reduce ? 1 : 1.025 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4 }}
      />
    </motion.div>
  );
}
export function languagesText(values: string[], lang: Lang) {
  return values
    .map((l) =>
      lang === "es"
        ? ({ English: "Inglés", Spanish: "Español", Mandarin: "Mandarín", Hindi: "Hindi" }[l] ?? l)
        : l,
    )
    .join(" · ");
}
export function MeetDoctors({
  lang,
  items = doctors.slice(0, 3),
  heading = true,
}: {
  lang: Lang;
  items?: typeof doctors;
  heading?: boolean;
}) {
  return (
    <section className="section meet-doctors">
      {heading && (
        <div className="section-top">
          <div>
            <h2>{t(lang, "Meet our doctors", "Conoce a nuestros médicos")}</h2>
            <p>
              {t(
                lang,
                "Choose by specialty, language and the person you feel comfortable with.",
                "Elige por especialidad, idioma y la persona con la que te sientas a gusto.",
              )}
            </p>
          </div>
          <Link className="text-link" to="/$lang/doctors" params={{ lang }}>
            {t(lang, "View all doctors", "Ver todos los médicos")}
          </Link>
        </div>
      )}
      <div className={`portrait-grid ${items.length <= 2 ? "portrait-grid-wide" : ""}`}>
        {items.map((d) => (
          <article key={d.id}>
            <Link
              to="/$lang/doctors/$doctor"
              params={{ lang, doctor: d.id }}
              aria-label={t(
                lang,
                `View ${doctorName(d, lang)} profile`,
                `Ver perfil de ${doctorName(d, lang)}`,
              )}
            >
              <RevealImage src={portraits[d.id] ?? ""} alt={doctorName(d, lang)} />
            </Link>
            <div className="portrait-info">
              <h3>
                <Link to="/$lang/doctors/$doctor" params={{ lang, doctor: d.id }}>
                  {doctorName(d, lang)}
                </Link>
              </h3>
              <p>{specialties.find((s) => s.id === d.specialty)?.[lang]}</p>
              <p className="doctor-languages">{languagesText(d.languages, lang)}</p>
              <Link
                className="text-link"
                to="/$lang/doctors/$doctor"
                params={{ lang, doctor: d.id }}
              >
                {t(lang, "View profile", "Ver perfil")}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
const specialtyPhotos = specialties.map((s) => specialtyImages[s.id]);
export function EditorialSpecialties({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  return (
    <div className="editorial-specialties">
      <div className="specialty-photo">
        <RevealImage
          src={specialtyPhotos[active] ?? photos.consultation}
          alt={specialties[active]?.[lang] ?? ""}
        />
      </div>
      <div className="specialty-list">
        {specialties.map((s, i) => (
          <Link
            key={s.id}
            to="/$lang/specialties/$specialty"
            params={{ lang, specialty: s.id }}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <img
              className="specialty-thumb"
              src={specialtyPhotos[i]}
              alt=""
              width={160}
              height={160}
              loading="lazy"
            />
            <div>
              <h3>{s[lang]}</h3>
              <p>{lang === "es" ? s.descEs : s.description}</p>
            </div>
            <span className="specialty-view">{t(lang, "Explore", "Explorar")}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
export function FinalVisit({ lang }: { lang: Lang }) {
  return (
    <section className="section final-visit">
      <div>
        <h2>
          {t(
            lang,
            "Choose your doctor.\nWe’ll take it from there.",
            "Elige a tu médico.\nTe acompañamos desde ahí.",
          )}
        </h2>
        <p>
          {t(
            lang,
            "Explore visit types, check prices and prepare for your first appointment.",
            "Explora los tipos de visita, consulta precios y prepara tu primera cita.",
          )}
        </p>
      </div>
      <Link className="button" to="/$lang/book" params={{ lang }}>
        {t(lang, "Book a visit", "Reservar una visita")}
      </Link>
    </section>
  );
}
