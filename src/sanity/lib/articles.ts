import { client } from "./client";

const articleClient = client.withConfig({
  useCdn: false,
  perspective: "published",
});

const articleFields = `
  _id,
  title,
  "slug": slug.current,
  summary,
  industry,
  contentType,
  adoptionStage,
  publishedAt,
  featured,
  coverImage,
  seoTitle,
  seoDescription,
  originalSourceUrl,
  "category": category->title,
  "author": author->{
    name,
    role,
    photo
  },
  "wordCount": length(
    string::split(pt::text(body), " ")
  )
`;

export async function getArticles(industry: string) {
  return articleClient.fetch(
    `*[
      _type == "article" &&
      industry in [$industry, "ai-adoption"] &&
      defined(slug.current) &&
      defined(publishedAt) &&
      publishedAt <= now()
    ] | order(featured desc, publishedAt desc) {
      ${articleFields}
    }`,
    { industry },
    { next: { revalidate: 60 } }
  );
}

export async function getArticle(slug: string) {
  return articleClient.fetch(
    `*[
      _type == "article" &&
      slug.current == $slug &&
      defined(publishedAt) &&
      publishedAt <= now()
    ][0] {
      ${articleFields},
      body
    }`,
    { slug },
    { next: { revalidate: 60 } }
  );
}

export function readingTime(wordCount?: number) {
  return Math.max(1, Math.ceil((wordCount || 0) / 220));
}

export function formatDate(date?: string) {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function contentTypeLabel(type?: string) {
  const labels: Record<string, string> = {
    insight: "Insight",
    guide: "Guide",
    "use-case": "Use case",
    "case-study": "Case study",
    opinion: "Expert opinion",
  };

  return labels[type || ""] || "Article";
}
