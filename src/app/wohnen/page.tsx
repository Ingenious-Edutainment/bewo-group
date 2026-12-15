import type { Metadata } from "next";
import CategoryLandingPage from "../../components/ui/CategoryLandingPage";

export const metadata: Metadata = {
  title: "Wohnen | BEWO Group",
  description:
    "Informationen und Rechner für Wohnfläche, Mietkosten und Nebenkosten.",
};

export default function WohnenPage() {
  return (
    <CategoryLandingPage
      title="Wohnen"
      description="Informationen, Hilfestellungen und Rechner rund um Wohnfläche, Mietkosten und Nebenkosten."
      topics={[
        {
          title: "Wohnfläche",
          description:
            "Wissenswertes zur Wohnfläche und ihrer Bedeutung im Alltag.",
          href: "/wohnflaechenrechner",
          linkLabel: "Wohnflächenrechner",
        },
        {
          title: "Mietkosten",
          description:
            "Miete und laufende Wohnkosten übersichtlich einordnen.",
          href: "/mietkostenrechner",
          linkLabel: "Mietkostenrechner",
        },
        {
          title: "Nebenkosten",
          description:
            "Nebenkosten besser verstehen und im Blick behalten.",
          href: "/nebenkostenrechner",
          linkLabel: "Nebenkostenrechner",
        },
        {
          title: "Kaution",
          description:
            "Informationen zur Mietkaution und den damit verbundenen Kosten.",
          href: "/kautionsrechner",
          linkLabel: "Kautionsrechner",
        },
      ]}
      futureCalculators={[]}
    />
  );
}
