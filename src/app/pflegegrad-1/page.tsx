import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Pflegegrad 1: Bedeutung und Leistungen | BEWO Group",
  description:
    "Erfahren Sie, was Pflegegrad 1 bedeutet, wer infrage kommen kann und welche Unterstützung es gibt.",
};

export default function PflegegradEinsPage() {
  return (
    <ArticlePage
      title="Pflegegrad 1"
      intro="Pflegegrad 1 beschreibt eine geringe Beeinträchtigung der Selbstständigkeit. Die Einstufung erfolgt individuell durch die zuständige Begutachtungsstelle."
      sections={[
        {
          heading: "Was bedeutet Pflegegrad 1?",
          body: "Pflegegrad 1 ist die niedrigste der fünf Pflegegrade. Er dient dazu, einen vergleichsweise geringen Unterstützungsbedarf festzustellen und kann einen ersten Zugang zu Angeboten der Pflegeversicherung eröffnen.",
        },
        {
          heading: "Wer hat Anspruch?",
          body: "Ob Pflegegrad 1 festgestellt wird, hängt von einer individuellen Begutachtung und den geltenden Voraussetzungen ab. Eine Selbsteinschätzung oder ein Online-Rechner kann diese Prüfung nicht ersetzen.",
        },
        {
          heading: "Welche Leistungen gibt es?",
          body: "Welche Unterstützung im Einzelfall zur Verfügung steht, richtet sich nach den jeweils geltenden Regelungen und der persönlichen Situation. Informationen dazu erhalten Betroffene bei ihrer Pflegekasse oder einer qualifizierten Beratungsstelle.",
        },
      ]}
      faqs={[
        {
          question: "Was bedeutet Pflegegrad 1?",
          answer:
            "Pflegegrad 1 beschreibt eine geringe Beeinträchtigung der Selbstständigkeit, die im Rahmen einer Begutachtung festgestellt wird.",
        },
        {
          question: "Gibt es Pflegegeld bei Pflegegrad 1?",
          answer:
            "Reguläres Pflegegeld ist bei Pflegegrad 1 nicht vorgesehen. Welche anderen Unterstützungsangebote möglich sind, kann die Pflegekasse erläutern.",
        },
        {
          question: "Wer vergibt Pflegegrade?",
          answer:
            "Die Einstufung erfolgt nach einer Begutachtung im Auftrag der zuständigen Pflegekasse. Die Entscheidung trifft die Pflegekasse.",
        },
      ]}
      relatedLinks={[
        { title: "Pflegegrad 3", href: "/pflegegrad-3" },
        { title: "Pflegegrad 4", href: "/pflegegrad-4" },
        { title: "Pflegegrad 5", href: "/pflegegrad-5" },
        { title: "Pflegegrad beantragen", href: "/pflegegrad-beantragen" },
        {
          title: "Pflegegrad Widerspruch",
          href: "/pflegegrad-widerspruch",
        },
        { title: "Pflegegrad 2", href: "/pflegegrad-2" },
        { title: "Pflegegrad-Rechner", href: "/pflegegrad-rechner" },
        { title: "Pflegegeld-Rechner", href: "/pflegegeld-rechner" },
      ]}
    />
  );
}
