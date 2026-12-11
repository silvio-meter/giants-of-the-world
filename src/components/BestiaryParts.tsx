import Link from "next/link";
import {
  COPYRIGHT_LINE,
  ITCH_URL,
  ITCH_URL_VOL2,
  SRD_ATTRIBUTION,
  VOL1_ENTRY_LINK_LABEL,
  VOL2_ENTRY_LINK_LABEL,
  isInBestiaryVol1,
  isInBestiaryVol2,
  type BestiaryGiant,
  type Faq,
} from "@/lib/bestiary";

/** Visible FAQ list. FAQPage schema is emitted only next to this. */
export function BestiaryFaq({ faqs }: { faqs: Faq[] }) {
  if (faqs.length === 0) return null;
  return (
    <section
      id="faq"
      className="mt-14 border-t border-border pt-10"
      aria-labelledby="bestiary-faq-heading"
    >
      <h2
        id="bestiary-faq-heading"
        className="font-[family-name:var(--font-cinzel)] text-xs tracking-[0.25em] text-accent-gold uppercase"
      >
        Frequently asked
      </h2>
      <dl className="mt-4 space-y-5">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <dt className="font-[family-name:var(--font-cinzel)] text-base text-text-primary">
              {faq.question}
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-text-muted">
              {faq.answer}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Rights line and the exact SRD 5.2 CC BY 4.0 attribution. */
export function BestiaryLicence() {
  return (
    <section className="mt-14 border-t border-border pt-6 text-xs leading-relaxed text-text-muted">
      <p>{COPYRIGHT_LINE}</p>
      <p className="mt-2">{SRD_ATTRIBUTION}</p>
    </section>
  );
}

export function faqJsonLd(faqs: Faq[], id: string) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** Catalogue names in a volume, each linking to its open entry. */
export function BestiaryGiantList({ giants }: { giants: readonly BestiaryGiant[] }) {
  return (
    <ul className="mt-4 divide-y divide-border/70">
      {giants.map((g) => (
        <li
          key={g.slug}
          className="flex flex-wrap items-baseline justify-between gap-x-4 py-2"
        >
          <Link
            href={`/giants/${g.slug}`}
            className="font-[family-name:var(--font-cinzel)] text-accent-gold hover:underline"
          >
            {g.name}
          </Link>
          <span className="text-sm text-text-muted">{g.line}</span>
        </li>
      ))}
    </ul>
  );
}

/** Small, unobtrusive itch.io cross-link on Vol. 1 entry pages. No new images. */
export function BestiaryVol1EntryLink({ slug }: { slug: string }) {
  if (!ITCH_URL || !isInBestiaryVol1(slug)) return null;
  return (
    <p className="mt-6 text-sm text-text-muted">
      <a
        href={ITCH_URL}
        target="_blank"
        rel="noopener"
        className="text-accent-gold underline underline-offset-2 hover:text-accent-gold/80"
      >
        {VOL1_ENTRY_LINK_LABEL}
      </a>
    </p>
  );
}

/** Same cross-link for Vol. 2. A slug is in one volume only. */
export function BestiaryVol2EntryLink({ slug }: { slug: string }) {
  if (!ITCH_URL_VOL2 || !isInBestiaryVol2(slug)) return null;
  return (
    <p className="mt-6 text-sm text-text-muted">
      <a
        href={ITCH_URL_VOL2}
        target="_blank"
        rel="noopener"
        className="text-accent-gold underline underline-offset-2 hover:text-accent-gold/80"
      >
        {VOL2_ENTRY_LINK_LABEL}
      </a>
    </p>
  );
}

