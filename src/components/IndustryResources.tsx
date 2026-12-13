import { Suspense } from "react";
import Footer from "@/components/Footer";
import ResourceCard from "@/components/ResourceCard";
import { getArticles } from "@/sanity/lib/articles";



async function ResourcesGrid({ industry }: { industry: string }) {
  const articles = await getArticles(industry);

  return (
    <section className="section resources-list">
      <div className="container">
        

        {articles.length > 0 ? (
          <div className="resources-grid">
            {articles.map(
              (article: Parameters<typeof ResourceCard>[0]["article"]) => (
                <ResourceCard
                  key={article._id}
                  article={article}
                />
              )
            )}
          </div>
        ) : (
          <p className="resources-empty">
            New insights are coming soon.
          </p>
        )}
      </div>
    </section>
  );
}

export default function IndustryResources({
  industry,
  name,
}: {
  industry: string;
  name: string;
}) {
  return (
    <div className="slashflow-home">
      <section className="section resources-hero">
        <div className="container">
          <div className="eyebrow">{name.toUpperCase()} RESOURCES</div>

          <h1>Insights for your AI journey.</h1>

          <p className="home-lead">
            Explore insights, practical guides and real-world use
            cases to help your {industry === "ai-adoption"
              ? "business"
              : `${name.toLowerCase()} business`} adopt AI, one step at a time.
          </p>
        </div>
      </section>

      <Suspense fallback={
        <div className="container resources-empty">
          Loading resources...
        </div>
      }>
        <ResourcesGrid industry={industry} />
      </Suspense>

      {industry === "ai-adoption" ? (
        <div className="homepage-footer">
          <Footer industry="ai-adoption" />
        </div>
      ) : (
        <Footer industry={industry} />
      )}
    </div>
  );
}
