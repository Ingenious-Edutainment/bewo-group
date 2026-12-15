import type { Metadata } from "next";
import CategoryLandingPage from "../../components/ui/CategoryLandingPage";

export const metadata: Metadata = {
  title: "UVI Center | BEWO Group",
  description:
    "Verbrauch verstehen, Energiekosten analysieren und Optimierungspotenziale erkennen.",
};

export default function UviPage() {
  return (
    <CategoryLandingPage
      title="UVI Center"
      description="Verbrauch verstehen statt nur bezahlen."
      introduction="Das UVI Center hilft dabei, Energie- und Verbrauchsdaten transparent zu machen und besser zu verstehen."
      topics={[
        {
          title: "Was ist UVI?",
          description:
            "Das UVI Center macht Energie- und Verbrauchsdaten verständlicher.",
        },
        {
          title: "UVI Rechner",
          description:
            "Verbrauchsdaten übersichtlich zusammenführen und einordnen.",
        },
        {
          title: "Verbrauchsprognose",
          description:
            "Entwicklungen des Verbrauchs besser nachvollziehen.",
        },
        {
          title: "Heizkostenanalyse",
          description:
            "Heizkosten und Verbrauch transparent betrachten.",
        },
      ]}
      futureCalculators={[
        "UVI Rechner",
        "Verbrauchsprognose",
        "Heizkostenanalyse",
      ]}
    />
  );
}
