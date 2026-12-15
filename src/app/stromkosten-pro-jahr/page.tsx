import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Stromkosten pro Jahr: Verbrauch und Preis verstehen | BEWO Group",
  description:
    "Erfahren Sie, wie Stromverbrauch und Preis die jährlichen Stromkosten bestimmen und welche Optimierungsmöglichkeiten bestehen.",
};

export default function StromkostenProJahrPage() {
  return (
    <ArticlePage
      title="Stromkosten pro Jahr"
      intro="Die jährlichen Stromkosten ergeben sich vor allem aus dem Verbrauch und dem Preis je Kilowattstunde. Die eigene Abrechnung bietet eine Grundlage, um Kosten und Verbrauch nachzuvollziehen."
      sections={[
        {
          heading: "Zusammensetzung der Stromkosten",
          body: "Die Kostenrechnung berücksichtigt den verbrauchten Strom und den vereinbarten Preis. Je nach Tarif können weitere Bestandteile wie ein fester Grundpreis hinzukommen.",
        },
        {
          heading: "Verbrauch und Preis",
          body: "Ein höherer Verbrauch oder ein anderer Preis je Kilowattstunde wirkt sich auf die Jahreskosten aus. Für eine einfache Orientierung können Jahresverbrauch und Arbeitspreis miteinander multipliziert werden.",
        },
        {
          heading: "Möglichkeiten zur Optimierung",
          body: "Den eigenen Verbrauch regelmäßig zu prüfen und Geräte bewusst zu nutzen, kann Ansatzpunkte zur Optimierung zeigen. Der Stromkostenrechner schätzt die jährlichen Kosten anhand von Verbrauch und Preis.",
        },
      ]}
      relatedLinks={[
        { title: "Heizkosten 2026", href: "/heizkosten-2026" },
        { title: "Heizkosten pro Quadratmeter", href: "/heizkosten-pro-qm" },
        { title: "Heizkosten senken", href: "/heizkosten-senken" },
        { title: "Heizkosten Wohnung", href: "/heizkosten-wohnung" },
        { title: "Heizkosten Haus", href: "/heizkosten-haus" },
        { title: "Stromverbrauch Haushalt", href: "/stromverbrauch-haushalt" },
        { title: "Heizkostenrechner", href: "/heizkostenrechner" },
        { title: "Stromkostenrechner", href: "/stromkostenrechner" },
      ]}
    />
  );
}
