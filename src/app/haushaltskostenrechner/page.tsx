import type { Metadata } from "next";
import Haushaltskostenrechner from "../../components/calculators/Haushaltskostenrechner";

export const metadata: Metadata = {
  title: "Haushaltskostenrechner | BEWO Group",
  description:
    "Kostenloser Haushaltskostenrechner zur Schätzung der monatlichen Kosten für Miete, Strom, Heizung und Wasser.",
};

export default function HaushaltskostenrechnerPage() {
  return <Haushaltskostenrechner />;
}
