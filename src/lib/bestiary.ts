/**
 * /bestiary and /bestiary/free-sample: constants and copy.
 *
 * Sample and page SEO copy comes from the SEO drafts
 * (seo-bestiary-drafts-2026-11-11.md) and Catalogue's sample draft
 * (bestiary-sample-draft-2026-11-11.md). Volume blurbs follow the live itch.io
 * listings. Draft lines that still carry a [placeholder] are left out. No em
 * dash and no en dash in visible copy, and never the name of the game the 5E
 * notes are compatible with: "5E compatible" only.
 *
 * Plain data with no imports, so node --test can load it directly.
 */

/**
 * The paid Vol. 1 is sold on itch.io first (owner decision, 11 Nov 2026).
 * The listing went live on 18 Nov 2026. The buy button, the Product schema
 * and the refund FAQ show when this is set. Leave as null to hide them.
 */
export const ITCH_URL: string | null =
  "https://logosom.itch.io/giants-bestiary-vol-1";

/** Visible buy-link text. The $6 is the itch.io listing price, not a site checkout. */
export const ITCH_BUY_LABEL = "Giants Bestiary Vol. 1 ($6 on itch.io)";

/** Homepage hero button. Secondary to "Enter the Catalogue"; middle dot, not an em dash. */
export const ITCH_HERO_BUY_LABEL = "Giants Bestiary Vol. 1 · $6 on itch.io";

/** One catalogue giant named in a bestiary volume. `line` is tradition, not a new claim. */
export type BestiaryGiant = {
  slug: string;
  name: string;
  line: string;
};

/**
 * The twelve giants in Vol. 1. Entry pages for these slugs show a small
 * itch.io cross-link. Names are the catalogue names. None are on the hold list.
 */
export const VOL1_GIANTS: readonly BestiaryGiant[] = [
  { slug: "thrym", name: "Thrym", line: "Norse" },
  { slug: "skrymir", name: "Skrymir", line: "Norse" },
  { slug: "cormoran", name: "Cormoran", line: "Cornwall" },
  { slug: "ysbaddaden", name: "Ysbaddaden Bencawr", line: "Welsh" },
  { slug: "antaeus", name: "Antaeus", line: "Greek" },
  { slug: "talos", name: "Talos", line: "Greek" },
  { slug: "geryon", name: "Geryon", line: "Greek" },
  { slug: "katallani", name: "Katallani", line: "Albanian" },
  { slug: "baqbaq-devi", name: "Baqbaq-Devi", line: "Georgian" },
  { slug: "humbaba", name: "Humbaba", line: "Mesopotamia" },
  { slug: "tepegoz", name: "Tepegöz", line: "Oghuz Turkic" },
  { slug: "shuten-doji", name: "Shuten Dōji", line: "Japanese" },
];

export const VOL1_SLUGS = VOL1_GIANTS.map((g) => g.slug);

const VOL1_SLUG_SET: ReadonlySet<string> = new Set(VOL1_SLUGS);

export function isInBestiaryVol1(slug: string): boolean {
  return VOL1_SLUG_SET.has(slug);
}

/** Small entry-page cross-link label. */
export const VOL1_ENTRY_LINK_LABEL = "In the Giants Bestiary Vol. 1";

/** itch.io product title for Vol. 1. */
export const VOL1_PRODUCT_NAME =
  "Giants Bestiary Vol. 1: 12 Giants from World Myth";

export const VOL1_LEAD =
  "Twelve giants from the Giants Codex, written for the table.";

export const VOL1_NOTES =
  "Each entry has the account as the sources tell it, what the oldest sources say and what came later, adventure hooks, system-neutral game notes, and optional 5E compatible notes (untested, SRD 5.2, every change listed). Every claim is drawn from the sources listed in the PDF. No invented lore, no made-up measurements.";

export const VOL1_FORMAT =
  "41 pages, A4, printable PDF. For personal use and use at your table. No resale or redistribution.";

/**
 * Paid Vol. 2, live on itch.io. Same price and the same rules as Vol. 1.
 * Leave the URL null to hide the buy link, the Product schema and the
 * entry-page cross-link.
 */
export const ITCH_URL_VOL2: string | null =
  "https://logosom.itch.io/giants-bestiary-vol-2";

export const ITCH_BUY_LABEL_VOL2 = "Giants Bestiary Vol. 2 ($6 on itch.io)";

/** Homepage hero button. Middle dot, matching Vol. 1. */
export const ITCH_HERO_BUY_LABEL_VOL2 =
  "Giants Bestiary Vol. 2 · $6 on itch.io";

/**
 * The twelve giants in Vol. 2, in the listing order. No overlap with Vol. 1
 * or the free sample. All are open catalogue entries.
 */
export const VOL2_GIANTS: readonly BestiaryGiant[] = [
  { slug: "hrungnir", name: "Hrungnir", line: "Norse" },
  { slug: "surtr", name: "Surtr", line: "Norse" },
  { slug: "troll-iceland", name: "Tröll", line: "Icelandic" },
  { slug: "fomorians", name: "Fomorians", line: "Irish" },
  { slug: "ojancanu", name: "Ojáncanu", line: "Cantabrian" },
  { slug: "rubezahl", name: "Rübezahl", line: "German, Silesian, Czech" },
  { slug: "klek", name: "Klek", line: "Croatian" },
  { slug: "svyatogor", name: "Svyatogor", line: "Russian byliny" },
  { slug: "alcyoneus", name: "Alcyoneus", line: "Greek" },
  { slug: "enceladus", name: "Enceladus", line: "Greek" },
  { slug: "orion", name: "Orion", line: "Greek" },
  { slug: "fangfeng", name: "Fangfeng", line: "Chinese" },
];

