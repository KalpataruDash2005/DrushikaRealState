import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, User } from "lucide-react";
import { BlogCategory, BlogPost } from "@/types";
import { formatBlogDate } from "@/lib/blog";

interface BlogListingViewProps {
  posts: BlogPost[];
  categories: (BlogCategory & { count: number })[];
  activeCategorySlug?: string;
  currentPage?: number;
  totalPages?: number;
  totalPosts: number;
  headingTitle: string;
  headingSubtitle: string;
}

export function BlogListingView({
  posts,
  categories,
  activeCategorySlug,
  currentPage = 1,
  totalPages = 1,
  totalPosts,
  headingTitle,
  headingSubtitle,
}: BlogListingViewProps) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-6 border-b border-[#D1B89F] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#6B7058]">
              {`Journal & Buyer Guides · ${totalPosts} Articles`}
            </span>
            <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.015em] text-[#2F2F2F] sm:text-5xl">
              {headingTitle}
            </h1>
            <p className="mt-4 font-sans text-sm leading-[1.65] text-[#2F2F2F]/80 sm:text-base">
              {headingSubtitle}
            </p>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <Link
            href="/blog"
            className={`rounded-full border px-4 py-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
              !activeCategorySlug
                ? "border-[#6B4F3E] bg-[#6B4F3E] text-[#F6EDE2]"
                : "border-[#D1B89F] bg-[#FFFFFF]/70 text-[#2F2F2F] hover:border-[#6B4F3E]"
            }`}
          >
            All Posts
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/blog/category/${cat.slug}`}
              className={`rounded-full border px-4 py-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeCategorySlug === cat.slug
                  ? "border-[#6B4F3E] bg-[#6B4F3E] text-[#F6EDE2]"
                  : "border-[#D1B89F] bg-[#FFFFFF]/70 text-[#2F2F2F] hover:border-[#6B4F3E]"
              }`}
            >
              {cat.name} ({cat.count})
            </Link>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col justify-between overflow-hidden rounded-tr-[32px] border border-[#D1B89F] bg-[#FFFFFF]/75 transition-all hover:-translate-y-1 hover:border-[#6B4F3E]"
            >
              <div>
                {post.featuredImage ? (
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative block aspect-[16/9] w-full overflow-hidden bg-[#D1B89F]/30"
                  >
                    <Image
                      src={post.featuredImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                ) : (
                  <div className="flex aspect-[16/9] w-full items-center justify-center bg-[#6B7058]/15 px-6 text-center">
                    <span className="font-serif text-lg text-[#6B4F3E]">
                      Drushika Real Estate Guide
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7058]">
                    {post.categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/blog/category/${cat.slug}`}
                        className="hover:underline"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-medium leading-[1.25] text-[#2F2F2F] group-hover:text-[#6B4F3E]">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="mt-3 line-clamp-3 font-sans text-sm leading-[1.65] text-[#2F2F2F]/80">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#D1B89F]/70 px-6 py-4 font-sans text-xs text-[#2F2F2F]/70">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#6B4F3E]" />
                    {formatBlogDate(post.date)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-[#6B4F3E]" />
                    {post.author}
                  </span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  aria-label={`Read ${post.title}`}
                  className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.14em] text-[#6B4F3E]"
                >
                  Read
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Blog pagination"
            className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#D1B89F] pt-8"
          >
            <div>
              {currentPage > 1 ? (
                <Link
                  href={currentPage === 2 ? "/blog" : `/blog/page/${currentPage - 1}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#6B4F3E] px-5 py-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4F3E] transition-colors hover:bg-[#6B4F3E] hover:text-[#F6EDE2]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </Link>
              ) : (
                <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D1B89F] px-5 py-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#2F2F2F]/40">
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <Link
                  key={pageNum}
                  href={pageNum === 1 ? "/blog" : `/blog/page/${pageNum}`}
                  aria-current={pageNum === currentPage ? "page" : undefined}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border font-sans text-xs font-semibold transition-colors ${
                    pageNum === currentPage
                      ? "border-[#6B4F3E] bg-[#6B4F3E] text-[#F6EDE2]"
                      : "border-[#D1B89F] bg-[#FFFFFF]/70 text-[#2F2F2F] hover:border-[#6B4F3E]"
                  }`}
                >
                  {pageNum}
                </Link>
              ))}
            </div>

            <div>
              {currentPage < totalPages ? (
                <Link
                  href={`/blog/page/${currentPage + 1}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#6B4F3E] px-5 py-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4F3E] transition-colors hover:bg-[#6B4F3E] hover:text-[#F6EDE2]"
                >
                  Next
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D1B89F] px-5 py-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#2F2F2F]/40">
                  Next
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </div>
          </nav>
        )}
      </div>
    </section>
  );
}
