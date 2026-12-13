import type { Metadata } from "next";
import AgentPage from "@/components/AgentPage";
import { planning } from "@/data/planning";

export const metadata: Metadata = {
  title: "Paul — Planning AI Agent | Slashflow",
  description: "Paul helps you anticipate demand, identify future supply requirements, evaluate planning scenarios and align your supply chain with changing business needs.",
};

export default function PaulPage() {
  return <AgentPage agent={planning} />;
}