export const VOL2_SLUGS = VOL2_GIANTS.map((g) => g.slug);

const VOL2_SLUG_SET: ReadonlySet<string> = new Set(VOL2_SLUGS);

export function isInBestiaryVol2(slug: string): boolean {
  return VOL2_SLUG_SET.has(slug);
}

export const VOL2_ENTRY_LINK_LABEL = "In the Giants Bestiary Vol. 2";

export const VOL2_PRODUCT_NAME =
  "Giants Bestiary Vol. 2: 12 Giants from World Myth";

export const VOL2_LEAD =
  "Twelve more giants from the Giants Codex, written for the table. No overlap with Vol. 1 or the free sample.";

export const VOL2_NOTES =
  "Each entry has the account as the sources tell it, what the oldest sources say and what came later, three adventure hooks, system-neutral game notes, and optional 5E compatible notes (untested, SRD 5.2, every change listed). Every claim is drawn from the sources listed in the PDF. No invented lore, no made-up measurements. Where the record is silent, the book says so.";

export const VOL2_FORMAT =
  "40 pages, A4, printable PDF. For personal use and use at your table. No resale or redistribution.";

/**
 * Cover for Vol. 2. Reuses the approved catalogue image. Do not add a new file.
 * Alt text is the catalogue imageAlt for Ojáncanu.
 */
export const VOL2_COVER_IMAGE = "/images/giants/ojancanu.jpg";

export const VOL2_COVER_ALT = "Ojáncanu of Cantabria";

/** Same disclosure as the itch.io listings, for both volumes. */
export const BESTIARY_AI_DISCLOSURE =
  "Illustrations are AI-generated. Text drafted with AI assistance and reviewed by the author.";

/** Public path of the free sample. The file itself goes in public/downloads/. */
export const SAMPLE_PDF_PATH = "/downloads/giants-bestiary-sample.pdf";

/**
 * Public itch.io listing for the free sample. This is not the paid Vol. 1
 * (see ITCH_URL).
 */
export const SAMPLE_ITCH_URL =
  "https://logosom.itch.io/giants-bestiary-free-sample";

/** Umami pdf_sample_download sku. */
export const SAMPLE_SKU = "sample-3-giants";

/** One Seam source tag for the optional form on the sample page. */
export const SAMPLE_NEWSLETTER_SOURCE = "prep-sample";

/** The three sample entries, with the italic line from Catalogue's draft. */
export const SAMPLE_GIANTS = [
  { slug: "balor", name: "Balor", line: "Fomorian king. Irish tradition." },
  {
    slug: "polyphemus",
    name: "Polyphemus",
    line: "Cyclops of the Odyssey. Greek tradition.",
  },
  {
    slug: "gogmagog",
    name: "Gogmagog",
    line: "Last giant of Albion. British tradition.",
  },
] as const;

export const COPYRIGHT_LINE = "© LOGOSOM";

/**
 * The exact attribution the SRD 5.2 Legal Information page requires
 * (checked by Catalogue on 11 Nov 2026). Do not edit the wording.
 */
export const SRD_ATTRIBUTION =
  "This work includes material from the System Reference Document 5.2 (“SRD 5.2”) by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.";

export type Faq = { question: string; answer: string };

export const BESTIARY_SEO = {
  title: "Giants Bestiary PDF: sourced giants for your table",
  // SEO draft meta with the [N] entry-count placeholder left out.
  description:
    "A printable PDF bestiary of giants from world myth and folklore, each with sources, motifs and table notes. Read a free sample of three entries first.",
  h1: "The Giants Bestiary",
};

export const BESTIARY_FAQS: Faq[] = [
  {
    question: "Can I try it first?",
    answer:
      "Yes. The free sample has three full entries: Balor, Polyphemus and Gogmagog.",
  },
  {
    question: "How do Vol. 1 and Vol. 2 differ?",
    answer:
      "They are two PDFs at the same price. Vol. 2 is twelve more giants. It does not repeat Vol. 1 or the free sample.",
  },
  {
    question: "Can I use it at my table?",
    answer:
      "Yes. Each entry has optional 5E compatible notes built on SRD 5.2 material, credited in the PDF under CC BY 4.0. The notes are untested.",
  },
];

/** Shown when at least one volume is on sale. */
export const BESTIARY_REFUND_FAQ: Faq = {
  question: "What if it is not for me?",
  answer: "Write to hello@giantscodex.com and we will refund you.",
};

export const SAMPLE_SEO = {
  title: "Free giants bestiary sample: Balor, Polyphemus, Gogmagog",
  description:
    "Download three full entries from the Giants Bestiary for free: Balor of the Evil Eye, Polyphemus the Cyclops and Gogmagog, last giant of Albion. Sourced, printable PDF.",
  h1: "A free sample: three giants",
};

export const SAMPLE_FAQS: Faq[] = [
  {
    question: "Do I need an account to download the sample?",
    answer:
      "No. The download is free and needs no account. You can join One Seam on the same page if you want one giant story a week.",
  },
  {
    question: "Why these three giants?",
    answer:
      "They come from three traditions, Irish myth, the Odyssey and British chronicle, and each shows a different kind of giant: a war king, a herdsman and the last giant of Albion.",
  },
];
