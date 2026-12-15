import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Pflegegrad beantragen: Ablauf und Begutachtung | BEWO Group",
  description:
    "Orientierung zu Antragstellung, Begutachtung und Entscheidung beim Beantragen eines Pflegegrads.",
};

export default function PflegegradBeantragenPage() {
  return (
    <ArticlePage
      title="Pflegegrad beantragen"
      intro="Wer Unterstützung durch die Pflegeversicherung benötigt, kann sich zum Ablauf eines Pflegegrad-Antrags bei der zuständigen Pflegekasse informieren."
      sections={[
        {
          heading: "Antrag stellen",
          body: "Der Antrag wird bei der zuständigen Pflegekasse gestellt. Die Kasse informiert darüber, welche Angaben oder Unterlagen für die Bearbeitung benötigt werden.",
        },
        {
          heading: "Begutachtung",
          body: "Im Anschluss wird der Unterstützungsbedarf anhand der geltenden Kriterien begutachtet. Es kann hilfreich sein, den Alltag und benötigte Unterstützung vorab nachvollziehbar zu dokumentieren.",
        },
        {
          heading: "Entscheidung der Pflegekasse",
          body: "Nach Prüfung der Begutachtung teilt die Pflegekasse ihre Entscheidung mit. Bei Fragen zum Bescheid oder zum weiteren Vorgehen kann die Pflegekasse oder eine qualifizierte Beratungsstelle unterstützen.",
        },
      ]}
      relatedLinks={[
        { title: "Pflegegrad 1", href: "/pflegegrad-1" },
        { title: "Pflegegrad 2", href: "/pflegegrad-2" },
        { title: "Pflegegrad 3", href: "/pflegegrad-3" },
        { title: "Pflegegrad 4", href: "/pflegegrad-4" },
        { title: "Pflegegrad 5", href: "/pflegegrad-5" },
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
