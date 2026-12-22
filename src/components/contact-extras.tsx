import { useState } from "react";
import { t, type Lang } from "@/lib/clinic";

// The address is fictional, so the map is drawn instead of pointing at a real place.
function NeighborhoodMap({ lang }: { lang: Lang }) {
  return (
    <svg
      className="contact-map"
      viewBox="0 0 640 520"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={t(
        lang,
        "Illustrated map: Casa Luma on Luma Avenue, with parking behind the clinic",
        "Mapa ilustrado: Casa Luma en Luma Avenue, con estacionamiento detrás de la clínica",
      )}
    >
      <rect width="640" height="520" className="map-land" />
      <path d="M-20 60 C150 20 240 110 222 200 C205 290 60 290 -20 260Z" className="map-park" />
      <path
        d="M470 380 C540 340 640 360 670 400 L670 540 L440 540 C420 470 430 410 470 380Z"
        className="map-park"
      />
      <g className="map-street">
        <path d="M-20 330 C160 300 420 330 660 270" strokeWidth="34" />
        <path d="M250 -20 C240 160 270 340 250 540" strokeWidth="22" />
        <path d="M480 -20 C490 120 470 330 500 540" strokeWidth="22" />
        <path d="M-20 130 C200 160 420 110 660 130" strokeWidth="16" />
        <path d="M-20 450 C200 430 440 460 660 430" strokeWidth="16" />
      </g>
      <rect x="296" y="196" width="150" height="82" rx="8" className="map-clinic" />
      <rect x="312" y="150" width="96" height="36" rx="6" className="map-parking" />
      <text x="360" y="174" textAnchor="middle" className="map-label">
        P · Parking
      </text>
      <text x="371" y="243" textAnchor="middle" className="map-name">
        Casa Luma
      </text>
      <text x="290" y="316" className="map-label">
        Luma Avenue
      </text>
      <text x="112" y="212" className="map-label">
        {t(lang, "Olive Park", "Parque de los Olivos")}
      </text>
    </svg>
  );
}

export function ContactExtras({ lang }: { lang: Lang }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="contact-extras">
      <NeighborhoodMap lang={lang} />
      {sent ? (
        <div className="contact-form" role="status" data-testid="contact-done">
          <h2>{t(lang, "Thank you.", "Gracias.")}</h2>
          <p>
            {t(
              lang,
              "This is where a clinic would confirm your message. Casa Luma is fictional, so nothing was sent or saved.",
              "Aquí la clínica confirmaría tu mensaje. Casa Luma es ficticia, así que no se envió ni se guardó nada.",
            )}
          </p>
          <button type="button" className="text-link" onClick={() => setSent(false)}>
            {t(lang, "Write another message", "Escribir otro mensaje")}
          </button>
        </div>
      ) : (
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <h2>{t(lang, "Send us a message", "Escríbenos")}</h2>
          <label>
            {t(lang, "Name", "Nombre")}
            <input name="name" autoComplete="name" required maxLength={80} />
          </label>
          <label>
            {t(lang, "Email", "Correo electrónico")}
            <input name="email" type="email" autoComplete="email" required maxLength={120} />
          </label>
          <label>
            {t(lang, "Your question", "Tu pregunta")}
            <textarea name="message" rows={4} required maxLength={1000} />
          </label>
          <button className="button">{t(lang, "Send message", "Enviar mensaje")}</button>
          <p className="booking-demo-note">
            {t(
              lang,
              "Demo form for a fictional clinic: your message stays in this browser. Please don’t include health information.",
              "Formulario de demostración de una clínica ficticia: tu mensaje no sale de este navegador. No incluyas información de salud.",
            )}
          </p>
        </form>
      )}
    </div>
  );
}
