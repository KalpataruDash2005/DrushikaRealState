import blogPostsData from "@/data/blog-posts.json";
import { BlogCategory, BlogPost } from "@/types";

export const BLOG_POSTS: BlogPost[] = blogPostsData as BlogPost[];
export const POSTS_PER_PAGE = 12;

export function getAllCategories(): (BlogCategory & { count: number })[] {
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const post of BLOG_POSTS) {
    for (const cat of post.categories) {
      const existing = map.get(cat.slug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(cat.slug, { ...cat, count: 1 });
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}

export function getPaginatedPosts(page: number, perPage = POSTS_PER_PAGE) {
  const totalPosts = BLOG_POSTS.length;
  const totalPages = Math.max(1, Math.ceil(totalPosts / perPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * perPage;
  return {
    posts: BLOG_POSTS.slice(start, start + perPage),
    currentPage: safePage,
    totalPages,
    totalPosts,
  };
}

export function getPostsByCategory(categorySlug: string) {
  return BLOG_POSTS.filter((post) =>
    post.categories.some((c) => c.slug === categorySlug)
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const catSlugs = new Set(post.categories.map((c) => c.slug));
  return BLOG_POSTS.filter(
    (other) =>
      other.id !== post.id &&
      other.categories.some((c) => catSlugs.has(c.slug))
  ).slice(0, limit);
}

export function formatBlogDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate.slice(0, 10);
  return parsed.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
