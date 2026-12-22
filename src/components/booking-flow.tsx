import { useEffect, useRef, useState } from "react";
import { Link, useHydrated } from "@tanstack/react-router";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { clinic, doctors, doctorName, specialties, t, type Lang } from "@/lib/clinic";
import { portraits } from "@/lib/clinic-images";
import {
  WEEKS_AHEAD,
  clinicToday,
  formatDay,
  formatTime,
  openDays,
  slotsFor,
  visitsFor,
} from "@/lib/booking";
import { languagesText } from "./clinic-editorial";

export function BookingFlow({
  lang,
  initialSpecialty = "",
  initialDoctor = "",
}: {
  lang: Lang;
  initialSpecialty?: string;
  initialDoctor?: string;
}) {
  const hydrated = useHydrated();
  const preset = doctors.find((d) => d.id === initialDoctor);
  const [specialty, setSpecialty] = useState(
    preset?.specialty ??
      (specialties.some((s) => s.id === initialSpecialty) ? initialSpecialty : ""),
  );
  const [doctorId, setDoctorId] = useState(preset?.id ?? "");
  const [visitIndex, setVisitIndex] = useState(0);
  const [week, setWeek] = useState(0);
  const [day, setDay] = useState("");
  const [time, setTime] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const confirmation = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!confirmed) return;
    confirmation.current?.focus({ preventScroll: true });
    confirmation.current?.closest("section")?.scrollIntoView({ block: "center" });
  }, [confirmed]);

  const doctor = doctors.find((d) => d.id === doctorId);
  const visits = doctor ? visitsFor(doctor.specialty) : [];
  const visit = visits[visitIndex] ?? visits[0];
  const days = hydrated ? openDays(clinicToday(), week) : [];
  const slots = doctor && day && visit ? slotsFor(doctor.id, day, visit.minutes) : [];
  const listed = doctors.filter((d) => !specialty || d.specialty === specialty);
  const longDay = day
    ? formatDay(day, lang, { weekday: "long", month: "long", day: "numeric" })
    : "";

  const chooseDoctor = (id: string) => {
    setDoctorId(id);
    setVisitIndex(0);
    setTime(null);
  };
  const demoNote = t(
    lang,
    "This is a demo for a fictional clinic: nothing is sent and no real appointment is made.",
    "Es una demostración de una clínica ficticia: no se envía nada ni se crea una cita real.",
  );

  if (confirmed && doctor && visit && day && time !== null)
    return (
      <section className="booking-done" data-testid="booking-done">
        <span className="booking-done-mark" aria-hidden="true">
          <Check size={26} />
        </span>
        <h2 ref={confirmation} tabIndex={-1}>
          {t(lang, "You’re all set.", "Todo listo.")}
        </h2>
        <p className="booking-done-when">
          {longDay}, {formatTime(time, lang)}
        </p>
        <dl>
          <div>
            <dt>{t(lang, "Doctor", "Médico")}</dt>
            <dd>{doctorName(doctor, lang)}</dd>
          </div>
          <div>
            <dt>{t(lang, "Visit", "Visita")}</dt>
            <dd>
              {visit[lang]}, {visit.minutes} min, ${visit.usd}
            </dd>
          </div>
          <div>
            <dt>{t(lang, "Where", "Dónde")}</dt>
            <dd>{clinic.address}</dd>
          </div>
        </dl>
        <p>{clinic.preparation[lang]}</p>
        <p className="booking-demo-note">{demoNote}</p>
        <div className="booking-done-actions">
          <Link className="button" to="/$lang/prepare" params={{ lang }}>
            {t(lang, "Prepare for your visit", "Prepara tu visita")}
          </Link>
          <button type="button" className="text-link" onClick={() => setConfirmed(false)}>
            {t(lang, "Change day or time", "Cambiar día u hora")}
          </button>
        </div>
      </section>
    );

  return (
    <div className="booking">
      <div className="booking-steps">
        <fieldset>
          <legend>
            <span>1</span>
            {t(lang, "Choose your doctor", "Elige a tu médico")}
          </legend>
          <div className="booking-chips">
            {[
              { id: "", en: "All specialties", es: "Todas las especialidades" },
              ...specialties,
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={specialty === s.id}
                onClick={() => {
                  setSpecialty(s.id);
                  if (s.id && doctor && doctor.specialty !== s.id) chooseDoctor("");
                }}
              >
                {s[lang]}
              </button>
            ))}
          </div>
          <div className="booking-doctors">
            {listed.map((d) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={doctorId === d.id}
                onClick={() => chooseDoctor(d.id)}
              >
                <img src={portraits[d.id]} alt="" width={64} height={80} loading="lazy" />
                <span>
                  <strong>{doctorName(d, lang)}</strong>
                  <small>{specialties.find((s) => s.id === d.specialty)?.[lang]}</small>
                  <small>{languagesText(d.languages, lang)}</small>
                </span>
              </button>
            ))}
          </div>
          {visits.length > 1 && (
            <div className="booking-chips booking-visits">
              {visits.map((v, i) => (
                <button
                  key={v.en}
                  type="button"
                  aria-pressed={visit === v}
                  onClick={() => {
                    setVisitIndex(i);
                    setTime(null);
                  }}
                >
                  {v[lang]}, ${v.usd}
                </button>
              ))}
            </div>
          )}
        </fieldset>

        <fieldset disabled={!doctor}>
          <legend>
            <span>2</span>
            {t(lang, "Pick a day", "Elige un día")}
          </legend>
          <div className="booking-week">
            <button
              type="button"
              aria-label={t(lang, "Earlier days", "Días anteriores")}
              disabled={week === 0}
              onClick={() => setWeek(week - 1)}
            >
              <ChevronLeft size={20} />
            </button>
            <div className="booking-days">
              {days.map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={day === d}
                  aria-label={formatDay(d, lang, {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}
                  onClick={() => {
                    setDay(d);
                    setTime(null);
                  }}
                >
                  <small>{formatDay(d, lang, { weekday: "short" })}</small>
                  <strong>{formatDay(d, lang, { day: "numeric" })}</strong>
                  <small>{formatDay(d, lang, { month: "short" })}</small>
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label={t(lang, "Later days", "Días siguientes")}
              disabled={week >= WEEKS_AHEAD - 1}
              onClick={() => setWeek(week + 1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </fieldset>

        <fieldset disabled={!doctor || !day}>
          <legend>
            <span>3</span>
            {t(lang, "Pick a time", "Elige una hora")}
          </legend>
          {slots.length ? (
            <div className="booking-chips booking-times">
              {slots.map((s) => (
                <button
                  key={s.minutes}
                  type="button"
                  disabled={!s.free}
                  aria-pressed={time === s.minutes}
                  onClick={() => setTime(s.minutes)}
                >
                  {formatTime(s.minutes, lang)}
                </button>
              ))}
            </div>
          ) : (
            <p>
              {t(
                lang,
                "Choose a doctor and a day to see open times.",
                "Elige médico y día para ver las horas disponibles.",
              )}
            </p>
          )}
        </fieldset>
      </div>

      <aside className="booking-summary" aria-live="polite">
        <h2>{t(lang, "Your visit", "Tu visita")}</h2>
        <dl>
          <div>
            <dt>{t(lang, "Doctor", "Médico")}</dt>
            <dd>{doctor ? doctorName(doctor, lang) : "–"}</dd>
          </div>
          <div>
            <dt>{t(lang, "Visit", "Visita")}</dt>
            <dd>{visit ? `${visit[lang]}, ${visit.minutes} min` : "–"}</dd>
          </div>
          <div>
            <dt>{t(lang, "When", "Cuándo")}</dt>
            <dd>{day ? longDay + (time !== null ? `, ${formatTime(time, lang)}` : "") : "–"}</dd>
          </div>
          <div>
            <dt>{t(lang, "Price", "Precio")}</dt>
            <dd>{visit ? `$${visit.usd}` : "–"}</dd>
          </div>
        </dl>
        <button
          type="button"
          className="button"
          disabled={!doctor || !day || time === null}
          onClick={() => setConfirmed(true)}
        >
          {t(lang, "Confirm visit", "Confirmar visita")}
        </button>
        <p className="booking-demo-note">{demoNote}</p>
      </aside>
    </div>
  );
}
