import type { Metadata } from "next";
import Energiekostenrechner from "../../components/calculators/Energiekostenrechner";

export const metadata: Metadata = {
  title: "Energiekostenrechner | BEWO Group",
  description:
    "Kostenloser Energiekostenrechner zur Schätzung der gesamten jährlichen Kosten für Strom und Heizung.",
};

export default function EnergiekostenrechnerPage() {
  return <Energiekostenrechner />;
}
