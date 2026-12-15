import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BlogListingView } from "@/components/blog/BlogListingView";
import { getAllCategories, getPostsByCategory } from "@/lib/blog";

interface BlogCategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return getAllCategories().map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: BlogCategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const catObj = getAllCategories().find((c) => c.slug === category);
  if (!catObj) {
    notFound();
  }
  const name = catObj.name;
  return {
    title: `${name} | Drushika Real Estate Blog`,
    description: `Browse verified ${name} articles from Drushika Real Estate Indore.`,
    alternates: {
      canonical: `/blog/category/${category}`,
    },
  };
}

export default async function BlogCategoryPage({
  params,
}: BlogCategoryPageProps) {
  const { category } = await params;
  const categories = getAllCategories();
  const catObj = categories.find((c) => c.slug === category);

  if (!catObj) {
    notFound();
  }

  const posts = getPostsByCategory(category);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6EDE2] pt-20">
        <BlogListingView
          posts={posts}
          categories={categories}
          activeCategorySlug={category}
          totalPosts={posts.length}
          headingTitle={catObj.name}
          headingSubtitle={`All ${posts.length} verified articles in ${catObj.name}.`}
        />
      </main>
      <Footer />
    </>
  );
}
