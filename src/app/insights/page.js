import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getBlogPosts, getBlogCategories, getPublishedBlogPostCount } from '@/lib/blog';
import InsightsListing from '@/components/blog/InsightsListing';
import { normalizeCopyDashes } from '@/lib/renderBlogMarkdown';
import { pageMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';
import { INSIGHTS_PAGE_SIZE, insightsPageHref } from '@/lib/insightsFilters';

const INSIGHTS_META = {
  title: 'Software, AI & Digital Transformation Insights | Nexuron',
  description:
    'Practical guides on AI, custom software, hiring developers, and digital transformation from the Nexuron Technologies team.',
  path: '/insights',
};

function listingPage(searchParams) {
  const page = Math.max(1, parseInt(searchParams?.page || '1', 10) || 1);
  return page;
}

/** Category, tag, and search URLs are redirected away. Paginated listings stay indexable. */
export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const page = listingPage(sp);
  const isFiltered = Boolean(
    sp.category ||
    sp.tag ||
    (typeof sp.q === 'string' && sp.q.trim()),
  );

  let totalPages = 1;
  try {
    const count = await getPublishedBlogPostCount();
    totalPages = Math.max(1, Math.ceil(count / INSIGHTS_PAGE_SIZE));
  } catch {
    totalPages = 1;
  }
  const safePage = Math.min(page, totalPages);
  const path = safePage > 1 ? `/insights?page=${safePage}` : '/insights';
  const base = pageMetadata({
    ...INSIGHTS_META,
    path,
    title: safePage > 1 ? `${INSIGHTS_META.title} | Page ${safePage}` : INSIGHTS_META.title,
  });
  if (!isFiltered) return base;

  return {
    ...base,
    alternates: { canonical: absoluteUrl('/insights') },
    openGraph: {
      ...base.openGraph,
      url: absoluteUrl('/insights'),
    },
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

/** ISR (seconds). Must match `BLOG_REVALIDATE_SECONDS` in `@/lib/blog`. */
export const revalidate = 60;

export default async function BlogPage({ searchParams }) {
  const sp = await searchParams;
  const requestedPage = listingPage(sp);
  let posts = [];
  let categories = [];
  let allPostsTotal = 0;

  try {
    [{ posts }, categories, allPostsTotal] = await Promise.all([
      getBlogPosts({ page: 1, limit: 1000 }),
      getBlogCategories(),
      getPublishedBlogPostCount(),
    ]);
  } catch (err) {
    console.error('[BlogPage] Failed to load blog data:', err.message);
  }

  const totalPages = Math.max(1, Math.ceil((posts.length || allPostsTotal || 0) / INSIGHTS_PAGE_SIZE));
  if (requestedPage > totalPages) redirect(insightsPageHref(totalPages));
  const currentPage = requestedPage;

  const listingPosts = posts.map((post) => ({
    id: post.id,
    title: normalizeCopyDashes(post.title),
    slug: post.slug,
    excerpt: post.excerpt ? normalizeCopyDashes(post.excerpt) : post.excerpt,
    cover_image_url: post.cover_image_url,
    published_at: post.published_at ? new Date(post.published_at).toISOString() : null,
    read_time_minutes: post.read_time_minutes,
    is_featured: Boolean(post.is_featured),
    author_name: post.author_name,
    author_avatar: post.author_avatar,
    category_color: post.category_color,
    category_slug: post.category_slug,
    categories: post.categories || [],
    search_text: (post.categories || []).map((cat) => cat.name).filter(Boolean).join(' '),
  }));

  return (
    <div className="insights-scope min-h-screen bg-white font-sans">
      <section className="bg-white pt-24 pb-10 px-4 sm:px-6 border-b border-gray-100">
        <div className="container mx-auto max-w-[1200px]">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#00102A] mb-4 tracking-tight">
            Insights
          </h1>
          <p className="text-base md:text-lg text-gray-500 max-w-2xl leading-relaxed">
            Insights, tutorials, and updates from the Nexuron Technologies team. Learn how to build better digital products.
          </p>
        </div>
      </section>

      <InsightsListing
        posts={listingPosts}
        categories={categories}
        totalPosts={allPostsTotal}
        initialPage={currentPage}
      />

      {listingPosts.length > 0 && (
        <nav className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pb-16" aria-label="All insights">
          <h2 className="text-lg font-bold text-[#00102A] mb-4">All insights</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
            {listingPosts.map((post) => (
              <li key={post.id}>
                <Link href={`/insights/${post.slug}`} className="text-sm text-gray-600 hover:text-[#2667ff]">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
          {totalPages > 1 && (
            <p className="mt-6 flex flex-wrap gap-3 text-sm">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Link
                  key={page}
                  href={insightsPageHref(page)}
                  className={page === currentPage ? 'font-semibold text-[#00102A]' : 'text-gray-600 hover:text-[#2667ff]'}
                >
                  Page {page}
                </Link>
              ))}
            </p>
          )}
        </nav>
      )}
    </div>
  );
}
