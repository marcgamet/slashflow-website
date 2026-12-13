import IndustryResources from "@/components/IndustryResources";

export const metadata = {
  title: "Supply Chain Resources | SlashFlow",
  description:
    "Explore AI insights, practical guides and use cases for supply chain.",
};

export default function ResourcesPage() {
  return (
    <IndustryResources
      industry="supply-chain"
      name="Supply Chain"
    />
  );
}
