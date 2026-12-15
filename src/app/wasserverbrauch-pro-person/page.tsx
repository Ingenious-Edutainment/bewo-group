import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Wasserverbrauch pro Person: Einordnung und Tipps | BEWO Group",
  description:
    "Wissenswertes zum Wasserverbrauch pro Person, typischen Einflussfaktoren und einfachen Möglichkeiten zum Wassersparen.",
};

export default function WasserverbrauchProPersonPage() {
  return (
    <ArticlePage
      title="Wasserverbrauch pro Person"
      intro="Der Wasserverbrauch pro Person hilft dabei, den Verbrauch im Haushalt in Relation zur Haushaltsgröße zu betrachten. Die tatsächliche Nutzung unterscheidet sich von Haushalt zu Haushalt."
      sections={[
        {
          heading: "Durchschnittlicher Verbrauch",
          body: "Ein Durchschnittswert kann eine grobe Orientierung bieten, bildet aber nicht jeden Haushalt ab. Haushaltsgröße, Wohnsituation und individuelle Gewohnheiten beeinflussen den tatsächlichen Verbrauch.",
        },
        {
          heading: "Einflussfaktoren",
          body: "Baden und Duschen, Wäschewaschen, Geschirrspülen, Gartenbewässerung und die Ausstattung mit wassersparenden Armaturen können den Wasserverbrauch mitbestimmen.",
        },
        {
          heading: "Wassersparen",
          body: "Wasser lässt sich im Alltag bewusster nutzen, etwa durch kürzere Duschen, volle Wasch- und Spülmaschinenladungen und das Beheben tropfender Wasserhähne. So behalten Sie auch den eigenen Verbrauch leichter im Blick.",
        },
      ]}
      faqs={[
        {
          question: "Wie hoch ist der Wasserverbrauch pro Person?",
          answer:
            "Der Verbrauch unterscheidet sich je nach Haushalt und Gewohnheiten. Die eigenen Zählerstände oder Abrechnungen geben die beste Orientierung für den persönlichen Verbrauch.",
        },
        {
          question: "Wovon hängt der Verbrauch ab?",
          answer:
            "Einflussfaktoren sind unter anderem Haushaltsgröße, Duschen und Baden, Wäsche, Geschirrspülen sowie die Ausstattung mit wassersparenden Geräten.",
        },
        {
          question: "Wie kann Wasser gespart werden?",
          answer:
            "Kürzere Duschen, volle Maschinenladungen und das Beheben tropfender Wasserhähne können helfen, Wasser im Alltag bewusster zu nutzen.",
        },
      ]}
      relatedLinks={[
        { title: "Wasserkostenrechner", href: "/wasserkostenrechner" },
      ]}
    />
  );
}
