import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FileDown, MapPin, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FiveLandmarksSection } from "@/components/homepage/FiveLandmarksSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY_INFO } from "@/lib/project-config";

export const metadata: Metadata = {
  title: "Projects | Drushika Real Estate",
  description:
    "Explore Drushika Real Estate plotted township developments in Indore: Ayodhyapuram, Vrindavan, Dahira Residency (The Heera Residency), Drushika Premium, Drushika Imperial, and Drushika Paradise Grande.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  const { additionalActiveProject } = COMPANY_INFO;

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6EDE2] pt-20">
        <FiveLandmarksSection />

        {/* Additional Verified Active Development from Official Website */}
        <section className="border-t border-[#D1B89F] bg-[#D1B89F]/20 py-16 sm:py-24">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-12">
            <div className="rounded-tr-[40px] border border-[#D1B89F] bg-[#F6EDE2] p-8 sm:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D1B89F] bg-[#FFFFFF] px-3.5 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F2F2F]">
                  <MapPin className="h-3.5 w-3.5 text-[#6B4F3E]" />
                  {additionalActiveProject.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6B7058]/40 bg-[#6B7058]/10 px-3.5 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F2F2F]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#6B7058]" />
                  RERA: {additionalActiveProject.reraNumber}
                </span>
              </div>

              <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <SectionHeading
                    eyebrow="Additional Active Development"
                    title={additionalActiveProject.name}
                    subtitle={additionalActiveProject.overview}
                  />
                  <div className="mt-6 flex flex-wrap gap-4">
                    <a
                      href={additionalActiveProject.brochureUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6B4F3E] px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#F6EDE2] transition-colors hover:bg-[#2F2F2F]"
                    >
                      <FileDown className="h-4 w-4" />
                      Download Brochure (PDF)
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#D1B89F] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6B7058]">
                    Listed Amenities
                  </p>
                  <ul className="mt-4 space-y-3">
                    {additionalActiveProject.amenities.map((amenity) => (
                      <li key={amenity} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7058]" />
                        <span className="font-sans text-sm text-[#2F2F2F]/85">
                          {amenity}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming & Coming Soon Experience (Visually Distinct from Active Projects) */}
        <section className="border-t border-[#D1B89F] bg-[#F6EDE2] py-16 sm:py-20">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-12">
            <div className="flex flex-col justify-between gap-8 rounded-tl-[40px] border border-[#D1B89F] bg-[#6B7058] p-8 text-[#F6EDE2] sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D1B89F]/50 px-3.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D1B89F]">
                  <Clock className="h-3.5 w-3.5" />
                  Coming Soon
                </span>
                <h2 className="mt-4 font-serif text-3xl font-medium text-[#FFFFFF] sm:text-4xl">
                  Upcoming Developments
                </h2>
                <p className="mt-3 font-sans text-sm leading-[1.7] text-[#F6EDE2]/85 sm:text-base">
                  New Drushika townships are announced only after regulatory and
                  project details are formally verified. View our Coming Soon
                  notice or register your interest for upcoming launches.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/coming-soon"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F6EDE2] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#2F2F2F] transition-colors hover:bg-[#D1B89F]"
                >
                  View Coming Soon
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F6EDE2]/60 px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#F6EDE2] transition-colors hover:bg-[#F6EDE2]/10"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
