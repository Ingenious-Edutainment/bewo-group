import type { Metadata } from "next";
import PflegegradRechner from "../../components/calculators/PflegegradRechner";

export const metadata: Metadata = {
  title: "Pflegegrad-Rechner | BEWO Group",
  description:
    "Kostenloser Pflegegrad-Rechner zur ersten Orientierung bezüglich des möglichen Pflegegrads.",
};

export default function PflegegradRechnerPage() {
  return <PflegegradRechner />;
}
