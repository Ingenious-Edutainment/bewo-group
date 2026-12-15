import type { Metadata } from "next";
import Nebenkostenrechner from "../../components/calculators/Nebenkostenrechner";

export const metadata: Metadata = {
  title: "Nebenkostenrechner | BEWO Group",
  description:
    "Kostenloser Nebenkostenrechner zur Schätzung der monatlichen Nebenkosten anhand von Wohnfläche und Kosten pro Quadratmeter.",
};

export default function NebenkostenrechnerPage() {
  return <Nebenkostenrechner />;
}
