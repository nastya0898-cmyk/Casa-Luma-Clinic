import { createFileRoute } from "@tanstack/react-router";
import { ClinicPage } from "@/components/clinic-page";
import { pageHead } from "@/lib/clinic";
export const Route = createFileRoute("/")({
  head: () => pageHead("home", "en"),
  component: () => <ClinicPage />,
});
