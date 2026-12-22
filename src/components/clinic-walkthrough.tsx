import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { t, type Lang } from "@/lib/clinic";
import { WALK_END, walkthroughStage, walkthroughTime } from "@/lib/walkthrough";
const poster = { url: "/images/casa-luma-walk-poster.jpg" };
const mobilePoster = { url: "/images/casa-luma-walk-mobile-poster.jpg" };
const outside = { url: "/images/casa-luma-outside-still.jpg" };
const reception = { url: "/images/casa-luma-reception-still.jpg" };
const hallway = { url: "/images/casa-luma-hallway-still.jpg" };

export function ClinicWalkthrough({ lang }: { lang: Lang }) {
  const section = useRef<HTMLElement>(null);
  const desktop = useRef<HTMLVideoElement>(null);
  const mobile = useRef<HTMLVideoElement>(null);
  const [stage, setStage] = useState(0);
  const [failed, setFailed] = useState(false);
  const steps = [
    {
      title: t(lang, "Find your doctor", "Encuentra a tu médico"),
      text: t(
        lang,
        "Choose by specialty or the language you feel most comfortable in.",
        "Elige por especialidad o por el idioma que prefieras.",
      ),
      image: outside.url,
    },
    {
      title: t(lang, "Make yourself at home", "Siéntete como en casa"),
      text: t(
        lang,
        "Arrive 15 minutes early. We’ll help you settle in.",
        "Llega 15 minutos antes. Te ayudaremos a prepararte.",
      ),
      image: reception.url,
    },
    {
      title: t(lang, "Take the next step, together", "Da el próximo paso, juntos"),
      text: t(
        lang,
        "Time to talk, ask questions and plan your next visit.",
        "Tiempo para conversar, preguntar y planear tu próxima visita.",
      ),
      image: hallway.url,
    },
  ];

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const phone = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup = () => {};
    const setup = () => {
      cleanup();
      if (reduced.matches) return;
      const video = phone.matches ? mobile.current : desktop.current;
      if (!video) return;
      let frame = 0;
      let near = false;
      let visible = false;
      let started = false;
      let smooth = 0;
      let last = 0;
      const render = (now: number) => {
        frame = 0;
        if (!near || phone.matches || video.readyState < 2) return;
        const box = root.getBoundingClientRect();
        const target = Math.min(
          walkthroughTime(box.top, box.height, window.innerHeight),
          Math.max(0, (video.duration || WALK_END) - 0.04),
        );
        const elapsed = last ? Math.min(64, now - last) : 16;
        last = now;
        smooth += (target - smooth) * (1 - Math.exp(-elapsed / 110));
        if (Math.abs(target - smooth) < 0.015) smooth = target;
        if (!video.seeking && Math.abs(video.currentTime - smooth) > 0.025)
          video.currentTime = smooth;
        setStage(walkthroughStage(video.currentTime));
        if (Math.abs(target - video.currentTime) > 0.04 || video.seeking)
          frame = requestAnimationFrame(render);
      };
      const schedule = () => {
        if (!frame && !phone.matches) frame = requestAnimationFrame(render);
      };
      const playOnce = () => {
        if (phone.matches && visible && !started && video.readyState >= 2) {
          started = true;
          void video.play().catch(() => {
            /* Native controls remain available if autoplay is blocked. */
          });
        }
      };
      const loaded = () => {
        schedule();
        playOnce();
      };
      const observer = new IntersectionObserver(
        ([entry]) => {
          near = !!entry?.isIntersecting;
          if (near && !video.getAttribute("src")) {
            video.src = phone.matches
              ? "/media/casa-luma-walk-mobile.mp4"
              : "/media/casa-luma-walk.mp4";
            video.preload = "auto";
            video.load();
          }
          schedule();
        },
        { rootMargin: "600px 0px" },
      );
      observer.observe(phone.matches ? video : root);
      const visibility = new IntersectionObserver(
        ([entry]) => {
          visible = !!entry?.isIntersecting;
          playOnce();
        },
        { threshold: 0.35 },
      );
      if (phone.matches) visibility.observe(video);
      video.addEventListener("loadeddata", loaded);
      video.addEventListener("seeked", schedule);
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      cleanup = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        visibility.disconnect();
        video.pause();
        video.removeAttribute("src");
        video.load();
        video.removeEventListener("loadeddata", loaded);
        video.removeEventListener("seeked", schedule);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      };
    };
    setup();
    phone.addEventListener("change", setup);
    reduced.addEventListener("change", setup);
    return () => {
      cleanup();
      phone.removeEventListener("change", setup);
      reduced.removeEventListener("change", setup);
    };
  }, []);

  const booking = (
    <Link
      className="button"
      to="/$lang/book"
      params={{ lang }}
      search={{ specialty: "", doctor: "" }}
    >
      {t(lang, "Book a visit", "Reservar una visita")}
    </Link>
  );
  return (
    <section
      ref={section}
      className={`clinic-walkthrough${failed ? " walk-failed" : ""}`}
      aria-labelledby="walkthrough-title"
      data-testid="clinic-walkthrough"
    >
      <div className="walk-sticky">
        <video
          ref={desktop}
          className="walk-desktop-video"
          muted
          playsInline
          preload="none"
          poster={poster.url}
          aria-label={t(lang, "Walk through Casa Luma", "Recorrido por Casa Luma")}
          onError={() => setFailed(true)}
        />
        <div className="walk-heading">
          <div className="eyebrow">{t(lang, "YOUR FIRST VISIT", "TU PRIMERA VISITA")}</div>
          <h2 id="walkthrough-title">{t(lang, "Step inside Casa Luma", "Entra en Casa Luma")}</h2>
        </div>
        <div className="walk-mobile-media">
          <video
            ref={mobile}
            muted
            playsInline
            controls
            preload="none"
            poster={mobilePoster.url}
            aria-label={t(lang, "Casa Luma phone walkthrough", "Recorrido móvil por Casa Luma")}
            onError={() => setFailed(true)}
          />
        </div>
        <div className="walk-cards">
          {steps.map((step, index) => (
            <article
              key={index}
              className={`walk-card${stage === index ? " is-active" : ""}`}
              data-testid={`walk-step-${index + 1}`}
            >
              <img
                className="walk-still"
                src={step.image}
                alt={t(
                  lang,
                  ["Casa Luma entrance", "Casa Luma reception", "Casa Luma hallway"][index] ??
                    "Casa Luma",
                  ["Entrada de Casa Luma", "Recepción de Casa Luma", "Pasillo de Casa Luma"][
                    index
                  ] ?? "Casa Luma",
                )}
                width={1920}
                height={1080}
                loading="lazy"
              />
              <div className="walk-card-copy">
                <span className="eyebrow">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
          <div
            className={`walk-booking${stage === 3 ? " is-active" : ""}`}
            data-testid="walk-booking"
          >
            {booking}
          </div>
        </div>
        <button
          type="button"
          className="walk-skip"
          onClick={() =>
            section.current?.nextElementSibling?.scrollIntoView({
              behavior: "instant",
              block: "start",
            })
          }
        >
          {t(lang, "Skip walkthrough", "Saltar recorrido")}
        </button>
      </div>
    </section>
  );
}
