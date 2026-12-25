import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

const contentDirectory = path.join(process.cwd(), 'content/blog');

export interface BlogPost {
  slug: string;
  title: string;
  /** A shorter title for search results, from `seoTitle:` in the front matter. */
  seoTitle?: string;
  description: string;
  date: string;
  /** When the post was last revised, from `updated:` in the front matter. */
  updated?: string;
  author: string;
  /** Set when `author` is a named person: their role, shown under the title. */
  authorRole?: string;
  /** A public profile for the author (LinkedIn or similar). */
  authorUrl?: string;
  readingTime: string;
  content: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** When the post was last revised, from `updated:` in the front matter. */
  updated?: string;
  author: string;
  /** Set when `author` is a named person: their role, shown under the title. */
  authorRole?: string;
  /** A public profile for the author (LinkedIn or similar). */
  authorUrl?: string;
  readingTime: string;
}

function normalizeDate(raw: unknown): string {
  if (!raw) return new Date().toISOString();
  if (raw instanceof Date) return raw.toISOString().split('T')[0];
  return String(raw);
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }

  const files = fs.readdirSync(contentDirectory);
  const now = new Date();

  const posts = files
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, '');
      const filePath = path.join(contentDirectory, file);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContents);
      const stats = readingTime(content);

      return {
        slug,
        title: data.title || slug,
        description: data.description || '',
        date: normalizeDate(data.date),
        updated: data.updated ? normalizeDate(data.updated) : undefined,
        author: data.author || 'Compli Team',
        authorRole: data.authorRole || undefined,
        authorUrl: data.authorUrl || undefined,
        readingTime: stats.text,
      };
    })
    .filter((post) => new Date(post.date) <= now)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(contentDirectory, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);
  const date = normalizeDate(data.date);
  if (new Date(date) > new Date()) return null; // scheduled: hidden until its date (UTC)
  const stats = readingTime(content);

  return {
    slug,
    title: data.title || slug,
    seoTitle: data.seoTitle || undefined,
    description: data.description || '',
    date,
    updated: data.updated ? normalizeDate(data.updated) : undefined,
    author: data.author || 'Compli Team',
    authorRole: data.authorRole || undefined,
    authorUrl: data.authorUrl || undefined,
    readingTime: stats.text,
    content,
  };
}

/**
 * True when the byline names the company rather than a person.
 *
 * @param author - The `author` value from a post's front matter.
 * @returns Whether structured data should describe the author as an organisation.
 */
export function isCompanyAuthor(author: string): boolean {
  return /^compli( team)?$/i.test(author.trim());
}

export function getAllSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}
