import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Verbrauch senken: Energie und Wasser bewusst nutzen | BEWO Group",
  description:
    "Praktische Orientierung zum Senken des Energie- und Wasserverbrauchs sowie zu nachhaltiger Optimierung im Alltag.",
};

export default function VerbrauchSenkenPage() {
  return (
    <ArticlePage
      title="Verbrauch senken"
      intro="Ein bewusster Umgang mit Energie und Wasser kann helfen, den eigenen Verbrauch besser zu verstehen und mögliche Veränderungen im Alltag zu erkennen."
      sections={[
        {
          heading: "Energie sparen",
          body: "Bedarfsgerechtes Heizen, effiziente Beleuchtung und ein bewusster Umgang mit elektrischen Geräten sind mögliche Ansatzpunkte, um Energie im Alltag sparsamer einzusetzen.",
        },
        {
          heading: "Wasser sparen",
          body: "Kürzere Duschzeiten, volle Maschinenladungen und das Beheben undichter Wasserhähne können dazu beitragen, Wasser bewusster zu nutzen.",
        },
        {
          heading: "Nachhaltig optimieren",
          body: "Wer Verbrauchswerte regelmäßig überprüft, kann Veränderungen nachvollziehen und Maßnahmen passend zum eigenen Haushalt auswählen. Kleine, dauerhaft umsetzbare Schritte können dabei sinnvoll sein.",
        },
      ]}
      relatedLinks={[
        { title: "Wasserverbrauch pro Person", href: "/wasserverbrauch-pro-person" },
        { title: "Wasserkosten pro Quadratmeter", href: "/wasserkosten-pro-qm" },
        { title: "Wasserverbrauch Familie", href: "/wasserverbrauch-familie" },
        { title: "Wasserverbrauch 2 Personen", href: "/wasserverbrauch-2-personen" },
        { title: "Haushaltskosten berechnen", href: "/haushaltskosten-berechnen" },
        { title: "Wasserkostenrechner", href: "/wasserkostenrechner" },
        { title: "Verbrauchsrechner", href: "/verbrauchsrechner" },
      ]}
    />
  );
}
