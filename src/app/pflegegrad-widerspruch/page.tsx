import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Pflegegrad Widerspruch: Fristen und nächste Schritte | BEWO Group",
  description:
    "Allgemeine Orientierung dazu, wann ein Widerspruch gegen eine Pflegegrad-Entscheidung geprüft werden kann und welche nächsten Schritte möglich sind.",
};

export default function PflegegradWiderspruchPage() {
  return (
    <ArticlePage
      title="Pflegegrad Widerspruch"
      intro="Wer mit einer Entscheidung zum Pflegegrad nicht einverstanden ist, kann sich über die Möglichkeiten eines Widerspruchs informieren. Die individuelle Situation und der Bescheid sind dabei maßgeblich."
      sections={[
        {
          heading: "Wann ist ein Widerspruch sinnvoll?",
          body: "Ein Widerspruch kann erwogen werden, wenn die Entscheidung aus Sicht der betroffenen Person den Unterstützungsbedarf nicht ausreichend berücksichtigt. Eine Beratung kann helfen, den Bescheid und die eigene Situation einzuordnen.",
        },
        {
          heading: "Fristen beachten",
          body: "Für einen Widerspruch können Fristen gelten. Welche Frist im konkreten Fall maßgeblich ist, sollte dem Bescheid entnommen oder zeitnah bei der Pflegekasse beziehungsweise einer qualifizierten Beratungsstelle erfragt werden.",
        },
        {
          heading: "Weitere Schritte",
          body: "Es kann hilfreich sein, die im Alltag benötigte Unterstützung und relevante Informationen zusammenzustellen. Bei Unsicherheit zum Verfahren oder zu Fristen sollte individuelle fachkundige Beratung eingeholt werden.",
        },
      ]}
      relatedLinks={[
        { title: "Pflegegrad 1", href: "/pflegegrad-1" },
        { title: "Pflegegrad 2", href: "/pflegegrad-2" },
        { title: "Pflegegrad 3", href: "/pflegegrad-3" },
        { title: "Pflegegrad 4", href: "/pflegegrad-4" },
        { title: "Pflegegrad 5", href: "/pflegegrad-5" },
        { title: "Pflegegrad beantragen", href: "/pflegegrad-beantragen" },
        { title: "Pflegegrad-Rechner", href: "/pflegegrad-rechner" },
        { title: "Pflegegeld-Rechner", href: "/pflegegeld-rechner" },
      ]}
    />
  );
}
