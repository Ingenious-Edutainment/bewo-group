import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Pflegegrad 5: Leistungen und Unterstützungsbedarf | BEWO Group",
  description:
    "Wissenswertes zu Pflegegrad 5, möglichen Leistungen und besonderen Unterstützungsbedarfen.",
};

export default function PflegegradFuenfPage() {
  return (
    <ArticlePage
      title="Pflegegrad 5"
      intro="Pflegegrad 5 beschreibt eine schwerste Beeinträchtigung der Selbstständigkeit mit besonderen Anforderungen an die pflegerische Versorgung. Die Einstufung erfolgt individuell."
      sections={[
        {
          heading: "Was zeichnet Pflegegrad 5 aus?",
          body: "Bei Pflegegrad 5 wird ein besonders hoher Unterstützungsbedarf festgestellt. Welche Anforderungen im Alltag bestehen, ist von der individuellen Situation abhängig.",
        },
        {
          heading: "Leistungen",
          body: "Welche Leistungen der Pflegeversicherung genutzt werden können, richtet sich nach den aktuellen Vorgaben und dem jeweiligen Bedarf. Die Pflegekasse kann zu den persönlichen Möglichkeiten Auskunft geben.",
        },
        {
          heading: "Besondere Unterstützungsbedarfe",
          body: "Bei komplexem oder intensivem Unterstützungsbedarf können abgestimmte Pflege und Beratung besonders wichtig sein. Pflegekasse, Pflegedienste und qualifizierte Beratungsstellen sind mögliche Anlaufstellen.",
        },
      ]}
      relatedLinks={[
        { title: "Pflegegrad 1", href: "/pflegegrad-1" },
        { title: "Pflegegrad 2", href: "/pflegegrad-2" },
        { title: "Pflegegrad 3", href: "/pflegegrad-3" },
        { title: "Pflegegrad 4", href: "/pflegegrad-4" },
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
