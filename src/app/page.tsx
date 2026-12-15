import CategoryCard from "../components/ui/CategoryCard";
import Image from "next/image";
import AdPlaceholder from "../components/advertising/AdPlaceholder";
import Link from "next/link";

const categories = [
  {
    id: "wohnen",
    href: "/wohnen",
    icon: "🏠",
    title: "Wohnen",
    description:
      "Infos und Rechner rund um Wohnfläche, Miete und Nebenkosten.",
  },
  {
    id: "energie",
    href: "/energie",
    icon: "🔥",
    title: "Energie",
    description:
      "Rechner für Heizkosten, Stromkosten und Energieverbrauch.",
  },
  {
    id: "verbrauch",
    href: "/verbrauch",
    icon: "📊",
    title: "Verbrauch",
    description: "Verbrauch analysieren und Kosten besser verstehen.",
  },
  {
    id: "pflege",
    href: "/pflege",
    icon: "👵",
    title: "Pflege",
    description:
      "Informationen und Rechner rund um Pflegegrad und Pflegekosten.",
  },
  {
    id: "uvi-center",
    href: "/uvi",
    icon: "📈",
    title: "UVI Hub",
    description: "Verbrauch verstehen statt nur bezahlen.",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-900 via-slate-950 to-slate-950"
          />
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-32">
            <div>
              <div className="inline-flex rounded-xl bg-white px-4 py-3">
                <Image
                  src="/logos/bewo-group-slogan.png"
                  alt="BEWO Group – Bewusstes Wohnen mit Bedacht"
                  width={1023}
                  height={299}
                  priority
                  className="h-auto w-64 sm:w-80"
                />
              </div>
              <h1 className="sr-only">BEWO Group – Bewusstes Wohnen mit Bedacht</h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                Ihre Haushaltsanalyse-Plattform für Wohnen, Energie, Verbrauch und Pflege.
                Entdecken Sie Ihren UVI, interne Benchmark-Einordnungen, Empfehlungen und
                vereinfachte Szenarien an einem Ort.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/haushalts-dashboard" className="inline-flex min-h-12 items-center rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800">
                  Haushalts-Dashboard starten
                </Link>
                <Link href="/knowledge-center" className="inline-flex min-h-12 items-center rounded-xl border border-white/60 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">
                  Knowledge Center
                </Link>
              </div>
            </div>
          </div>
      </section>

      <div className="bg-white px-5 py-8 sm:px-8 sm:py-10">
        <AdPlaceholder slotName="homepage-after-hero" />
      </div>

      <section
        id="kategorien"
        className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-700">
              Alles Wichtige auf einen Blick
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Entdecken Sie Ihre Themen
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Verständliche Informationen und praktische Rechner für
              bewusste Entscheidungen rund ums Wohnen.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} {...category} />
            ))}
          </div>
        </div>
      </section>
      <div className="bg-white px-5 py-8 sm:px-8 sm:py-10">
        <AdPlaceholder slotName="homepage-after-categories" />
      </div>
    </main>
  );
}
