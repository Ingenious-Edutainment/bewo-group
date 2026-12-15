import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Wasserkosten pro Quadratmeter | BEWO Group",
  description:
    "Informationen zu durchschnittlichen Wasserkosten, Einflussfaktoren und Vergleichsmöglichkeiten.",
};

export default function WasserkostenProQmPage() {
  return (
    <ArticlePage
      title="Wasserkosten pro Quadratmeter"
      intro="Wasserkosten lassen sich je nach Abrechnung und Wohnsituation unterschiedlich betrachten. Ein Vergleich sollte die individuellen Bedingungen berücksichtigen."
      sections={[
        {
          heading: "Durchschnittliche Wasserkosten",
          body: "Die Kosten unterscheiden sich regional und hängen vom Verbrauch sowie den örtlichen Preisen ab. Ein einzelner Orientierungswert bildet nicht jede Wohnsituation ab.",
        },
        {
          heading: "Einflussfaktoren",
          body: "Neben der Zahl der Bewohner können Nutzungsgewohnheiten, Ausstattung und örtliche Preise die Wasserkosten beeinflussen. Auch die Abrechnung kann weitere Bestandteile enthalten.",
        },
        {
          heading: "Vergleichsmöglichkeiten",
          body: "Für eine Einordnung können Sie Abrechnungszeiträume und Verbrauchswerte Ihres Haushalts vergleichen. Der Wasserkostenrechner schätzt Kosten auf Basis von Verbrauch und Preis pro Kubikmeter.",
        },
      ]}
      relatedLinks={[
        { title: "Wasserverbrauch pro Person", href: "/wasserverbrauch-pro-person" },
        { title: "Wasserverbrauch Familie", href: "/wasserverbrauch-familie" },
        { title: "Wasserverbrauch 2 Personen", href: "/wasserverbrauch-2-personen" },
        { title: "Haushaltskosten berechnen", href: "/haushaltskosten-berechnen" },
        { title: "Verbrauch senken", href: "/verbrauch-senken" },
        { title: "Wasserkostenrechner", href: "/wasserkostenrechner" },
        { title: "Verbrauchsrechner", href: "/verbrauchsrechner" },
      ]}
    />
  );
}
