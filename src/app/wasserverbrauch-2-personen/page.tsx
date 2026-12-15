import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Wasserverbrauch bei 2 Personen | BEWO Group",
  description:
    "Informationen zum Wasserverbrauch eines Zweipersonenhaushalts, zu Kostenfaktoren und Einsparmöglichkeiten.",
};

export default function WasserverbrauchZweiPersonenPage() {
  return (
    <ArticlePage
      title="Wasserverbrauch 2 Personen"
      intro="In einem Zweipersonenhaushalt hängt der Wasserverbrauch von den täglichen Gewohnheiten und der Ausstattung ab. Die eigenen Abrechnungen bieten eine Grundlage für den Überblick."
      sections={[
        {
          heading: "Durchschnittlicher Verbrauch",
          body: "Der Verbrauch variiert je nach Wohnsituation, Geräten und Nutzung. Ein individueller Wert lässt sich am besten anhand des eigenen Zählerstands oder der Abrechnung nachvollziehen.",
        },
        {
          heading: "Kostenfaktoren",
          body: "Die Kosten richten sich nach dem Verbrauch und den lokalen Preisen. Abrechnungsbedingungen und weitere Kostenbestandteile können ebenfalls eine Rolle spielen.",
        },
        {
          heading: "Einsparmöglichkeiten",
          body: "Bewusstes Duschen, effiziente Geräte und das Vermeiden unnötigen Wasserlaufs können helfen, den Verbrauch im Alltag zu reduzieren.",
        },
      ]}
      relatedLinks={[
        { title: "Wasserverbrauch pro Person", href: "/wasserverbrauch-pro-person" },
        { title: "Wasserkosten pro Quadratmeter", href: "/wasserkosten-pro-qm" },
        { title: "Wasserverbrauch Familie", href: "/wasserverbrauch-familie" },
        { title: "Haushaltskosten berechnen", href: "/haushaltskosten-berechnen" },
        { title: "Verbrauch senken", href: "/verbrauch-senken" },
        { title: "Wasserkostenrechner", href: "/wasserkostenrechner" },
        { title: "Verbrauchsrechner", href: "/verbrauchsrechner" },
      ]}
    />
  );
}
