const WP_API_URL = import.meta.env.PUBLIC_WP_API_URL || 'https://cms.9to5internet.com/wp-json/wp/v2';

export interface WPPost {
  id: number;
  slug: string;
  date: string;
  modified: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  _embedded?: {
    author?: Array<{ name: string; slug: string }>;
    'wp:featuredmedia'?: Array<{ source_url: string; alt_text: string }>;
    'wp:term'?: Array<Array<{ id: number; name: string; slug: string }>>;
  };
}

export interface WPCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
}

export async function getLatestPosts(perPage = 20): Promise<WPPost[]> {
  try {
    const res = await fetch(`${WP_API_URL}/posts?_embed&per_page=${perPage}`);
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function getPostsByCategory(categorySlug: string, perPage = 20): Promise<{ category: WPCategory | null; posts: WPPost[] }> {
  try {
    const catRes = await fetch(`${WP_API_URL}/categories?slug=${encodeURIComponent(categorySlug)}`);
    if (!catRes.ok) return { category: null, posts: [] };
    const categories: WPCategory[] = await catRes.json();
    if (!categories.length) return { category: null, posts: [] };

    const category = categories[0];
    const postsRes = await fetch(`${WP_API_URL}/posts?categories=${category.id}&_embed&per_page=${perPage}`);
    const posts: WPPost[] = postsRes.ok ? await postsRes.json() : [];
    return { category, posts };
  } catch {
    return { category: null, posts: [] };
  }
}

export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  try {
    const res = await fetch(`${WP_API_URL}/posts?slug=${encodeURIComponent(slug)}&_embed`);
    if (!res.ok) return null;
    const posts: WPPost[] = await res.json();
    return posts.length > 0 ? posts[0] : null;
  } catch {
    return null;
  }
}

export function extractPostMeta(post: WPPost) {
  const featuredImage =
    post._embedded?.['wp:featuredmedia']?.[0]?.source_url ||
    'https://placehold.co/800x450/181b21/38bdf8?text=9to5Internet';
  const imageAlt =
    post._embedded?.['wp:featuredmedia']?.[0]?.alt_text || post.title.rendered.replace(/<[^>]*>?/gm, '');
  const author = post._embedded?.author?.[0]?.name || '9to5Internet Staff';
  const category = post._embedded?.['wp:term']?.[0]?.[0] || {
    name: 'Tech',
    slug: 'tech',
  };

  return { featuredImage, imageAlt, author, category };
}

export function injectMidArticleAd(htmlContent: string): string {
  const adHtml = `
    <div class="ad-container">
      <div class="ad-label">Advertisement</div>
      <div style="min-height: 90px; display: flex; align-items: center; justify-content: center;">
        <!-- Paste In-Article Google AdSense Snippet Here -->
      </div>
    </div>
  `;
  const paragraphs = htmlContent.split('</p>');
  if (paragraphs.length > 3) {
    paragraphs.splice(2, 0, adHtml);
    return paragraphs.join('</p>');
  }
  return htmlContent;
}
