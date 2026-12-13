import type { Metadata } from "next";
import AgentPage from "@/components/AgentPage";
import { returns } from "@/data/returns";

export const metadata: Metadata = {
  title: "Rose — Returns AI Agent | Slashflow",
  description: "Rose helps you manage return requests, coordinate reverse logistics, investigate return reasons and recover value from returned inventory.",
};

export default function RosePage() {
  return <AgentPage agent={returns} />;
}
