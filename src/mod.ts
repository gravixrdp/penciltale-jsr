/**
 * PencilTale - free hand-drawn pencil illustrations for websites and apps.
 *
 * 753 illustrations in 39 categories, transparent PNG/WebP, no attribution,
 * and the whole set can be recolored to your brand colors at
 * https://penciltale.in/
 *
 * Data is read live from the PencilTale sitemap, so every page and image
 * URL returned here is the exact URL used on the website.
 *
 * @example
 * ```ts
 * import { searchIllustrations } from "@penciltale/illustrations";
 *
 * const results = await searchIllustrations("empty cart");
 * console.log(results[0].image);
 * ```
 *
 * @module
 */

/** One PencilTale illustration with its exact website page and image URLs. */
export interface Illustration {
  /** URL slug, for example "empty-cart-v2". */
  slug: string;
  /** Human readable title derived from the slug. */
  title: string;
  /** Detail page on penciltale.in where it can be recolored and downloaded. */
  page: string;
  /** Exact illustration image URL as used on the website, or null. */
  image: string | null;
}

/** Live PencilTale sitemap used as the data source. */
export const SITEMAP = "https://penciltale.in/sitemap.xml";

let cache: Illustration[] | null = null;

/** Parse illustration entries out of the PencilTale sitemap XML. */
export function parseSitemap(xml: string): Illustration[] {
  const items: Illustration[] = [];
  for (const block of xml.split("<url>").slice(1)) {
    const page = block.match(
      /<loc>(https:\/\/penciltale\.in\/illustrations\/[^<]+)<\/loc>/,
    )?.[1];
    if (!page) continue;
    const image = block.match(/<image:loc>([^<]+)<\/image:loc>/)?.[1] ?? null;
    const slug = page
      .replace("https://penciltale.in/illustrations/", "")
      .replace(/\/$/, "");
    items.push({ slug, title: slug.replace(/-/g, " "), page, image });
  }
  return items;
}

/** List every PencilTale illustration with exact page and image URLs. */
export async function listIllustrations(): Promise<Illustration[]> {
  if (cache) return cache;
  const res = await fetch(SITEMAP);
  if (!res.ok) throw new Error("PencilTale sitemap HTTP " + res.status);
  cache = parseSitemap(await res.text());
  return cache;
}

/** Search illustrations by words in the slug, best matches first. */
export async function searchIllustrations(
  query: string,
  limit = 10,
): Promise<Illustration[]> {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const all = await listIllustrations();
  if (words.length === 0) return all.slice(0, limit);
  return all
    .map((item) => ({
      item,
      score: words.filter((w) => item.slug.includes(w)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.item);
}

/** Get one illustration by exact slug, or null when it does not exist. */
export async function getIllustration(
  slug: string,
): Promise<Illustration | null> {
  const all = await listIllustrations();
  return all.find((i) => i.slug === slug) ?? null;
}
