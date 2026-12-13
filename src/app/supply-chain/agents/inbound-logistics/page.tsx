import type { Metadata } from "next";
import AgentPage from "@/components/AgentPage";
import { inboundLogistics } from "@/data/inbound-logistics";

export const metadata: Metadata = {
  title: "Ian — Inbound Logistics AI Agent | Slashflow",
  description: "Meet Ian, your specialised inbound logistics AI agent. Monitor shipments, anticipate delays and coordinate warehouse receiving.",
};

export default function InboundLogisticsPage() {
  return <AgentPage agent={inboundLogistics} />;
}
