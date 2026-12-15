import type { Metadata } from "next";
import CategoryLandingPage from "../../components/ui/CategoryLandingPage";

export const metadata: Metadata = {
  title: "Energie | BEWO Group",
  description:
    "Informationen und Rechner zu Heizkosten, Stromkosten und Energieverbrauch.",
};

export default function EnergiePage() {
  return (
    <CategoryLandingPage
      title="Energie"
      description="Verstehen und optimieren Sie Ihre Heiz- und Energiekosten."
      topics={[
        {
          title: "Heizkosten",
          description:
            "Heizkosten einordnen und den eigenen Energiebedarf verstehen.",
          href: "/heizkostenrechner",
          linkLabel: "Heizkostenrechner",
        },
        {
          title: "Stromkosten",
          description:
            "Stromverbrauch und Kosten im Haushalt nachvollziehen.",
          href: "/stromkostenrechner",
          linkLabel: "Stromkostenrechner",
        },
        {
          title: "Gaskosten",
          description:
            "Informationen zu Gasverbrauch und den dazugehörigen Kosten.",
          href: "/gaskostenrechner",
          linkLabel: "Gaskostenrechner",
        },
        {
          title: "Energiekosten",
          description:
            "Energieausgaben im Überblick behalten und vergleichen.",
          href: "/energiekostenrechner",
          linkLabel: "Energiekostenrechner",
        },
      ]}
      futureCalculators={[]}
    />
  );
}
