import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutCurtain } from "@/components/homepage/AboutCurtain";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY_INFO } from "@/lib/project-config";

export const metadata: Metadata = {
  title: "About Drushika Real Estate | Indore Plotted Townships",
  description:
    "Learn about Drushika Real Estate — Vision, Mission, USP, Legacy of Excellence, and Engineering Quality Standards across Super Corridor and Sanwer Road, Indore.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const { aboutContent } = COMPANY_INFO;

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6EDE2] pt-20">
        <AboutCurtain />

        {/* About Drushika & Where Vision Meets Value */}
        <section className="border-t border-[#D1B89F] bg-[#F6EDE2] py-16 sm:py-24">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <SectionHeading
                  eyebrow="About Drushika"
                  title="Where Vision Meets Value"
                />
                <p className="mt-6 font-sans text-base leading-[1.75] text-[#2F2F2F]/85">
                  {aboutContent.intro}
                </p>
              </div>
              <div className="rounded-tr-[32px] border border-[#D1B89F] bg-[#D1B89F]/20 p-7 sm:p-10 lg:col-span-6">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6B7058]">
                  Our Philosophy
                </p>
                <p className="mt-4 font-sans text-base leading-[1.75] text-[#2F2F2F]/85">
                  {aboutContent.visionMeetsValue}
                </p>
              </div>
            </div>

            {/* Vision & Mission */}
            <div className="mt-16 grid gap-8 md:grid-cols-2">
              <div className="rounded-tl-[32px] border border-[#D1B89F] bg-[#FFFFFF]/65 p-8">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6B7058]">
                  01 · Direction
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#6B4F3E]">
                  Our Vision
                </h2>
                <p className="mt-4 font-sans text-sm leading-[1.75] text-[#2F2F2F]/85 sm:text-base">
                  {aboutContent.vision}
                </p>
              </div>
              <div className="rounded-tr-[32px] border border-[#D1B89F] bg-[#FFFFFF]/65 p-8">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6B7058]">
                  02 · Purpose
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#6B4F3E]">
                  Our Mission
                </h2>
                <p className="mt-4 font-sans text-sm leading-[1.75] text-[#2F2F2F]/85 sm:text-base">
                  {aboutContent.mission}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our USP */}
        <section className="border-t border-[#D1B89F] bg-[#D1B89F]/20 py-16 sm:py-24">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-12">
            <SectionHeading
              eyebrow="Our USP"
              title="What Defines Drushika Real Estate"
              subtitle="Quality, trust, and excellence across every plotted township."
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {aboutContent.usps.map((usp, idx) => (
                <div
                  key={usp.title}
                  className="border border-[#D1B89F] bg-[#F6EDE2] p-7"
                >
                  <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-[#6B7058]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#6B4F3E]">
                    {usp.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-[1.7] text-[#2F2F2F]/80">
                    {usp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Legacy of Excellence */}
        <section className="border-t border-[#D1B89F] bg-[#F6EDE2] py-16 sm:py-24">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Legacy of Excellence"
                  title={aboutContent.legacy.closingTitle}
                  subtitle={aboutContent.legacy.closingDescription}
                />
                <div className="mt-6 space-y-4 font-sans text-base leading-[1.75] text-[#2F2F2F]/85">
                  {aboutContent.legacy.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>
              <div className="rounded-tr-[32px] border border-[#D1B89F] bg-[#6B7058] p-8 text-[#F6EDE2] lg:col-span-5">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D1B89F]">
                  Core Commitments
                </p>
                <ul className="mt-6 space-y-4">
                  {aboutContent.legacy.commitments.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D1B89F]" />
                      <span className="font-serif text-xl text-[#FFFFFF]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Engineering Excellence & Quality Standards */}
        <section
          id="engineering-excellence"
          className="border-t border-[#D1B89F] bg-[#D1B89F]/20 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-12">
            <SectionHeading
              eyebrow="Engineering Excellence"
              title="Crafted with Care. Built for Lasting Comfort."
              subtitle={aboutContent.engineering.intro}
            />

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {aboutContent.engineering.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border border-[#D1B89F] bg-[#F6EDE2] p-7"
                >
                  <h3 className="font-serif text-2xl font-medium text-[#6B4F3E]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-[1.7] text-[#2F2F2F]/80">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-tr-[36px] border border-[#D1B89F] bg-[#F6EDE2] p-8 sm:p-10">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6B7058]">
                Quality Standards
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#2F2F2F] sm:text-3xl">
                Infrastructure &amp; Material Specifications
              </h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {aboutContent.engineering.qualityStandards.map((spec) => (
                  <li key={spec} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7058]" />
                    <span className="font-sans text-sm leading-[1.6] text-[#2F2F2F]/85">
                      {spec}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
