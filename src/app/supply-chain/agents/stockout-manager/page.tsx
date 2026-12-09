import AgentPage from "@/components/AgentPage";
import { stockout } from "@/data/stockout";

export const metadata = {
  title: "Inventory Stockout Agent | Slashflow",
  description: stockout.description,
};

export default function Page() {
  return <AgentPage agent={stockout} />;
}
