import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BlogListingView } from "@/components/blog/BlogListingView";
import {
  BLOG_POSTS,
  POSTS_PER_PAGE,
  getAllCategories,
  getPaginatedPosts,
} from "@/lib/blog";

interface BlogPaginatedPageProps {
  params: Promise<{ page: string }>;
}

export function generateStaticParams() {
  const totalPages = Math.max(1, Math.ceil(BLOG_POSTS.length / POSTS_PER_PAGE));
  return Array.from({ length: totalPages }, (_, i) => ({
    page: String(i + 1),
  }));
}

export async function generateMetadata({
  params,
}: BlogPaginatedPageProps): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page);
  return {
    title: `Blog Page ${page} | Drushika Real Estate`,
    description:
      "Guides for buying plots in Indore’s Super Corridor: RERA checks, registration, stamp duty, metro, plot rates and Drushika project details.",
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: pageNum === 1 ? "/blog" : `/blog/page/${page}`,
    },
  };
}

export default async function BlogPaginatedPage({
  params,
}: BlogPaginatedPageProps) {
  const { page } = await params;
  const pageNum = Number(page);
  const maxPages = Math.max(1, Math.ceil(BLOG_POSTS.length / POSTS_PER_PAGE));

  if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > maxPages) {
    notFound();
  }

  const { posts, currentPage, totalPages, totalPosts } =
    getPaginatedPosts(pageNum);
  const categories = getAllCategories();

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6EDE2] pt-20">
        <BlogListingView
          posts={posts}
          categories={categories}
          currentPage={currentPage}
          totalPages={totalPages}
          totalPosts={totalPosts}
          headingTitle={`Latest Blogs — Page ${currentPage}`}
          headingSubtitle="Guides for buying plots in Indore’s Super Corridor: RERA checks, registration, stamp duty, metro, plot rates and Drushika project details."
        />
      </main>
      <Footer />
    </>
  );
}
