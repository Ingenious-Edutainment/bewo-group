import type { Metadata } from "next";
import Heimkostenrechner from "../../components/calculators/Heimkostenrechner";

export const metadata: Metadata = {
  title: "Heimkostenrechner | BEWO Group",
  description:
    "Schätzen Sie Heimkosten, Pflegekassen-Zuschuss und möglichen Eigenanteil monatlich und jährlich.",
};

export default function HeimkostenrechnerPage() {
  return <Heimkostenrechner />;
}
