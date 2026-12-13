import type { Metadata } from "next";
import AgentPage from "@/components/AgentPage";
import { outboundLogistics } from "@/data/outbound-logistics";

export const metadata: Metadata = {
  title: "Owen — Outbound Logistics AI Agent | Slashflow",
  description: "Meet Owen, your specialised outbound logistics AI agent. Optimise distribution, coordinate shipments and monitor customer deliveries.",
};

export default function OutboundLogisticsPage() {
  return <AgentPage agent={outboundLogistics} />;
}
