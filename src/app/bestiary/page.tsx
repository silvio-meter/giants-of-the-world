import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  BESTIARY_AI_DISCLOSURE,
  BESTIARY_FAQS,
  BESTIARY_REFUND_FAQ,
  BESTIARY_SEO,
  ITCH_BUY_LABEL,
  ITCH_BUY_LABEL_VOL2,
  ITCH_URL,
  ITCH_URL_VOL2,
  SAMPLE_SEO,
  VOL1_FORMAT,
  VOL1_GIANTS,
  VOL1_LEAD,
  VOL1_NOTES,
  VOL1_PRODUCT_NAME,
  VOL2_COVER_ALT,
  VOL2_COVER_IMAGE,
  VOL2_FORMAT,
  VOL2_GIANTS,
  VOL2_LEAD,
  VOL2_NOTES,
  VOL2_PRODUCT_NAME,
  type BestiaryGiant,
} from "@/lib/bestiary";
import {
  BestiaryFaq,
  BestiaryGiantList,
  BestiaryLicence,
  faqJsonLd,
} from "@/components/BestiaryParts";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { siteUrl } from "@/lib/site";

/**
 * Product page for the free sample and the two itch.io PDFs. Title, meta and
 * H1 stay with the SEO drafts. Buy links and Product schema render only while
 * the matching URL is set. There is no site checkout.
 */
export const metadata: Metadata = {
  title: BESTIARY_SEO.title,
  description: BESTIARY_SEO.description,
  alternates: { canonical: "/bestiary" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Giants of the World",
    url: "/bestiary",
    title: `${BESTIARY_SEO.title} · Giants of the World`,
    description: BESTIARY_SEO.description,
  },
  twitter: {
    card: "summary_large_image",
    site: "@TheGiantsCodex",
    title: `${BESTIARY_SEO.title} · Giants of the World`,
    description: BESTIARY_SEO.description,
  },
};

const buyLinkClass =
  "mt-5 inline-flex items-center justify-center rounded border border-border px-5 py-2.5 text-sm text-text-muted transition hover:border-accent-gold/50 hover:text-accent-gold";

function VolumeOffer({
  id,
  heading,
  lead,
  notes,
  formatLine,
  giants,
  cover,
  buy,
}: {
  id: string;
  heading: string;
  lead: string;
  notes: string;
  formatLine: string;
  giants: readonly BestiaryGiant[];
  cover?: ReactNode;
  buy: ReactNode;
}) {
  return (
    <article id={id} className="rounded-lg border border-border bg-surface p-5 sm:p-6">
      {cover}
      <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.25em] text-accent-gold/80 uppercase">
        Printable PDF · $6
      </p>
      <h2 className="mt-2 font-[family-name:var(--font-cinzel)] text-xl tracking-wide text-accent-gold sm:text-2xl">
        {heading}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-text-muted">{lead}</p>
      <BestiaryGiantList giants={giants} />
      <p className="mt-4 text-sm leading-relaxed text-text-muted">{notes}</p>
      <p className="mt-3 text-sm leading-relaxed text-text-muted">{formatLine}</p>
      <p className="mt-3 text-sm leading-relaxed text-text-muted">
        {BESTIARY_AI_DISCLOSURE}
      </p>
      {buy}
    </article>
  );
}

export default function BestiaryPage() {
  const onSale = Boolean(ITCH_URL || ITCH_URL_VOL2);
  const faqs = onSale ? [...BESTIARY_FAQS, BESTIARY_REFUND_FAQ] : BESTIARY_FAQS;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Bestiary",
          item: `${siteUrl}/bestiary`,
        },
      ],
    },
    faqJsonLd(faqs, `${siteUrl}/bestiary#faq`),
  ];
  if (ITCH_URL) {
    // No AggregateRating until real reviews exist (SEO draft).
    graph.push({
      "@type": "Product",
      "@id": `${siteUrl}/bestiary#vol-1`,
      name: VOL1_PRODUCT_NAME,
      description: `${VOL1_LEAD} ${VOL1_FORMAT}`,
      url: `${siteUrl}/bestiary`,
      offers: {
        "@type": "Offer",
        price: "6",
        priceCurrency: "USD",
        url: ITCH_URL,
      },
    });
  }
  if (ITCH_URL_VOL2) {
    graph.push({
      "@type": "Product",
      "@id": `${siteUrl}/bestiary#vol-2`,
      name: VOL2_PRODUCT_NAME,
      description: `${VOL2_LEAD} ${VOL2_FORMAT}`,
      url: `${siteUrl}/bestiary`,
      image: `${siteUrl}${VOL2_COVER_IMAGE}`,
      offers: {
        "@type": "Offer",
        price: "6",
        priceCurrency: "USD",
        url: ITCH_URL_VOL2,
      },
    });
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
        }}
      />
      <header className="mb-8">
        <h1 className="font-[family-name:var(--font-cinzel)] text-3xl tracking-wide text-accent-gold sm:text-4xl">
          {BESTIARY_SEO.h1}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-text-muted">
          {BESTIARY_SEO.description}
        </p>
      </header>

      <div className="flex flex-col gap-6">
        <article
          id="free-sample"
          className="rounded-lg border border-border bg-surface p-5 sm:p-6"
        >
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.25em] text-accent-gold/80 uppercase">
            Free
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-cinzel)] text-xl tracking-wide text-accent-gold sm:text-2xl">
            {SAMPLE_SEO.h1}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-muted">
            Three full entries: Balor, Polyphemus and Gogmagog. The download
            needs no account.
          </p>
          <Link
            href="/bestiary/free-sample"
            className="mt-5 inline-flex items-center justify-center rounded border border-accent-gold/60 bg-accent-gold/10 px-5 py-2.5 text-sm font-medium tracking-wide text-accent-gold transition hover:border-accent-gold hover:bg-accent-gold/20"
          >
            Read the free sample
          </Link>
        </article>

        {ITCH_URL ? (
          <VolumeOffer
            id="vol-1"
            heading={VOL1_PRODUCT_NAME}
            lead={VOL1_LEAD}
            notes={VOL1_NOTES}
            formatLine={VOL1_FORMAT}
            giants={VOL1_GIANTS}
            buy={
              <a
                href={ITCH_URL}
                target="_blank"
                rel="noopener"
                className={buyLinkClass}
              >
                {ITCH_BUY_LABEL}
              </a>
            }
          />
        ) : null}

        {ITCH_URL_VOL2 ? (
          <VolumeOffer
            id="vol-2"
            heading={VOL2_PRODUCT_NAME}
            lead={VOL2_LEAD}
            notes={VOL2_NOTES}
            formatLine={VOL2_FORMAT}
            giants={VOL2_GIANTS}
            cover={
              <figure className="mb-5">
                <ImagePlaceholder
                  src={VOL2_COVER_IMAGE}
                  alt={VOL2_COVER_ALT}
                  size="detail"
                />
                <figcaption className="mt-1.5 text-right text-[10px] tracking-[0.15em] text-text-muted/80 uppercase">
                  AI illustration
                </figcaption>
              </figure>
            }
            buy={
              <a
                href={ITCH_URL_VOL2}
                target="_blank"
                rel="noopener"
                className={buyLinkClass}
              >
                {ITCH_BUY_LABEL_VOL2}
              </a>
            }
          />
        ) : null}
      </div>

      <BestiaryFaq faqs={faqs} />
      <BestiaryLicence />
    </div>
  );
}
