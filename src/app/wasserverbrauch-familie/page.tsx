import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Wasserverbrauch Familie: Einflussfaktoren und Spartipps | BEWO Group",
  description:
    "Orientierung zum Wasserverbrauch von Familien, wichtigen Einflussfaktoren und praktischen Spartipps.",
};

export default function WasserverbrauchFamiliePage() {
  return (
    <ArticlePage
      title="Wasserverbrauch Familie"
      intro="Der Wasserverbrauch einer Familie hängt von Haushaltsgröße, Alltag und Ausstattung ab. Die eigenen Verbrauchswerte helfen dabei, die Situation besser einzuschätzen."
      sections={[
        {
          heading: "Typischer Familienverbrauch",
          body: "Der Verbrauch kann je nach Anzahl und Alter der Personen sowie den Gewohnheiten im Haushalt variieren. Daher ist der individuelle Jahreswert aussagekräftiger als eine pauschale Annahme.",
        },
        {
          heading: "Einflussfaktoren",
          body: "Duschen und Baden, Wäsche, Geschirrspülen und Gartenbewässerung können den Bedarf beeinflussen. Auch wassersparende Geräte und Armaturen wirken sich auf die Nutzung aus.",
        },
        {
          heading: "Spartipps",
          body: "Volle Wasch- und Spülmaschinenladungen, kürzere Duschzeiten und das Prüfen auf tropfende Hähne sind einfache Ansätze, Wasser bewusster zu nutzen.",
        },
      ]}
      relatedLinks={[
        { title: "Wasserverbrauch pro Person", href: "/wasserverbrauch-pro-person" },
        { title: "Wasserkosten pro Quadratmeter", href: "/wasserkosten-pro-qm" },
        { title: "Wasserverbrauch 2 Personen", href: "/wasserverbrauch-2-personen" },
        { title: "Haushaltskosten berechnen", href: "/haushaltskosten-berechnen" },
        { title: "Verbrauch senken", href: "/verbrauch-senken" },
        { title: "Wasserkostenrechner", href: "/wasserkostenrechner" },
        { title: "Verbrauchsrechner", href: "/verbrauchsrechner" },
      ]}
    />
  );
}
