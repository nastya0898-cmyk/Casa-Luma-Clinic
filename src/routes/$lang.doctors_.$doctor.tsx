import { DoctorDetail } from "@/components/clinic-detail";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { doctors, doctorName, pageHead } from "@/lib/clinic";
export const Route = createFileRoute("/$lang/doctors_/$doctor")({
  loader: ({ params }) => {
    const item = doctors.find((d) => d.id === params.doctor);
    if (!item) throw notFound();
    return item;
  },
  head: ({ params, loaderData }) => ({
    ...pageHead("doctors", params.lang === "es" ? "es" : "en"),
    meta: [
      ...pageHead("doctors", params.lang === "es" ? "es" : "en").meta,
      {
        title:
          (loaderData ? doctorName(loaderData, params.lang === "es" ? "es" : "en") : "Casa Luma") +
          " | Casa Luma Clinic",
      },
    ],
  }),
  component: Detail,
  notFoundComponent: () => <main className="section">Not found / No encontrado</main>,
  errorComponent: () => <main className="section">Please try again / Inténtalo de nuevo</main>,
});
function Detail() {
  const { lang: locale, doctor } = Route.useParams();
  return <DoctorDetail id={doctor} lang={locale === "es" ? "es" : "en"} />;
}
