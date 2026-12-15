import type { Metadata } from "next";
import Pflegekostenrechner from "../../components/calculators/Pflegekostenrechner";

export const metadata: Metadata = {
  title: "Pflegekostenrechner | BEWO Group",
  description:
    "Berechnen Sie monatliche und jährliche Pflegekosten sowie eine mögliche Eigenbelastung als Orientierung.",
};

export default function PflegekostenrechnerPage() {
  return <Pflegekostenrechner />;
}
