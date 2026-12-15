import type { Metadata } from "next";
import PflegegeldRechner from "../../components/calculators/PflegegeldRechner";

export const metadata: Metadata = {
  title: "Pflegegeld-Rechner | BEWO Group",
  description:
    "Orientierungsrechner für mögliches Pflegegeld je nach Pflegegrad.",
};

export default function PflegegeldRechnerPage() {
  return <PflegegeldRechner />;
}
