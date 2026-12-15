import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Heizkosten senken: Verbrauch bewusst reduzieren | BEWO Group",
  description:
    "Praktische Orientierung zu Heizverhalten, Energieeinsparung und langfristigen Maßnahmen gegen hohe Heizkosten.",
};

export default function HeizkostenSenkenPage() {
  return (
    <ArticlePage
      title="Heizkosten senken"
      intro="Ein bewusster Umgang mit Wärme kann helfen, den Energieverbrauch im Alltag zu beeinflussen. Welche Maßnahmen sinnvoll sind, hängt von Wohnung, Gebäude und Heizsystem ab."
      sections={[
        {
          heading: "Heizverhalten optimieren",
          body: "Bedarfsgerechte Raumtemperaturen, freie Heizkörper und regelmäßiges kurzes Lüften unterstützen einen bewussten Umgang mit der Heizung. Die passende Einstellung kann je nach Raum und Nutzung variieren.",
        },
        {
          heading: "Energie sparen",
          body: "Auch kleine Gewohnheiten können den Wärmebedarf beeinflussen. Türen zwischen unterschiedlich beheizten Räumen geschlossen zu halten und unnötiges Heizen zu vermeiden sind mögliche Ansätze.",
        },
        {
          heading: "Langfristige Maßnahmen",
          body: "Dämmung, moderne Heiztechnik oder eine fachliche Prüfung der Anlage können langfristige Optionen sein. Vor größeren Änderungen empfiehlt sich eine Bewertung der individuellen Gebäudesituation.",
        },
      ]}
      relatedLinks={[
        { title: "Heizkosten 2026", href: "/heizkosten-2026" },
        { title: "Heizkosten pro Quadratmeter", href: "/heizkosten-pro-qm" },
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
