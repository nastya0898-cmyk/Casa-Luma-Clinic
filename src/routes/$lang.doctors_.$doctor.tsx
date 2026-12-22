import { DoctorDetail } from "@/components/clinic-detail";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { doctors, doctorName, pageHead } from "@/lib/clinic";
import { profileFor } from "@/lib/clinic-profiles";
export const Route = createFileRoute("/$lang/doctors_/$doctor")({
  loader: ({ params }) => {
    const item = doctors.find((d) => d.id === params.doctor);
    if (!item) throw notFound();
    return item;
  },
  head: ({ params, loaderData }) => {
    const lang = params.lang === "es" ? "es" : "en";
    if (!loaderData) return pageHead("doctors", lang);
    return pageHead("doctors", lang, {
      title: doctorName(loaderData, lang),
      description: profileFor(loaderData.id)?.[lang] ?? "",
      path: `/doctors/${loaderData.id}`,
    });
  },
  component: Detail,
  notFoundComponent: () => <main className="section">Not found / No encontrado</main>,
  errorComponent: () => <main className="section">Please try again / Inténtalo de nuevo</main>,
});
function Detail() {
  const { lang: locale, doctor } = Route.useParams();
  return <DoctorDetail id={doctor} lang={locale === "es" ? "es" : "en"} />;
}
