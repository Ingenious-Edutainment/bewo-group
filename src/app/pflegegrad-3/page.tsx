import type { Metadata } from "next";
import ArticlePage from "../../components/seo/ArticlePage";

export const metadata: Metadata = {
  title: "Pflegegrad 3: Bedeutung und Leistungen | BEWO Group",
  description:
    "Kompakte Orientierung zu Pflegegrad 3, möglichen Leistungen und Unterstützung im Alltag.",
};

export default function PflegegradDreiPage() {
  return (
    <ArticlePage
      title="Pflegegrad 3"
      intro="Pflegegrad 3 beschreibt eine schwere Beeinträchtigung der Selbstständigkeit. Die Einstufung wird im Einzelfall durch die zuständige Begutachtungsstelle vorgenommen."
      sections={[
        {
          heading: "Was bedeutet Pflegegrad 3?",
          body: "Pflegegrad 3 ordnet einen erhöhten Unterstützungsbedarf ein. Welche Hilfe benötigt wird, kann sich je nach persönlicher Situation und Alltag unterscheiden.",
        },
        {
          heading: "Pflegegeld und Leistungen",
          body: "Welche Leistungen infrage kommen, hängt von den geltenden Regelungen und den individuellen Voraussetzungen ab. Die Pflegekasse kann über aktuelle Ansprüche und passende Angebote informieren.",
        },
        {
          heading: "Unterstützung im Alltag",
          body: "Unterstützung kann bei alltäglichen Aufgaben, der Organisation der Pflege oder durch geeignete Beratungsangebote hilfreich sein. Welche Möglichkeiten passen, sollte gemeinsam mit qualifizierten Ansprechstellen geklärt werden.",
        },
      ]}
      relatedLinks={[
        { title: "Pflegegrad 1", href: "/pflegegrad-1" },
        { title: "Pflegegrad 2", href: "/pflegegrad-2" },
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
