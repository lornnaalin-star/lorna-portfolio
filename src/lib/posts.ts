import { parse as parseYaml } from "yaml";
import { marked } from "marked";

/**
 * Essays live as Markdown files in src/content/writing/ — one file per essay.
 * They're written and published from the editor at /admin (Sveltia CMS),
 * which saves them straight into the GitHub repo.
 *
 * Only essays with `published: true` appear on the site; the rest stay drafts.
 */

export type Post = {
  slug: string;
  title: string;
  kind: "Essay" | "Reflection" | "Notes" | "Dispatch" | "Book";
  /** e.g. "Work in progress" — shown instead of “Featured” on the card */
  status?: string;
  /** display date, e.g. "Fall 2026" or "December 17, 2026" */
  date: string;
  /** ISO date used for ordering (newest first) */
  sortDate: string;
  readTime: string;
  excerpt: string;
  /** optional external link (e.g. to The Meridian). If set, the card links there instead. */
  href?: string;
  featured?: boolean;
  cover?: string;
  /** an optional epigraph shown on the card and page */
  quote?: string;
  quoteSource?: string;
  /** the essay itself, rendered from Markdown to HTML */
  html: string;
};

type FrontMatter = {
  title?: string;
  published?: boolean;
  featured?: boolean;
  kind?: Post["kind"];
  status?: string;
  date?: string;
  date_label?: string;
  excerpt?: string;
  read_time?: string;
  external_link?: string;
  cover?: string;
  quote?: string;
  quote_source?: string;
};

const files = import.meta.glob("/src/content/writing/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

marked.setOptions({ gfm: true, breaks: false });

function splitFrontMatter(raw: string): { data: FrontMatter; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  return { data: (parseYaml(match[1]) ?? {}) as FrontMatter, body: match[2] };
}

const formatDate = (iso?: string) => {
  if (!iso) return "";
  const d = new Date(`${String(iso).slice(0, 10)}T12:00:00`);
  return isNaN(d.getTime())
    ? String(iso)
    : d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
};

const estimateReadTime = (text: string) => {
  const words = text.replace(/[#>*_`\[\]()!-]/g, " ").split(/\s+/).filter(Boolean).length;
  return words === 0 ? "" : `${Math.max(1, Math.round(words / 220))} min`;
};

export const posts: Post[] = Object.entries(files)
  .map(([path, raw]): Post | null => {
    const { data, body } = splitFrontMatter(raw);
    if (!data.published) return null; // drafts stay hidden
    const slug = path.split("/").pop()!.replace(/\.md$/, "");
    return {
      slug,
      title: data.title ?? slug,
      kind: data.kind ?? "Essay",
      status: data.status || undefined,
      date: data.date_label || formatDate(data.date),
      sortDate: String(data.date ?? ""),
      readTime: data.read_time || estimateReadTime(body),
      excerpt: data.excerpt ?? "",
      href: data.external_link || undefined,
      featured: !!data.featured,
      cover: data.cover || undefined,
      quote: data.quote || undefined,
      quoteSource: data.quote_source || undefined,
      html: marked.parse(body.trim(), { async: false }) as string,
    };
  })
  .filter((p): p is Post => p !== null)
  // featured first, then newest first
  .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.sortDate.localeCompare(a.sortDate));
