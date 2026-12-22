import { describe, expect, it } from "vitest";
import { classifyLocally } from "@/lib/luma.server";
import { replyFor, intentSchema } from "@/lib/luma-safety";

const ask = (content: string, lang: "en" | "es" = "en") =>
  classifyLocally({ lang, messages: [{ role: "user", content }] });

describe("Luma built-in classifier", () => {
  it("answers the three suggested questions", () => {
    expect(ask("How much is a first visit?").intent).toBe("prices");
    expect(ask("What should I bring?").intent).toBe("preparation");
    expect(ask("Which doctors speak Spanish?")).toMatchObject({
      intent: "doctors",
      language: "Spanish",
      lang: "en",
    });
  });
  it("understands Spanish and replies in Spanish", () => {
    const result = ask("¿Qué médicos hablan español?", "en");
    expect(result).toMatchObject({ intent: "doctors", language: "Spanish", lang: "es" });
    expect(replyFor(intentSchema.parse(result)).text).toContain("Dra. Elena Rivera");
    expect(ask("¿Cuánto cuesta una primera visita?").intent).toBe("prices");
    expect(ask("¿Dónde puedo estacionar?").intent).toBe("directions");
  });
  it("preselects a doctor or specialty for booking", () => {
    expect(ask("Book a visit with Dr. Reed")).toMatchObject({
      intent: "booking",
      doctor: "oliver-reed",
    });
    expect(ask("I want a dermatology appointment")).toMatchObject({
      intent: "booking",
      specialty: "dermatology",
    });
  });
  it("covers hours, cancellation and directions", () => {
    expect(ask("When are you open?").intent).toBe("hours");
    expect(ask("How do I cancel my appointment?").intent).toBe("cancellation");
    expect(ask("Is there parking?").intent).toBe("directions");
  });
  it("answers greetings, thanks and requests for a person", () => {
    for (const text of ["hi", "Hello there!", "Hola", "Good morning"])
      expect(ask(text).intent).toBe("greeting");
    for (const text of ["thanks", "Thank you so much", "gracias"])
      expect(ask(text).intent).toBe("thanks");
    expect(ask("Can I talk to a real person?").intent).toBe("person");
    expect(ask("Hi, how much is a first visit?").intent).toBe("prices");
    expect(replyFor(intentSchema.parse(ask("hola", "en")))).toMatchObject({ action: "" });
    expect(ask("hola", "en").lang).toBe("es");
  });
  it("never invents insurance or unrelated answers", () => {
    expect(ask("Do you take my insurance?").intent).toBe("unknown");
    expect(ask("Tell me a joke").intent).toBe("unknown");
  });
});
