import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import {
  readingTime,
  formatDate,
  contentTypeLabel,
} from "@/sanity/lib/articles";

import type { SanityImageSource } from "@sanity/image-url";

type Article = {
  _id: string;
  title: string;
  slug: string;
  summary?: string;
  category?: string;
  contentType?: string;
  publishedAt?: string;
  featured?: boolean;
  wordCount?: number;
  coverImage?: SanityImageSource & { alt?: string };
  author?: {
    name: string;
    role?: string;
    photo?: SanityImageSource;
  };
};

export default function ResourceCard({
  article,
}: {
  article: Article;
}) {
  return (
    <Link
      href={`/article/${article.slug}`}
      className="resource-card"
    >
      <div className="resource-card-image">
        {article.coverImage ? (
          <img
            src={urlFor(article.coverImage)
              .width(1000)
              .height(560)
              .fit("crop")
              .auto("format")
              .url()}
            alt={article.coverImage.alt || article.title}
          />
        ) : (
          <div className="resource-image-placeholder">
            SlashFlow
          </div>
        )}

        {article.featured && (
          <span className="resource-featured-label">
            Featured
          </span>
        )}
      </div>

      <div className="resource-card-content">
        <div className="resource-card-meta">
          <span>{article.category || "AI Adoption"}</span>
          <span>·</span>
          <span>{contentTypeLabel(article.contentType)}</span>
        </div>

        <h2>{article.title}</h2>

        <p>{article.summary}</p>

        <div className="resource-card-author">
          {article.author?.photo && (
            <img
              src={urlFor(article.author.photo)
                .width(80)
                .height(80)
                .fit("crop")
                .url()}
              alt={article.author.name}
            />
          )}

          <div>
            <strong>{article.author?.name}</strong>
            <span>
              {formatDate(article.publishedAt)}
              {" · "}
              {readingTime(article.wordCount)} min read
            </span>
          </div>

          <span className="resource-card-arrow">↗</span>
        </div>
      </div>
    </Link>
  );
}
