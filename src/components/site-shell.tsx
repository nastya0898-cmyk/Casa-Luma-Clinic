import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { t, type Lang } from "@/lib/clinic";
import { LumaChat } from "./luma-chat";
export function SiteShell({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const lang: Lang = location.pathname.startsWith("/es") ? "es" : "en";
  const [chatOpen, setChatOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    document.documentElement.lang = lang;
    setMenu(false);
  }, [lang, location.pathname]);
  const nav = [
    ["specialties", "Specialties", "Especialidades"],
    ["doctors", "Our doctors", "Nuestros médicos"],
    ["prices", "Prices", "Precios"],
    ["about", "About us", "Nosotros"],
  ] as const;
  const opposite = lang === "en" ? "es" : "en";
  const rest = location.pathname.replace(/^\/(en|es)/, "") || "/";
  return (
    <>
      <a href="#main-content" className="skip-link">
        {t(lang, "Skip to content", "Ir al contenido")}
      </a>
      <header className="site-header">
        <Link className="brand" to="/$lang" params={{ lang }}>
          <span className="brand-sun" aria-hidden="true">
            ✳
          </span>
          <span>
            casa luma<small>CLINIC</small>
          </span>
        </Link>
        <nav
          aria-label={t(lang, "Main navigation", "Navegación principal")}
          className={menu ? "nav open" : "nav"}
        >
          {nav.map(([page, en, es]) => (
            <Link key={page} to={`/$lang/${page}`} params={{ lang }}>
              {t(lang, en ?? "", es ?? "")}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link
            to={location.pathname === "/" ? "/$lang" : "."}
            params={(prev) => ({ ...prev, lang: opposite })}
            className="language-switch"
            search={location.search}
          >
            {lang === "en" ? "ES" : "EN"}
          </Link>
          <Link className="button header-book" to="/$lang/book" params={{ lang }}>
            <span className="header-full">{t(lang, "Book a visit", "Reservar una visita")}</span>
            <span className="header-short">{t(lang, "Book a visit", "Reservar")}</span>
          </Link>
          <button
            className="menu-button"
            aria-label={t(lang, "Toggle menu", "Abrir menú")}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <div className={chatOpen ? "site-content chat-open" : "site-content"}>
        {children}
        <footer>
          <div className="footer-top">
            <Link className="brand" to="/$lang" params={{ lang }}>
              <span className="brand-sun" aria-hidden="true">
                ✳
              </span>
              <span>
                casa luma<small>CLINIC</small>
              </span>
            </Link>
            <p>
              {t(
                lang,
                "Four specialties. Six doctors. Los Angeles.",
                "Cuatro especialidades. Seis médicos. Los Ángeles.",
              )}
            </p>
            <Link to="/$lang/prepare" params={{ lang }}>
              {t(lang, "Prepare for your visit", "Prepara tu visita")}
            </Link>
            <Link to="/$lang/contact" params={{ lang }}>
              {t(lang, "Contact", "Contacto")}
            </Link>
          </div>
          <div className="footer-bottom">
            <span>
              {t(
                lang,
                "Concept project. The clinic, doctors and prices are fictional.",
                "Proyecto conceptual. La clínica, los médicos y los precios son ficticios.",
              )}
            </span>
            <div>
              <Link to="/$lang/privacy" params={{ lang }}>
                {t(lang, "Privacy", "Privacidad")}
              </Link>
              <Link to="/$lang/legal" params={{ lang }}>
                {t(lang, "Legal", "Aviso legal")}
              </Link>
            </div>
            <a
              className="boldline-credit"
              href="https://boldlinesmm.com/en"
              target="_blank"
              rel="noopener"
            >
              {t(lang, "Created by", "Creado por")} <strong>Boldline</strong>
            </a>
          </div>
        </footer>
      </div>
      <LumaChat lang={lang} onOpenChange={setChatOpen} />
    </>
  );
}
