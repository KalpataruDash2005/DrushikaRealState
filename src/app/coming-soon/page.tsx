import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, ShieldAlert } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY_INFO } from "@/lib/project-config";

export const metadata: Metadata = {
  title: "Upcoming & Coming Soon Projects | Drushika Real Estate",
  description:
    "Stay informed about upcoming plotted residential developments by Drushika Real Estate in Indore. Enquire for verified future announcements.",
  alternates: {
    canonical: "/coming-soon",
  },
};

export default function ComingSoonPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6EDE2] pt-28 pb-20 sm:pt-32 sm:pb-24">
        <section className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D1B89F] bg-[#FFFFFF]/70 px-4 py-1.5">
              <Clock className="h-3.5 w-3.5 text-[#6B4F3E]" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B4F3E]">
                Upcoming Developments
              </span>
            </div>

            <h1 className="mt-5 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#2F2F2F]">
              Coming Soon
            </h1>

            <p className="mt-5 font-sans text-base leading-[1.75] text-[#2F2F2F]/85 sm:text-lg">
              Drushika Real Estate is continuously planning thoughtfully designed
              plotted residential communities across Indore&apos;s growth corridors.
              New developments are published here only after official project
              specifications, locations, and regulatory details are confirmed.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="rounded-tr-[36px] border border-[#D1B89F] bg-[#FFFFFF]/75 p-8 sm:p-10 lg:col-span-7">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-1 h-5 w-5 shrink-0 text-[#6B7058]" />
                <div>
                  <h2 className="font-serif text-2xl font-medium text-[#2F2F2F] sm:text-3xl">
                    Verified Launch Policy
                  </h2>
                  <p className="mt-3 font-sans text-sm leading-[1.75] text-[#2F2F2F]/80 sm:text-base">
                    No new upcoming projects currently have verified launch
                    announcements, RERA registration details, or finalized plot
                    specifications published on our official website. To protect
                    homebuyers and investors, unverified or preliminary project
                    names are withheld until official documentation is ready.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6B4F3E] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#F6EDE2] transition-colors hover:bg-[#2F2F2F]"
                >
                  Register Your Interest
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#6B4F3E] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4F3E] transition-colors hover:bg-[#6B4F3E] hover:text-[#F6EDE2]"
                >
                  Explore Active Projects
                </Link>
              </div>
            </div>

            <div className="rounded-tl-[36px] border border-[#D1B89F] bg-[#6B7058] p-8 text-[#F6EDE2] sm:p-10 lg:col-span-5">
              <SectionHeading
                eyebrow="Direct Office Enquiry"
                title="Speak With Our Team"
                className="[&_h2]:text-[#FFFFFF] [&_span]:text-[#D1B89F]"
              />
              <p className="mt-4 font-sans text-sm leading-[1.7] text-[#F6EDE2]/85">
                {COMPANY_INFO.address}
              </p>
              <p className="mt-4 font-sans text-sm font-semibold text-[#FFFFFF]">
                {COMPANY_INFO.phones.join(" · ")}
              </p>
              <p className="mt-2 font-sans text-sm text-[#F6EDE2]/90">
                {COMPANY_INFO.email}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
