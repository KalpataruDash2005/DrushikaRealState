import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Drushika Real Estate",
  description:
    "The page you requested could not be found. Return to Drushika Real Estate or explore our plotted townships in Indore.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 items-center bg-[#F6EDE2] pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="mx-auto w-full max-w-3xl px-5 text-center sm:px-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D1B89F] bg-[#FFFFFF]/80 p-3">
            <Image
              src="/images/drushika-logo.webp"
              alt="Drushika Real Estate emblem"
              width={48}
              height={48}
              className="h-10 w-10 object-contain"
            />
          </div>

          <p className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#6B7058]">
            Error 404
          </p>

          <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#2F2F2F]">
            Looks like this path hasn&apos;t been developed yet.
          </h1>

          <p className="mx-auto mt-4 max-w-xl font-sans text-base leading-[1.7] text-[#2F2F2F]/80">
            Let&apos;s get you back to discovering Drushika.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6B4F3E] px-7 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#F6EDE2] transition-colors hover:bg-[#2F2F2F]"
            >
              <ArrowLeft className="h-4 w-4" />
              Return to Homepage
            </Link>
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#6B4F3E] px-7 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4F3E] transition-colors hover:bg-[#6B4F3E] hover:text-[#F6EDE2]"
            >
              <Compass className="h-4 w-4" />
              Explore Projects
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
