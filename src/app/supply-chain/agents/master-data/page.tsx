import type { Metadata } from "next";
import AgentPage from "@/components/AgentPage";
import { masterData } from "@/data/master-data";

export const metadata: Metadata = {
  title: "Maya — Master Data AI Agent | Slashflow",
  description: "Maya helps you maintain accurate product, supplier and customer data, identify inconsistencies and improve the reliability of information across your business systems.",
};

export default function MayaPage() {
  return <AgentPage agent={masterData} />;
}
