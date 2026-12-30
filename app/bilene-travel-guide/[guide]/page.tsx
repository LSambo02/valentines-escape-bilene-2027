import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bileneGuideContent } from "@/components/bilene-guide-content";
import { bileneGuidePath, bileneGuideRoot, bileneGuides, bileneGuideSlugs, bileneGuidesReviewed, type BileneGuideSlug } from "@/lib/bilene-guides";
import { SITE_ORIGIN, SITE_URLS } from "@/lib/site-config";

type GuideProps = { params: Promise<{ guide: string }> };

const reviewDateLabel = new Intl.DateTimeFormat("en-ZA", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
}).format(new Date(bileneGuidesReviewed));

function findGuide(guide: string) {
  const slug = bileneGuideSlugs.find((value) => value === guide);
  if (!slug) notFound();
  return { slug, details: bileneGuides[slug], sections: bileneGuideContent[slug] };
}

export function generateStaticParams() {
  return bileneGuideSlugs.map((guide) => ({ guide }));
}

function guideUrl(slug: BileneGuideSlug) {
  return new URL(bileneGuidePath(slug), SITE_ORIGIN).href;
}

export async function generateMetadata({ params }: GuideProps): Promise<Metadata> {
  const { slug, details } = findGuide((await params).guide);
  const url = guideUrl(slug);
  const title = `${details.title} | Leolindo`;
  const image = `/assets/${details.image.file}`;

  return {
    title,
    description: details.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "en_ZA",
      siteName: "Leolindo Services",
      url,
      title,
      description: details.description,
      modifiedTime: bileneGuidesReviewed,
      images: [{ url: image, width: details.image.width, height: details.image.height, alt: details.image.alt }],
    },
    twitter: { card: "summary_large_image", title, description: details.description, images: [image] },
  };
}

export default async function BileneEditorialGuide({ params }: GuideProps) {
  const { slug, details, sections } = findGuide((await params).guide);
  const url = guideUrl(slug);
  const image = `/assets/${details.image.file}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: details.title,
        description: details.description,
        image: new URL(image, SITE_ORIGIN).href,
        mainEntityOfPage: url,
        dateModified: bileneGuidesReviewed,
        author: { "@id": SITE_URLS.organizationId },
        publisher: { "@id": SITE_URLS.organizationId },
        inLanguage: "en-ZA",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URLS.home },
          { "@type": "ListItem", position: 2, name: "Bilene travel guide", item: SITE_URLS.travelGuide },
          { "@type": "ListItem", position: 3, name: details.label, item: url },
        ],
      },
    ],
  };

  return (
    <main className="editorial-guide" lang="en-ZA">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <article className="section editorial-article">
        <header className="editorial-header">
          <nav className="editorial-crumb" aria-label="Breadcrumb">
            <a href="/">Leolindo</a><span aria-hidden="true">/</span>
            <a href={bileneGuideRoot}>Bilene travel guide</a>
          </nav>
          <h1>{details.title}</h1>
          <p className="editorial-deck">{details.description}</p>
          <p className="editorial-date">Reviewed <time dateTime={bileneGuidesReviewed}>{reviewDateLabel}</time> by Leolindo Services</p>
        </header>
        <figure className="editorial-image">
          <img src={image} alt={details.image.alt} width={details.image.width} height={details.image.height} fetchPriority="high" />
          <figcaption>Illustrative image from the Leolindo website.</figcaption>
        </figure>
        <nav className="editorial-toc" aria-label="In this article">
          <p>In this article</p>
          <ul>{sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ul>
        </nav>
        <div className="editorial-copy">
          {sections.map(({ id, title, body }) => (
            <section id={id} key={id}>
              <h2>{title}</h2>
              {body}
            </section>
          ))}
        </div>
        <nav className="editorial-related" aria-label="More Bilene guides">
          <h2>Keep planning your Bilene trip</h2>
          <ul>
            {bileneGuideSlugs.filter((other) => other !== slug).map((other) => (
              <li key={other}><a href={bileneGuidePath(other)}>{bileneGuides[other].label}</a></li>
            ))}
          </ul>
          <a href={bileneGuideRoot}>Back to the Bilene travel guide</a>
        </nav>
      </article>
    </main>
  );
}
