import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PortableText } from "@portabletext/react";
import type { PortableTextComponents } from "@portabletext/react";

import Footer from "@/components/Footer";
import { urlFor } from "@/sanity/lib/image";

import {
  getArticle,
  readingTime,
  formatDate,
  contentTypeLabel,
} from "@/sanity/lib/articles";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) return {};

  return {
    title: `${article.seoTitle || article.title} | SlashFlow`,
    description: article.seoDescription || article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
      publishedTime: article.publishedAt,
      authors: article.author?.name
        ? [article.author.name]
        : [],
      images: article.coverImage
        ? [
            urlFor(article.coverImage)
              .width(1200)
              .height(630)
              .fit("crop")
              .url(),
          ]
        : [],
    },
  };
}

const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => (
      <figure className="article-inline-image">
        <img
          src={urlFor(value)
            .width(1400)
            .auto("format")
            .url()}
          alt={value.alt || ""}
        />
        {value.caption && (
          <figcaption>{value.caption}</figcaption>
        )}
      </figure>
    ),
  },

  marks: {
    link: ({ children, value }) => {
      const href = value?.href || "#";
      const external = /^https?:\/\//i.test(href);

      if (!external && !href.startsWith("/")) {
        return <span>{children}</span>;
      }

      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  },
};

async function ArticleContent({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) notFound();

  const industry = ["supply-chain", "hospitality", "healthcare"]
    .includes(article.industry)
    ? article.industry
    : "supply-chain";

  return (
    <div className="slashflow-home">

      <section className="section article-hero">
        <div className="container article-header">

          <Link
            href={`/${industry}/resources`}
            className="article-back-link"
          >
            ← Back to resources
          </Link>

          <div className="article-category">
            {article.category || "AI Adoption"}
            {" · "}
            {contentTypeLabel(article.contentType)}
          </div>

          <h1>{article.title}</h1>

          {article.summary && (
            <p className="article-summary">
              {article.summary}
            </p>
          )}

          <div className="article-author">
            {article.author?.photo && (
              <img
                src={urlFor(article.author.photo)
                  .width(120)
                  .height(120)
                  .fit("crop")
                  .url()}
                alt={article.author.name}
              />
            )}

            <div>
              <strong>{article.author?.name}</strong>

              {article.author?.role && (
                <span>{article.author.role}</span>
              )}

              <span>
                {formatDate(article.publishedAt)}
                {" · "}
                {readingTime(article.wordCount)} min read
              </span>
            </div>
          </div>

        </div>
      </section>

      {article.coverImage && (
        <div className="container article-cover">
          <img
            src={urlFor(article.coverImage)
              .width(1600)
              .auto("format")
              .url()}
            alt={article.coverImage.alt || article.title}
          />
        </div>
      )}

      <article className="article-body">
        <PortableText
          value={article.body || []}
          components={portableTextComponents}
        />

        {article.originalSourceUrl && (
          <div className="article-original-source">
            Originally published on{" "}
            <a
              href={article.originalSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Medium
            </a>.
          </div>
        )}
      </article>

      <section className="article-bottom-cta">
        <div className="eyebrow">
          YOUR AI TRANSFORMATION JOURNEY
        </div>

        <h2>What could AI bring to your business?</h2>

        <p>
          Discover how specialised AI agents can help you
          simplify operations and take on new responsibilities.
        </p>

        <Link
          href={`/${industry}`}
          className="article-cta-button"
        >
          Explore SlashFlow →
        </Link>
      </section>

      <Footer />
    </div>
  );
}

export default function ArticlePage(props: Props) {
  return (
    <Suspense fallback={
      <div className="container resources-empty">
        Loading article...
      </div>
    }>
      <ArticleContent {...props} />
    </Suspense>
  );
}
