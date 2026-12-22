import { createFileRoute } from "@tanstack/react-router";
import { ClinicPage } from "@/components/clinic-page";
import { pageHead } from "@/lib/clinic";
export const Route = createFileRoute("/$lang/specialties")({
  validateSearch: (
    s: Record<string, unknown>,
  ): { specialty?: string; doctor?: string; language?: string } => ({
    ...(typeof s["specialty"] === "string" ? { specialty: s["specialty"] } : {}),
    ...(typeof s["doctor"] === "string" ? { doctor: s["doctor"] } : {}),
    ...(typeof s["language"] === "string" ? { language: s["language"] } : {}),
  }),
  head: ({ params }) => pageHead("specialties", params.lang === "es" ? "es" : "en"),
  component: () => <ClinicPage page="specialties" />,
});
