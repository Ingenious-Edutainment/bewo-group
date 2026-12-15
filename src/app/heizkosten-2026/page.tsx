import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Heizkosten 2026: Planung und Einflussfaktoren | BEWO Group",
  description:
    "Orientierung zur Planung der Heizkosten 2026 und zu den Faktoren, die den persönlichen Energieaufwand beeinflussen.",
};

export default function Heizkosten2026Page() {
  return (
    <ArticlePage
      title="Heizkosten 2026"
      intro="Wie sich Heizkosten entwickeln, hängt von persönlichen und allgemeinen Einflussfaktoren ab. Eine vorausschauende Planung hilft, den eigenen Energieaufwand besser einzuordnen."
      sections={[
        {
          heading: "Entwicklung der Heizkosten",
          body: "Heizkosten können sich durch Änderungen beim Energiepreis, beim Verbrauch oder bei der Abrechnung verändern. Für die persönliche Planung ist daher die eigene Verbrauchs- und Kostensituation besonders relevant.",
        },
        {
          heading: "Einflussfaktoren",
          body: "Wohnfläche, Gebäudezustand, Heizsystem, Wetter und individuelles Heizverhalten wirken sich auf den Energiebedarf aus. Auch der vereinbarte Preis des jeweiligen Energieträgers beeinflusst die Kosten.",
        },
        {
          heading: "Planung der Energiekosten",
          body: "Vorjahreswerte und aktuelle Abrechnungen können als Orientierung für die persönliche Haushaltsplanung dienen. Eine einfache Schätzung bietet der Heizkostenrechner; sie ersetzt keine individuelle Abrechnung.",
        },
      ]}
      relatedLinks={[
        { title: "Heizkosten pro Quadratmeter", href: "/heizkosten-pro-qm" },
        { title: "Heizkosten senken", href: "/heizkosten-senken" },
        { title: "Heizkosten Wohnung", href: "/heizkosten-wohnung" },
        { title: "Heizkosten Haus", href: "/heizkosten-haus" },
        { title: "Stromverbrauch Haushalt", href: "/stromverbrauch-haushalt" },
        { title: "Stromkosten pro Jahr", href: "/stromkosten-pro-jahr" },
        { title: "Heizkostenrechner", href: "/heizkostenrechner" },
        { title: "Stromkostenrechner", href: "/stromkostenrechner" },
      ]}
    />
  );
}
