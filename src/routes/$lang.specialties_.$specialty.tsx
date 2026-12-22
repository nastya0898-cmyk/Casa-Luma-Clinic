import { SpecialtyDetail } from "@/components/clinic-detail";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { specialties, specialties as allSpecialties, t, pageHead } from "@/lib/clinic";
export const Route = createFileRoute("/$lang/specialties_/$specialty")({
  loader: ({ params }) => {
    const item = specialties.find((d) => d.id === params.specialty);
    if (!item) throw notFound();
    return item;
  },
  head: ({ params, loaderData }) => ({
    ...pageHead("specialties", params.lang === "es" ? "es" : "en"),
    meta: [
      ...pageHead("specialties", params.lang === "es" ? "es" : "en").meta,
      {
        title:
          (loaderData ? loaderData[params.lang === "es" ? "es" : "en"] : "Casa Luma") +
          " | Casa Luma Clinic",
      },
    ],
  }),
  component: Detail,
  notFoundComponent: () => <main className="section">Not found / No encontrado</main>,
  errorComponent: () => <main className="section">Please try again / Inténtalo de nuevo</main>,
});
function Detail() {
  const { lang: locale, specialty } = Route.useParams();
  return <SpecialtyDetail id={specialty} lang={locale === "es" ? "es" : "en"} />;
}
