import type { Metadata } from "next";
import AgentPage from "@/components/AgentPage";
import { procurement } from "@/data/procurement";

export const metadata: Metadata = {
  title: "Parker — Procurement AI Agent | Slashflow",
  description: "Meet Parker, your specialised procurement AI agent.",
};

export default function ProcurementPage() {
  return <AgentPage agent={procurement} />;
}
