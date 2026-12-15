import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Heizkosten Wohnung: Faktoren und Spartipps | BEWO Group",
  description:
    "Erfahren Sie, welche Faktoren die Heizkosten einer Wohnung beeinflussen und wie Sie den Verbrauch bewusster einschätzen.",
};

export default function HeizkostenWohnungPage() {
  return (
    <ArticlePage
      title="Heizkosten Wohnung"
      intro="Heizkosten in einer Wohnung hängen von mehreren Bedingungen ab. Ein Blick auf Gebäude, Heizverhalten und Energiepreis hilft, den eigenen Verbrauch besser einzuordnen."
      sections={[
        {
          heading: "Welche Faktoren beeinflussen Heizkosten?",
          body: "Eine Rolle spielen unter anderem Wohnfläche, Dämmung, Lage der Wohnung im Gebäude, Heizungsanlage, gewünschte Raumtemperatur und der jeweilige Energiepreis.",
        },
        {
          heading: "Durchschnittliche Kosten",
          body: "Ein allgemeiner Durchschnitt lässt sich nicht ohne Weiteres auf einzelne Wohnungen übertragen. Gebäudezustand, Wetter, Abrechnung und individuelles Heizverhalten können die tatsächlichen Kosten deutlich beeinflussen.",
        },
        {
          heading: "Spartipps",
          body: "Regelmäßiges, bedarfsgerechtes Heizen und Lüften sowie das Freihalten der Heizkörper können helfen, Energie bewusster zu nutzen. Prüfen Sie außerdem Ihre Abrechnung und die Einstellungen der Heizung.",
        },
      ]}
      faqs={[
        {
          question: "Wovon hängen Heizkosten ab?",
          answer:
            "Heizkosten werden unter anderem von Wohnfläche, Gebäudezustand, Heizsystem, Energiepreis, Wetter und individuellem Heizverhalten beeinflusst.",
        },
        {
          question: "Wie lassen sich Heizkosten senken?",
          answer:
            "Bedarfsgerechtes Heizen, bewusstes Lüften und freie Heizkörper können helfen, Energie gezielter einzusetzen. Welche Maßnahmen passen, hängt von der Wohnung ab.",
        },
        {
          question: "Sind Heizkosten nach Wohnfläche unterschiedlich?",
          answer:
            "Die Wohnfläche beeinflusst den Wärmebedarf, ist aber nicht der einzige Faktor. Gebäudezustand, Lage der Wohnung und Nutzung wirken sich ebenfalls aus.",
        },
      ]}
      relatedLinks={[
        { title: "Heizkosten 2026", href: "/heizkosten-2026" },
        {
          title: "Heizkosten pro Quadratmeter",
          href: "/heizkosten-pro-qm",
        },
        { title: "Heizkosten senken", href: "/heizkosten-senken" },
        {
          title: "Stromverbrauch Haushalt",
          href: "/stromverbrauch-haushalt",
        },
        { title: "Stromkosten pro Jahr", href: "/stromkosten-pro-jahr" },
        { title: "Heizkosten Haus", href: "/heizkosten-haus" },
        { title: "Heizkostenrechner", href: "/heizkostenrechner" },
        { title: "Stromkostenrechner", href: "/stromkostenrechner" },
      ]}
    />
  );
}
