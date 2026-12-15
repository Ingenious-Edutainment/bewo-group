import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Heizkosten Haus: Verbrauch und Einsparmöglichkeiten | BEWO Group",
  description:
    "Informationen zu Einflussgrößen, Heizverbrauch und Einsparmöglichkeiten bei den Heizkosten eines Hauses.",
};

export default function HeizkostenHausPage() {
  return (
    <ArticlePage
      title="Heizkosten Haus"
      intro="Die Heizkosten eines Hauses werden von Gebäude, Heiztechnik und Nutzung beeinflusst. Mit einem besseren Verständnis des Verbrauchs lassen sich Kosten gezielter einordnen."
      sections={[
        {
          heading: "Einflussgrößen",
          body: "Gebäudegröße, Dämmstandard, Bauweise, Heizsystem, Energiequelle und gewünschte Raumtemperaturen wirken sich auf den Heizbedarf aus. Auch Witterung und Wartungszustand können eine Rolle spielen.",
        },
        {
          heading: "Verbrauch",
          body: "Der Verbrauch hängt sowohl von den Eigenschaften des Hauses als auch vom Alltag der Bewohner ab. Ein Vergleich über längere Zeiträume kann helfen, Veränderungen zu erkennen, sofern die Rahmenbedingungen berücksichtigt werden.",
        },
        {
          heading: "Einsparmöglichkeiten",
          body: "Bedarfsgerechtes Heizen, bewusstes Lüften und eine passend eingestellte Heizungsanlage können den Energieeinsatz unterstützen. Bei Fragen zur Anlage oder Gebäudehülle kann fachkundige Beratung sinnvoll sein.",
        },
      ]}
      faqs={[
        {
          question: "Warum sind Heizkosten im Haus unterschiedlich?",
          answer:
            "Häuser unterscheiden sich etwa bei Größe, Dämmung, Heiztechnik und Nutzung. Auch Energiepreise und Witterung können zu abweichenden Kosten führen.",
        },
        {
          question: "Welche Faktoren beeinflussen den Verbrauch?",
          answer:
            "Einfluss haben unter anderem Gebäudehülle, Heizungsanlage, Außentemperaturen und die gewählten Raumtemperaturen.",
        },
        {
          question: "Welche Einsparpotenziale gibt es?",
          answer:
            "Bedarfsgerechtes Heizen und Lüften sowie eine passende Einstellung der Heizungsanlage sind mögliche Ansätze. Für größere Maßnahmen kann eine fachkundige Einschätzung helfen.",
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
        { title: "Heizkosten Wohnung", href: "/heizkosten-wohnung" },
        { title: "Heizkostenrechner", href: "/heizkostenrechner" },
        { title: "Stromkostenrechner", href: "/stromkostenrechner" },
      ]}
    />
  );
}
