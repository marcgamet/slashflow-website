import IndustryResources from "@/components/IndustryResources";

export const metadata = {
  title: "Healthcare Resources | SlashFlow",
  description:
    "Explore AI insights, practical guides and use cases for healthcare.",
};

export default function ResourcesPage() {
  return (
    <IndustryResources
      industry="healthcare"
      name="Healthcare"
    />
  );
}
