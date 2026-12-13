import type { Metadata } from "next";
import AgentPage from "@/components/AgentPage";
import { customer } from "@/data/customer";

export const metadata: Metadata = {
  title: "Chloe — Customer AI Agent | Slashflow",
  description: "Chloe helps you manage customer enquiries, monitor order commitments, provide accurate updates and coordinate the resolution of operational issues.",
};

export default function ChloePage() {
  return <AgentPage agent={customer} />;
}
