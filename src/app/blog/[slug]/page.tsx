import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, ExternalLink, User } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  BLOG_POSTS,
  formatBlogDate,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    notFound();
  }
  return {
    title: `${post.title} | Drushika Real Estate`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modified,
      images: post.featuredImage ? [{ url: post.featuredImage }] : undefined,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = getRelatedPosts(post, 3);
  const paragraphs = post.content
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6EDE2] pt-28 pb-20 sm:pt-32 sm:pb-24">
        <article className="mx-auto max-w-4xl px-5 sm:px-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4F3E] transition-colors hover:text-[#2F2F2F]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Articles
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {post.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog/category/${cat.slug}`}
                className="rounded-full border border-[#6B7058]/35 bg-[#6B7058]/10 px-3.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7058] hover:bg-[#6B7058] hover:text-[#F6EDE2]"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <h1 className="mt-5 font-serif text-[clamp(1.85rem,4vw,3.25rem)] font-medium leading-[1.15] text-[#2F2F2F]">
            {post.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-6 border-y border-[#D1B89F] py-4 font-sans text-xs text-[#2F2F2F]/75">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#6B4F3E]" />
              Published {formatBlogDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-2">
              <User className="h-4 w-4 text-[#6B4F3E]" />
              {post.author}
            </span>
            <a
              href={post.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#6B4F3E] underline underline-offset-4 hover:text-[#2F2F2F]"
            >
              Original Article Source
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {post.featuredImage && (
            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-tr-[40px] border border-[#D1B89F] bg-[#D1B89F]/25">
              <Image
                src={post.featuredImage}
                alt={post.title}
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          )}

          <div className="mt-10 space-y-5 font-sans text-base leading-[1.8] text-[#2F2F2F]/90 sm:text-[17px]">
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </article>

        {related.length > 0 && (
          <section className="mx-auto mt-20 max-w-[1600px] border-t border-[#D1B89F] px-5 pt-14 sm:px-10 lg:px-12">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6B7058]">
              Continue Reading
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#2F2F2F]">
              Related Articles
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blog/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-tr-[28px] border border-[#D1B89F] bg-[#FFFFFF]/70 p-6 transition-all hover:-translate-y-1 hover:border-[#6B4F3E]"
                >
                  <div>
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7058]">
                      {formatBlogDate(rel.date)}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-medium leading-[1.3] text-[#2F2F2F] group-hover:text-[#6B4F3E]">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#6B4F3E]">
                    Read Article
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
