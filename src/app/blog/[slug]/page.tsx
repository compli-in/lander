import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getPostBySlug, getAllSlugs, isCompanyAuthor } from '@/lib/blog';
import { TopNav } from '@/components/TopNav';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';

// Re-render hourly so scheduled posts appear on their date without a redeploy.
export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

/** Search engines cut titles at about 70 characters. */
const MAX_TITLE = 70;
const SUFFIX = ' | Compli';

/**
 * Keeps the "| Compli" suffix only when the full title still fits in search results.
 *
 * @param title - The post's title, or its shorter `seoTitle`.
 * @returns A title for the page's metadata.
 */
function searchTitle(title: string): string | { absolute: string } {
  return title.length + SUFFIX.length <= MAX_TITLE ? title : { absolute: title };
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: 'Post not found', robots: { index: false } };
  }

  return {
    title: searchTitle(post.seoTitle ?? post.title),
    description: post.description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: 'en-IN',
    author: isCompanyAuthor(post.author)
      ? { '@type': 'Organization', name: 'Compli', url: 'https://compli.in' }
      : {
          '@type': 'Person',
          name: post.author,
          ...(post.authorRole ? { jobTitle: post.authorRole } : {}),
          ...(post.authorUrl ? { url: post.authorUrl, sameAs: [post.authorUrl] } : {}),
          worksFor: { '@type': 'Organization', name: 'Compli', url: 'https://compli.in' },
        },
    publisher: {
      '@type': 'Organization',
      name: 'Compli',
      url: 'https://compli.in',
      logo: { '@type': 'ImageObject', url: 'https://compli.in/brand/compli-ink.svg' },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://compli.in/blog/${slug}`,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://compli.in',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://compli.in/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `https://compli.in/blog/${slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[color:var(--bg)] text-[color:var(--text)]">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <TopNav />
      <main className="pt-32 pb-20 px-6">
        <article className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm text-[color:var(--text-dim)] hover:text-[color:var(--text)] mb-8 transition-colors"
          >
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Blog
          </Link>

          <header className="mb-12">
            <div className="flex items-center gap-4 text-sm text-[color:var(--text-muted)] mb-4">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              {post.updated && post.updated !== post.date && (
                <>
                  <span>·</span>
                  <span>
                    Updated{' '}
                    <time dateTime={post.updated}>
                      {new Date(post.updated).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </time>
                  </span>
                </>
              )}
              <span>·</span>
              <span>{post.readingTime}</span>
              <span>·</span>
              <span>
                {post.authorUrl ? (
                  <a href={post.authorUrl} rel="author" className="hover:text-[color:var(--text)]">{post.author}</a>
                ) : (
                  post.author
                )}
                {post.authorRole ? `, ${post.authorRole}` : ''}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[color:var(--text)] leading-tight mb-6">
              {post.title}
            </h1>
            <p className="text-xl text-[color:var(--text-dim)] leading-relaxed">
              {post.description}
            </p>
          </header>

          <div className="prose prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-[color:var(--text)] prose-p:text-[color:var(--text-dim)] prose-li:text-[color:var(--text-dim)] prose-strong:text-[color:var(--text)] prose-a:text-[color:var(--accent)] prose-a:no-underline hover:prose-a:underline prose-code:text-[color:var(--text)] prose-code:bg-zinc-100 prose-pre:bg-[#09090b] prose-pre:text-zinc-100 prose-pre:border prose-pre:border-zinc-800 prose-blockquote:text-[color:var(--text-dim)] prose-blockquote:border-[color:var(--accent)]">
            <MDXRemote source={post.content} />
          </div>

          <RelatedGuide slug={slug} />
        </article>
      </main>
      <Footer />
    </div>
  );
}

/**
 * Points readers of a DPDP or CERT-In post to the matching overview page, so
 * the two overview pages collect links from every post on their subject.
 *
 * @param slug - The post's slug.
 * @returns A short link block, or nothing when no overview fits.
 */
function RelatedGuide({ slug }: { slug: string }) {
  const s = slug.toLowerCase();
  const guide = s.includes('cert-in')
    ? { href: '/cert-in-compliance', label: 'CERT-In compliance: the full checklist and how Compli tracks it' }
    : s.includes('dpdp')
      ? { href: '/dpdp-compliance', label: 'DPDP Act compliance: every duty, the deadlines, and how Compli tracks them' }
      : null;
  if (!guide) return null;
  return (
    <aside className="mt-16 rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-6">
      <p className="text-sm text-[color:var(--text-muted)]">Overview</p>
      <Link href={guide.href} className="mt-1 block text-lg font-medium text-[color:var(--text)] hover:underline">
        {guide.label}
      </Link>
    </aside>
  );
}
