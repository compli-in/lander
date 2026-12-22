import Link from 'next/link';
import { getAllPosts } from '@/lib/blog';
import { TopNav } from '@/components/TopNav';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Blog: DPDP Act, CERT-In, ISO 27001 and SOC 2 guides',
  description:
    'Plain-English guides to Indian compliance: the DPDP Act and Rules 2025, CERT-In directions, RBI and SEBI cyber security rules, ISO 27001 and SOC 2.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  const posts = getAllPosts();

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Compli blog',
    url: 'https://compli.in/blog',
    inLanguage: 'en-IN',
    publisher: { '@type': 'Organization', name: 'Compli', url: 'https://compli.in' },
    blogPost: posts.slice(0, 50).map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `https://compli.in/blog/${post.slug}`,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
    })),
  };

  return (
    <div className="min-h-screen bg-[color:var(--bg)] text-[color:var(--text)]">
      <JsonLd data={blogSchema} />
      <TopNav />
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-semibold tracking-tight text-[color:var(--text)] mb-4">Blog</h1>
          <p className="text-lg text-[color:var(--text-dim)] mb-12">
            Plain-English guides to Indian compliance: the DPDP Act, CERT-In, RBI and SEBI rules, ISO 27001 and SOC 2.
          </p>

          {posts.length === 0 ? (
            <div className="text-center py-16 bg-[color:var(--bg-card)] rounded-2xl border border-[color:var(--border)]">
              <p className="text-[color:var(--text-muted)]">No posts yet. Check back soon!</p>
            </div>
          ) : (
            <div className="space-y-8">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="group border border-[color:var(--border)] bg-[color:var(--bg-card)] rounded-2xl p-8 hover:border-[color:var(--accent)]/50 transition-all"
                >
                  <Link href={`/blog/${post.slug}`}>
                    <div className="flex items-center gap-4 text-sm text-[color:var(--text-muted)] mb-3">
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </time>
                      <span>·</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h2 className="text-2xl font-semibold text-[color:var(--text)] mb-3 group-hover:text-[color:var(--accent)] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-[color:var(--text-dim)] leading-relaxed mb-4">
                      {post.description}
                    </p>
                    <span className="text-[color:var(--accent)] font-medium text-sm group-hover:underline">
                      Read more →
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
