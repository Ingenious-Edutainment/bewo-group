import type { Metadata } from "next";
import Gaskostenrechner from "../../components/calculators/Gaskostenrechner";

export const metadata: Metadata = {
  title: "Gaskostenrechner | BEWO Group",
  description:
    "Kostenloser Gaskostenrechner zur Schätzung der jährlichen Gaskosten anhand von Verbrauch und Gaspreis.",
};

export default function GaskostenrechnerPage() {
  return <Gaskostenrechner />;
}
