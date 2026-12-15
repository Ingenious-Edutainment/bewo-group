import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Pflegegrad 4: Voraussetzungen und Leistungen | BEWO Group",
  description:
    "Informationen zu Voraussetzungen, möglichen Leistungen und Unterstützungsmöglichkeiten bei Pflegegrad 4.",
};

export default function PflegegradVierPage() {
  return (
    <ArticlePage
      title="Pflegegrad 4"
      intro="Pflegegrad 4 steht für eine schwerste Beeinträchtigung der Selbstständigkeit. Ob diese Einstufung zutrifft, wird anhand einer individuellen Begutachtung festgestellt."
      sections={[
        {
          heading: "Voraussetzungen",
          body: "Die Einstufung richtet sich nach dem festgestellten Unterstützungsbedarf und den jeweils geltenden Begutachtungskriterien. Eine allgemeine Beschreibung kann die persönliche Prüfung nicht ersetzen.",
        },
        {
          heading: "Leistungen der Pflegeversicherung",
          body: "Mögliche Leistungen hängen von den aktuellen Regelungen und der konkreten Pflegesituation ab. Die Pflegekasse kann erläutern, welche Angebote und Voraussetzungen im Einzelfall relevant sind.",
        },
        {
          heading: "Unterstützungsmöglichkeiten",
          body: "Je nach Bedarf können Angehörige, Pflegedienste und Beratungsstellen in die Unterstützung einbezogen werden. Eine individuelle Beratung hilft dabei, passende Möglichkeiten zu finden.",
        },
      ]}
      relatedLinks={[
        { title: "Pflegegrad 1", href: "/pflegegrad-1" },
        { title: "Pflegegrad 2", href: "/pflegegrad-2" },
        { title: "Pflegegrad 3", href: "/pflegegrad-3" },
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
