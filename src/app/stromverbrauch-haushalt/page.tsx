import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Stromverbrauch im Haushalt: Faktoren und Einsparpotenziale | BEWO Group",
  description:
    "Informationen zu typischen Einflussfaktoren und Einsparpotenzialen beim Stromverbrauch im Haushalt.",
};

export default function StromverbrauchHaushaltPage() {
  return (
    <ArticlePage
      title="Stromverbrauch Haushalt"
      intro="Der Stromverbrauch eines Haushalts hängt von Geräten, Haushaltsgröße und täglichen Gewohnheiten ab. Ein Blick auf den eigenen Verbrauch kann mögliche Ansatzpunkte sichtbar machen."
      sections={[
        {
          heading: "Typische Stromverbräuche",
          body: "Der Verbrauch unterscheidet sich je nach Anzahl der Personen, Wohnsituation und Ausstattung. Deshalb ist der eigene Jahresverbrauch eine hilfreiche Grundlage für die persönliche Einordnung.",
        },
        {
          heading: "Einflussfaktoren",
          body: "Haushaltsgeräte, Beleuchtung, Warmwasserbereitung und Nutzungsdauer beeinflussen den Strombedarf. Auch Effizienz und Alter der Geräte spielen eine Rolle.",
        },
        {
          heading: "Einsparpotenziale",
          body: "Bewusste Gerätenutzung, das Vermeiden unnötigen Stand-by-Betriebs und effiziente Einstellungen können beim Stromsparen helfen. Ein Vergleich von Abrechnungen macht Veränderungen leichter erkennbar.",
        },
      ]}
      relatedLinks={[
        { title: "Heizkosten 2026", href: "/heizkosten-2026" },
        { title: "Heizkosten pro Quadratmeter", href: "/heizkosten-pro-qm" },
        { title: "Heizkosten senken", href: "/heizkosten-senken" },
        { title: "Heizkosten Wohnung", href: "/heizkosten-wohnung" },
        { title: "Heizkosten Haus", href: "/heizkosten-haus" },
        { title: "Stromkosten pro Jahr", href: "/stromkosten-pro-jahr" },
        { title: "Heizkostenrechner", href: "/heizkostenrechner" },
        { title: "Stromkostenrechner", href: "/stromkostenrechner" },
      ]}
    />
  );
}
