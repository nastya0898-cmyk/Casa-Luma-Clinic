import { SpecialtyDetail } from "@/components/clinic-detail";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { specialties, t, pageHead } from "@/lib/clinic";
import { visitPrices } from "@/lib/clinic-profiles";
export const Route = createFileRoute("/$lang/specialties_/$specialty")({
  loader: ({ params }) => {
    const item = specialties.find((d) => d.id === params.specialty);
    if (!item) throw notFound();
    return item;
  },
  head: ({ params, loaderData }) => {
    const lang = params.lang === "es" ? "es" : "en";
    if (!loaderData) return pageHead("specialties", lang);
    const price = visitPrices(loaderData.id)[0];
    return pageHead("specialties", lang, {
      title: loaderData[lang],
      description: t(
        lang,
        `${loaderData.description} ${price?.minutes} minutes, $${price?.usd}, at Casa Luma in Los Angeles.`,
        `${loaderData.descEs} ${price?.minutes} minutos, $${price?.usd}, en Casa Luma, Los Ángeles.`,
      ),
      path: `/specialties/${loaderData.id}`,
    });
  },
  component: Detail,
  notFoundComponent: () => <main className="section">Not found / No encontrado</main>,
  errorComponent: () => <main className="section">Please try again / Inténtalo de nuevo</main>,
});
function Detail() {
  const { lang: locale, specialty } = Route.useParams();
  return <SpecialtyDetail id={specialty} lang={locale === "es" ? "es" : "en"} />;
}
