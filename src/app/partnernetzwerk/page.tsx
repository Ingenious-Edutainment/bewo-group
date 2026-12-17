import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { partners } from "../../data/partners";

export const metadata: Metadata = {
  title: "Partnernetzwerk | BEWO Group",
  description:
    "Entdecken Sie das Partnernetzwerk von BEWO Group mit digitalen Plattformen für Transparenz, Aufklärung und fundierte Entscheidungen.",
  alternates: {
    canonical: "https://bewo-group.com/partnernetzwerk",
  },
};

export default function PartnernetzwerkPage() {
  return (
    <main className="flex-1 bg-slate-50">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-300">
            BEWO Group · Gemeinsam mehr verstehen
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Partnernetzwerk
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-blue-100">
            Gemeinsam für Transparenz, Wissen und digitale Verantwortung.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="max-w-4xl">
          <p className="text-base leading-7 text-slate-700">
            BEWO Group verbindet sich mit digitalen Projekten, die Wissen
            verständlich vermitteln, Transparenz fördern und Menschen bei
            informierten Entscheidungen unterstützen. Unser Partnernetzwerk
            vereint unterschiedliche Kompetenzen und gemeinsame Werte. Der
            Bereich soll langfristig weitere Partner aufnehmen können.
          </p>
        </div>

        <div className="mt-8 grid gap-6">
          {partners.map((partner) => (
            <article
              key={partner.id}
              className="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
                <div className="min-w-0">
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`PreSalesMe.me extern öffnen: ${partner.logoAlt}`}
                    className="inline-flex min-h-24 w-full max-w-xl items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  >
                    <Image
                      src={partner.logo}
                      alt={partner.logoAlt}
                      width={517}
                      height={147}
                      sizes="(max-width: 640px) 100vw, 520px"
                      className="h-auto w-full max-w-md object-contain"
                    />
                  </a>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {partner.slogan}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-green-700">
                    Partner
                  </p>
                  <h2 className="mt-2 break-words text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-3xl">
                    {partner.heading}
                  </h2>
                  <p className="mt-4 text-base leading-7 text-slate-700">
                    {partner.shortDescription}
                  </p>

                  <h3 className="mt-6 font-bold text-slate-950">Schwerpunkte</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {partner.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-950"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>

                  <details className="mt-6 rounded-2xl border border-slate-200 p-4">
                    <summary className="cursor-pointer font-semibold text-blue-900">
                      Vollständige Beschreibung
                    </summary>
                    <div className="mt-3 space-y-3 text-sm leading-7 text-slate-700">
                      {partner.description.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </details>

                  <div className="mt-5">
                    <h3 className="font-bold text-slate-950">
                      Transparenzmerkmale
                    </h3>
                    <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-700">
                      {partner.trustFeatures.map((feature) => (
                        <li key={feature} className="flex gap-2">
                          <span aria-hidden="true" className="font-bold text-green-700">
                            •
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      Beschreibungen von Arbeitsweisen und Ressourcen; keine
                      unabhängigen Zertifizierungen oder Sicherheitsgarantien.
                    </p>
                  </div>

                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  >
                    PreSalesMe.me entdecken
                    <span aria-hidden="true" className="ml-2">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm leading-6 text-slate-600">
          Die Aufnahme in das Partnernetzwerk ist keine Empfehlung für
          Finanzentscheidungen und keine Bestätigung oder Garantie für die
          Leistungen eines Partners.
        </p>
        <Link
          href="/knowledge-center"
          className="mt-5 inline-flex font-semibold text-blue-800 underline underline-offset-4"
        >
          Mehr im Knowledge Center
        </Link>
      </section>
    </main>
  );
}
