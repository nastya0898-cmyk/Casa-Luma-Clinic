import { useEffect, useRef, useState } from "react";
import { Link, useHydrated } from "@tanstack/react-router";
import { X, ArrowUpRight } from "lucide-react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "./ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "./ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "./ai-elements/prompt-input";
import { t, type Lang } from "@/lib/clinic";
type ChatMessage = {
  role: "user" | "assistant";
  parts: { type: "text"; text: string }[];
  action?: string;
  specialty?: string;
  doctor?: string;
};
export function LumaChat({
  lang,
  onOpenChange,
}: {
  lang: Lang;
  onOpenChange: (open: boolean) => void;
}) {
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(false);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const inFlight = useRef(false);
  useEffect(() => {
    onOpenChange(open);
  }, [open, onOpenChange]);
  useEffect(() => {
    const avoidBooking = () => {
      const el = launcher.current;
      if (!el) return;
      el.style.bottom = "16px";
      el.style.right = "16px";
      el.style.left = "auto";
      const bookings = [
        ...document.querySelectorAll<HTMLElement>("a.button, .boldline-credit"),
      ].filter(
        (a) => a.classList.contains("boldline-credit") || a.getAttribute("href")?.includes("/book"),
      );
      const intersects = (a: DOMRect, b: DOMRect) =>
        a.left < b.right + 10 &&
        a.right > b.left - 10 &&
        a.top < b.bottom + 10 &&
        a.bottom > b.top - 10;
      if (
        window.innerWidth <= 700 &&
        bookings.some((b) => intersects(el.getBoundingClientRect(), b.getBoundingClientRect()))
      ) {
        el.style.right = "auto";
        el.style.left = "16px";
      }
      for (const b of bookings) {
        const r = b.getBoundingClientRect();
        if (intersects(el.getBoundingClientRect(), r) && r.top > 80)
          el.style.bottom = `${window.innerHeight - r.top + 16}px`;
      }
    };
    avoidBooking();
    window.addEventListener("scroll", avoidBooking, { passive: true });
    window.addEventListener("resize", avoidBooking);
    return () => {
      window.removeEventListener("scroll", avoidBooking);
      window.removeEventListener("resize", avoidBooking);
    };
  }, []);
  useEffect(() => {
    if (open) textarea.current?.focus();
  }, [open]);
  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };
  async function send(text: string) {
    if (inFlight.current || cooldown || !text.trim()) return;
    if (text.length > 500) {
      setError(
        t(lang, "Keep your message under 500 characters.", "Escribe menos de 500 caracteres."),
      );
      return;
    }
    inFlight.current = true;
    setBusy(true);
    setError("");
    setInput("");
    const next: ChatMessage[] = [...messages, { role: "user", parts: [{ type: "text", text }] }];
    setMessages(next);
    textarea.current?.focus();
    try {
      const res = await fetch("/api/luma", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          messages: next.map((m) => ({
            role: m.role,
            content: m.parts.map((p) => p.text).join(""),
          })),
        }),
      });
      if (!res.ok) throw new Error("unavailable");
      const reader = res.body?.getReader();
      if (!reader) throw new Error("unavailable");
      const decoder = new TextDecoder();
      let buffer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let index;
        while ((index = buffer.indexOf("\n")) >= 0) {
          const line = buffer.slice(0, index);
          buffer = buffer.slice(index + 1);
          if (!line) continue;
          const event = JSON.parse(line) as {
            text?: string;
            action?: string;
            specialty?: string;
            doctor?: string;
            error?: boolean;
          };
          if (event.error) throw new Error("unavailable");
          if (event.text)
            setMessages([
              ...next,
              {
                role: "assistant",
                parts: [{ type: "text", text: event.text }],
                ...(event.action ? { action: event.action } : {}),
                ...(event.specialty ? { specialty: event.specialty } : {}),
                ...(event.doctor ? { doctor: event.doctor } : {}),
              },
            ]);
        }
      }
    } catch {
      setError(
        t(
          lang,
          "Luma is unavailable right now. Your message is still here. Try again or contact the clinic.",
          "Luma no está disponible. Tu mensaje sigue aquí. Inténtalo de nuevo o contacta a la clínica.",
        ),
      );
      setInput(text);
    } finally {
      setBusy(false);
      inFlight.current = false;
      setCooldown(true);
      window.setTimeout(() => setCooldown(false), 5000);
      if (open) textarea.current?.focus();
    }
  }
  const greeting = t(
    lang,
    "Hi, I'm Luma, the clinic's AI assistant. I can help with prices, preparing for a visit and booking. I can't give medical advice.",
    "Hola, soy Luma, la asistente de IA de la clínica. Puedo ayudarte con precios, preparación para una visita y reservas. No puedo dar consejos médicos.",
  );
  const suggestions = [
    t(lang, "How much is a first visit?", "¿Cuánto cuesta la primera visita?"),
    t(lang, "What should I bring?", "¿Qué debo traer?"),
    t(lang, "Which doctors speak Spanish?", "¿Qué médicos hablan español?"),
  ];
  return (
    <>
      <button
        data-ready={hydrated ? "true" : "false"}
        className="chat-launcher"
        ref={launcher}
        onClick={() => setOpen(true)}
        aria-label={t(lang, "Chat with Luma", "Hablar con Luma")}
        aria-expanded={open}
      >
        <span className="luma-orb" aria-hidden="true" />
        <span className="launcher-label">{t(lang, "Ask Luma", "Pregunta a Luma")}</span>
      </button>
      {open && (
        <div
          ref={panel}
          className="luma-panel"
          role="dialog"
          aria-modal="true"
          aria-label={t(lang, "Luma clinic assistant", "Luma asistente de la clínica")}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
            if (e.key === "Tab") {
              const items = panel.current?.querySelectorAll<HTMLElement>(
                "button:not(:disabled),a,textarea",
              );
              const first = items?.[0];
              const last = items?.[items.length - 1];
              if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last?.focus();
              } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first?.focus();
              }
            }
          }}
        >
          <div className="luma-header">
            <div>
              <span className={`luma-orb ${busy ? "replying" : ""}`} aria-hidden="true" />
              <div>
                <strong>Luma</strong>
                <small>{t(lang, "A little help, right here.", "Un poco de ayuda, aquí.")}</small>
              </div>
            </div>
            <div>
              <Link className="chat-mobile-book" to="/$lang/book" params={{ lang }} onClick={close}>
                {t(lang, "Book a visit", "Reservar una visita")}
              </Link>
              <button aria-label={t(lang, "Close Luma", "Cerrar Luma")} onClick={close}>
                <X size={19} />
              </button>
            </div>
          </div>
          <Conversation className="chat-scroll">
            <ConversationContent className="chat-content">
              <Message from="assistant">
                <MessageContent className="chat-message">
                  <MessageResponse>{greeting}</MessageResponse>
                  {messages.length === 0 && (
                    <div className="chat-suggestions">
                      {suggestions.map((s) => (
                        <button key={s} onClick={() => send(s)} disabled={busy || cooldown}>
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </MessageContent>
              </Message>
              {messages.map((m, i) => (
                <Message key={i} from={m.role}>
                  <MessageContent
                    className={m.role === "user" ? "chat-message chat-user" : "chat-message"}
                  >
                    <MessageResponse>{m.parts.map((p) => p.text).join("")}</MessageResponse>
                    {m.action && (
                      <Link
                        className="chat-action"
                        to={
                          m.action === "book"
                            ? "/$lang/book"
                            : m.action === "doctors"
                              ? "/$lang/doctors"
                              : m.action === "prices"
                                ? "/$lang/prices"
                                : m.action === "prepare"
                                  ? "/$lang/prepare"
                                  : "/$lang/contact"
                        }
                        params={{ lang }}
                        search={{ specialty: m.specialty ?? "", doctor: m.doctor ?? "" }}
                        onClick={close}
                      >
                        {m.action === "book"
                          ? t(lang, "Book a visit", "Reservar una visita")
                          : m.action === "doctors"
                            ? t(lang, "Meet our doctors", "Ver médicos")
                            : m.action === "prices"
                              ? t(lang, "See prices", "Ver precios")
                              : m.action === "prepare"
                                ? t(lang, "Prepare for your visit", "Prepara tu visita")
                                : t(lang, "Contact the clinic", "Contactar a la clínica")}
                      </Link>
                    )}
                  </MessageContent>
                </Message>
              ))}
              {busy && (
                <p role="status" className="chat-message">
                  {t(lang, "Luma is thinking…", "Luma está pensando…")}
                </p>
              )}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>
          <div className="chat-composer">
            {error && (
              <div role="alert" className="chat-error">
                {error}
                <br />
                <Link to="/$lang/contact" params={{ lang }} onClick={close}>
                  {t(lang, "Contact the clinic", "Contactar a la clínica")}
                </Link>
              </div>
            )}
            <PromptInput onSubmit={(m) => send(m.text)}>
              <PromptInputTextarea
                ref={textarea}
                aria-label={t(lang, "Your message to Luma", "Tu mensaje para Luma")}
                placeholder={t(lang, "Ask about your visit…", "Pregunta sobre tu visita…")}
                value={input}
                maxLength={500}
                onChange={(e) => setInput(e.target.value)}
              />
              <PromptInputFooter className="justify-between">
                <span className="chat-count">
                  {cooldown
                    ? t(lang, "Please wait a moment", "Espera un momento")
                    : `${input.length}/500`}
                </span>
                <PromptInputSubmit
                  aria-label={t(lang, "Send message", "Enviar mensaje")}
                  status={busy ? "submitted" : "ready"}
                  disabled={busy || cooldown || !input.trim()}
                />
              </PromptInputFooter>
            </PromptInput>
          </div>
          <div className="chat-note">
            {t(lang, "AI assistant. No medical advice.", "Asistente de IA. Sin consejos médicos.")}
            <br />
            {t(
              lang,
              "Please don’t share personal or health information.",
              "No compartas información personal o de salud.",
            )}
          </div>
        </div>
      )}
    </>
  );
}
