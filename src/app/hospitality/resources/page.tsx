import IndustryResources from "@/components/IndustryResources";

export const metadata = {
  title: "Hospitality Resources | SlashFlow",
  description:
    "Explore AI insights, practical guides and use cases for hospitality.",
};

export default function ResourcesPage() {
  return (
    <IndustryResources
      industry="hospitality"
      name="Hospitality"
    />
  );
}
