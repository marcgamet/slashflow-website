import IndustryResources from "@/components/IndustryResources";

export const metadata = {
  title: "AI Adoption Resources | SlashFlow",
  description: "Insights, practical guides and expert perspectives to help your business adopt AI.",
};

export default function ResourcesPage() {
  return (
    <IndustryResources
      industry="ai-adoption"
      name="AI Adoption"
    />
  );
}
