import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BlogListingView } from "@/components/blog/BlogListingView";
import { getAllCategories, getPaginatedPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Super Corridor Indore Plot Guides | Drushika Real Estate Blog",
  description:
    "Guides for buying plots in Indore’s Super Corridor: RERA checks, registration, stamp duty, metro, plot rates and Drushika project details.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  const { posts, currentPage, totalPages, totalPosts } = getPaginatedPosts(1);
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
          headingTitle="Latest Blogs"
          headingSubtitle="Guides for buying plots in Indore’s Super Corridor: RERA checks, registration, stamp duty, metro, plot rates and Drushika project details."
        />
      </main>
      <Footer />
    </>
  );
}
