import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Pflegegrad 2: Voraussetzungen und Leistungen | BEWO Group",
  description:
    "Kompakte Informationen zu Voraussetzungen, möglichen Leistungen und Pflegegeld bei Pflegegrad 2.",
};

export default function PflegegradZweiPage() {
  return (
    <ArticlePage
      title="Pflegegrad 2"
      intro="Pflegegrad 2 steht für eine erhebliche Beeinträchtigung der Selbstständigkeit. Ob er vorliegt, wird im Rahmen einer individuellen Begutachtung festgestellt."
      sections={[
        {
          heading: "Voraussetzungen",
          body: "Die Zuordnung zu Pflegegrad 2 beruht auf einer Begutachtung des Unterstützungsbedarfs nach den geltenden Kriterien. Die tatsächliche Einstufung trifft die zuständige Stelle, nicht dieser allgemeine Überblick.",
        },
        {
          heading: "Leistungen",
          body: "Art und Umfang möglicher Leistungen hängen von den aktuellen Regelungen und der persönlichen Pflegesituation ab. Die Pflegekasse kann über passende Leistungen und deren Voraussetzungen informieren.",
        },
        {
          heading: "Pflegegeld",
          body: "Pflegegeld kann unter bestimmten Voraussetzungen für die häusliche Pflege relevant sein. Ob und in welcher Höhe ein Anspruch besteht, sollte anhand der aktuellen Vorgaben mit der Pflegekasse geklärt werden.",
        },
      ]}
      faqs={[
        {
          question: "Wer erhält Pflegegrad 2?",
          answer:
            "Pflegegrad 2 kann festgestellt werden, wenn eine erhebliche Beeinträchtigung der Selbstständigkeit vorliegt. Maßgeblich ist die individuelle Begutachtung.",
        },
        {
          question: "Gibt es Pflegegeld?",
          answer:
            "Bei Pflegegrad 2 kann Pflegegeld unter den geltenden Voraussetzungen möglich sein. Die Pflegekasse informiert über den individuellen Anspruch und aktuelle Bedingungen.",
        },
        {
          question: "Welche Leistungen sind möglich?",
          answer:
            "Je nach persönlicher Situation können unterschiedliche Leistungen der Pflegeversicherung infrage kommen. Die Pflegekasse oder eine qualifizierte Beratungsstelle kann dazu Auskunft geben.",
        },
      ]}
      relatedLinks={[
        { title: "Pflegegrad 1", href: "/pflegegrad-1" },
        { title: "Pflegegrad 3", href: "/pflegegrad-3" },
        { title: "Pflegegrad 4", href: "/pflegegrad-4" },
        { title: "Pflegegrad 5", href: "/pflegegrad-5" },
        { title: "Pflegegrad beantragen", href: "/pflegegrad-beantragen" },
        {
          title: "Pflegegrad Widerspruch",
          href: "/pflegegrad-widerspruch",
        },
        { title: "Pflegegrad-Rechner", href: "/pflegegrad-rechner" },
        { title: "Pflegegeld-Rechner", href: "/pflegegeld-rechner" },
      ]}
    />
  );
}
