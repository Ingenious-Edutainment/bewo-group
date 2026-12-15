import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Haushaltskosten berechnen: Überblick und Optimierung | BEWO Group",
  description:
    "Orientierung zu wichtigen Haushaltskosten, dem Kostenüberblick und möglichen Ansätzen zur Optimierung.",
};

export default function HaushaltskostenBerechnenPage() {
  return (
    <ArticlePage
      title="Haushaltskosten berechnen"
      intro="Ein Überblick über regelmäßige Ausgaben hilft dabei, Haushaltskosten besser nachzuvollziehen. Dafür können die eigenen Abrechnungen und Belege geordnet betrachtet werden."
      sections={[
        {
          heading: "Wichtige Kostenarten",
          body: "Zu den laufenden Haushaltskosten können unter anderem Wohnen, Energie, Wasser und weitere regelmäßige Ausgaben gehören. Welche Posten wichtig sind, hängt von der persönlichen Situation ab.",
        },
        {
          heading: "Überblick behalten",
          body: "Eine regelmäßige Übersicht über Einnahmen und Ausgaben macht Veränderungen leichter erkennbar. Es kann hilfreich sein, Kosten nach Kategorien und Abrechnungszeiträumen zu ordnen.",
        },
        {
          heading: "Kosten optimieren",
          body: "Wer die eigenen Ausgaben kennt, kann einzelne Kostenbereiche prüfen und mögliche Anpassungen abwägen. Dabei sollten Bedarf, Vertragsbedingungen und persönliche Umstände berücksichtigt werden.",
        },
      ]}
      relatedLinks={[
        { title: "Wasserverbrauch pro Person", href: "/wasserverbrauch-pro-person" },
        { title: "Wasserkosten pro Quadratmeter", href: "/wasserkosten-pro-qm" },
        { title: "Wasserverbrauch Familie", href: "/wasserverbrauch-familie" },
        { title: "Wasserverbrauch 2 Personen", href: "/wasserverbrauch-2-personen" },
        { title: "Verbrauch senken", href: "/verbrauch-senken" },
        { title: "Wasserkostenrechner", href: "/wasserkostenrechner" },
        { title: "Verbrauchsrechner", href: "/verbrauchsrechner" },
      ]}
    />
  );
}
