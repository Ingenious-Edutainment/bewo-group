import type { Metadata } from "next";
import CategoryLandingPage from "../../components/ui/CategoryLandingPage";

export const metadata: Metadata = {
  title: "Pflege | BEWO Group",
  description:
    "Informationen rund um Pflegegrad, Pflegegeld und Pflegekosten.",
};

export default function PflegePage() {
  return (
    <CategoryLandingPage
      title="Pflege"
      description="Orientierung und Informationen zu Pflegegrad, Pflegegeld und Pflegekosten."
      topics={[
        {
          title: "Pflegegrad",
          description:
            "Orientierung zu Pflegegraden und ihrer Bedeutung.",
          href: "/pflegegrad-rechner",
          linkLabel: "Pflegegrad-Rechner",
        },
        {
          title: "Pflegegeld",
          description:
            "Wichtige Informationen rund um das Pflegegeld.",
          href: "/pflegegeld-rechner",
          linkLabel: "Pflegegeld-Rechner",
        },
        {
          title: "Heimkosten",
          description:
            "Kosten rund um einen Aufenthalt im Pflegeheim besser einordnen.",
          href: "/heimkostenrechner",
          linkLabel: "Heimkostenrechner",
        },
        {
          title: "Pflegekosten",
          description:
            "Einen Überblick über mögliche Pflegekosten gewinnen.",
          href: "/pflegekostenrechner",
          linkLabel: "Pflegekostenrechner",
        },
      ]}
      futureCalculators={[]}
    />
  );
}
