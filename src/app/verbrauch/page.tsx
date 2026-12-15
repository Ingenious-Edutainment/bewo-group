import type { Metadata } from "next";
import CategoryLandingPage from "../../components/ui/CategoryLandingPage";

export const metadata: Metadata = {
  title: "Verbrauch | BEWO Group",
  description:
    "Verbrauch verstehen und laufende Kosten besser einschätzen.",
};

export default function VerbrauchPage() {
  return (
    <CategoryLandingPage
      title="Verbrauch"
      description="Verbrauch analysieren und Kosten besser nachvollziehen."
      topics={[
        {
          title: "Verbrauch",
          description:
            "Den eigenen Verbrauch strukturiert betrachten und einordnen.",
          href: "/verbrauchsrechner",
          linkLabel: "Verbrauchsrechner",
        },
        {
          title: "Wasser",
          description:
            "Wasserverbrauch und Wasserkosten besser nachvollziehen.",
          href: "/wasserkostenrechner",
          linkLabel: "Wasserkostenrechner",
        },
        {
          title: "Heizungsvergleich",
          description:
            "Heizverbräuche gegenüberstellen und Unterschiede verstehen.",
          href: "/heizungsvergleich",
          linkLabel: "Heizungsvergleich",
        },
        {
          title: "Haushaltskosten",
          description:
            "Laufende Kosten im Haushalt übersichtlich betrachten.",
          href: "/haushaltskostenrechner",
          linkLabel: "Haushaltskostenrechner",
        },
      ]}
      futureCalculators={[]}
    />
  );
}
