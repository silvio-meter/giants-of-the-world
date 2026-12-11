/**
 * Giants Bestiary Vol. 2 itch.io listing.
 * Twelve open catalogue slugs, none shared with Vol. 1 or the free sample,
 * none on the hold list.
 */

import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  isCatalogueHeld,
  isNeverOpen,
} from "../src/lib/catalogue-hold.ts";
import {
  BESTIARY_AI_DISCLOSURE,
  ITCH_BUY_LABEL_VOL2,
  ITCH_HERO_BUY_LABEL_VOL2,
  ITCH_URL_VOL2,
  SAMPLE_GIANTS,
  VOL1_SLUGS,
  VOL2_COVER_ALT,
  VOL2_COVER_IMAGE,
  VOL2_ENTRY_LINK_LABEL,
  VOL2_FORMAT,
  VOL2_GIANTS,
  VOL2_LEAD,
  VOL2_NOTES,
  VOL2_PRODUCT_NAME,
  VOL2_SLUGS,
  isInBestiaryVol1,
  isInBestiaryVol2,
} from "../src/lib/bestiary.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const master = JSON.parse(read("src/data/giants.json"));
const bySlug = new Map(master.map((g) => [g.slug, g]));

const EM = "\u2014";
const EN = "\u2013";

test("Vol. 2 itch URL, price label and product copy", () => {
  assert.equal(ITCH_URL_VOL2, "https://logosom.itch.io/giants-bestiary-vol-2");
  assert.equal(ITCH_BUY_LABEL_VOL2, "Giants Bestiary Vol. 2 ($6 on itch.io)");
  assert.equal(
    ITCH_HERO_BUY_LABEL_VOL2,
    "Giants Bestiary Vol. 2 · $6 on itch.io"
  );
  assert.equal(VOL2_ENTRY_LINK_LABEL, "In the Giants Bestiary Vol. 2");
  assert.equal(
    VOL2_PRODUCT_NAME,
    "Giants Bestiary Vol. 2: 12 Giants from World Myth"
  );
  assert.match(VOL2_LEAD, /No overlap with Vol\. 1 or the free sample/);
  assert.match(VOL2_NOTES, /three adventure hooks/);
  assert.match(VOL2_NOTES, /untested/);
  assert.match(VOL2_NOTES, /SRD 5\.2/);
  assert.match(VOL2_NOTES, /5E compatible/);
  assert.match(VOL2_FORMAT, /40 pages, A4, printable PDF/);
  assert.match(BESTIARY_AI_DISCLOSURE, /AI-generated/);
  assert.match(BESTIARY_AI_DISCLOSURE, /reviewed by the author/);
  assert.equal(VOL2_COVER_IMAGE, "/images/giants/ojancanu.jpg");
  assert.equal(VOL2_COVER_ALT, "Ojáncanu of Cantabria");
  assert.equal(existsSync(join(root, "public", VOL2_COVER_IMAGE.slice(1))), true);
});

test("Vol. 2 has twelve open catalogue slugs, disjoint from Vol. 1 and the sample", () => {
  assert.equal(VOL2_SLUGS.length, 12);
  assert.equal(VOL2_GIANTS.length, 12);
  assert.equal(new Set(VOL2_SLUGS).size, 12);
  const sample = new Set(SAMPLE_GIANTS.map((g) => g.slug));
  for (const giant of VOL2_GIANTS) {
    const entry = bySlug.get(giant.slug);
    assert.ok(entry, `missing catalogue entry for slug ${giant.slug}`);
    assert.equal(entry.name, giant.name, `${giant.slug} name drifted from the catalogue`);
    assert.equal(entry.freeEntry, true, `${giant.slug} is not an open entry`);
    assert.equal(isCatalogueHeld(giant.slug), false, `${giant.slug} is on the hold list`);
    assert.equal(isNeverOpen(giant.slug), false, `${giant.slug} is never-open`);
    assert.equal(isInBestiaryVol2(giant.slug), true);
    assert.equal(isInBestiaryVol1(giant.slug), false, `${giant.slug} is also in Vol. 1`);
    assert.equal(sample.has(giant.slug), false, `${giant.slug} is in the free sample`);
    assert.equal(VOL1_SLUGS.includes(giant.slug), false);
  }
  assert.equal(isInBestiaryVol2("thrym"), false);
  assert.equal(isInBestiaryVol2("balor"), false);
  assert.equal(isInBestiaryVol2("polyphemus"), false);
  assert.equal(isInBestiaryVol2("gogmagog"), false);
});

test("Vol. 2 buy links sit beside Vol. 1 on the bestiary, sample, home and entries", () => {
  const entryPage = read("src/app/giants/[slug]/page.tsx");
  assert.ok(entryPage.includes("BestiaryVol2EntryLink"));
  assert.ok(entryPage.includes("<BestiaryVol2EntryLink slug={giant.slug} />"));

  const parts = read("src/components/BestiaryParts.tsx");
  assert.ok(parts.includes("href={ITCH_URL_VOL2}"));
  assert.ok(parts.includes("{VOL2_ENTRY_LINK_LABEL}"));
  assert.ok(parts.includes("isInBestiaryVol2(slug)"));

  const bestiaryPage = read("src/app/bestiary/page.tsx");
  assert.ok(bestiaryPage.includes("href={ITCH_URL_VOL2}"));
  assert.ok(bestiaryPage.includes("{ITCH_BUY_LABEL_VOL2}"));
  assert.ok(bestiaryPage.includes("VOL2_COVER_IMAGE"));
  assert.ok(bestiaryPage.includes("AI illustration"));
  assert.ok(bestiaryPage.includes('id="vol-1"'));
  assert.ok(bestiaryPage.includes('id="vol-2"'));
  assert.ok(bestiaryPage.includes('id="free-sample"'));

  const sample = read("src/app/bestiary/free-sample/page.tsx");
  assert.ok(sample.includes("href={ITCH_URL_VOL2}"));
  assert.ok(sample.includes("{ITCH_BUY_LABEL_VOL2}"));

  const home = read("src/app/page.tsx");
  assert.ok(home.includes("href={ITCH_URL_VOL2}"));
  assert.ok(home.includes("{ITCH_BUY_LABEL_VOL2}"));
  assert.ok(home.includes("{ITCH_HERO_BUY_LABEL_VOL2}"));
  const hero1 = home.indexOf("{ITCH_HERO_BUY_LABEL}");
  const hero2 = home.indexOf("{ITCH_HERO_BUY_LABEL_VOL2}");
  const tools1 = home.indexOf("{ITCH_BUY_LABEL}");
  const tools2 = home.indexOf("{ITCH_BUY_LABEL_VOL2}");
  assert.ok(hero1 !== -1 && hero2 > hero1, "Vol. 2 hero button follows Vol. 1");
  assert.ok(tools2 > tools1, "Vol. 2 tools link follows Vol. 1");
});

test("new bestiary copy has no em dash or en dash", () => {
  for (const file of [
    "src/lib/bestiary.ts",
    "src/app/bestiary/page.tsx",
    "src/app/bestiary/free-sample/page.tsx",
    "src/components/BestiaryParts.tsx",
  ]) {
    const src = read(file);
    assert.equal(src.includes(EM), false, `${file} has an em dash`);
    assert.equal(src.includes(EN), false, `${file} has an en dash`);
    assert.ok(!/D&D|Dungeons/i.test(src), `${file} names the game`);
  }
});
