import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY_INFO } from "@/lib/project-config";

export const metadata: Metadata = {
  title: "Contact & Enquiry | Drushika Real Estate, Super Corridor Indore",
  description:
    "Contact Drushika Real Estate: 17, Tigaria Badshah, Super Corridor, Indore 453112. Call +91-9111928668 or +91-9111928669, or email info@drushikarealestate.com.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6EDE2] pt-20">
        <ContactSection />

        {/* Verified Project Site Locations */}
        <section className="border-t border-[#D1B89F] bg-[#D1B89F]/20 py-16 sm:py-24">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-12">
            <SectionHeading
              eyebrow="Site Locations"
              title="Drushika Real Estate Project Locations"
              subtitle="Visit our plotted residential communities across Super Corridor and Sanwer Road, Indore."
            />

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {COMPANY_INFO.projectLocations.map((loc) => (
                <div
                  key={loc.name}
                  className="flex flex-col justify-between rounded-tr-[28px] border border-[#D1B89F] bg-[#F6EDE2] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-2xl font-medium text-[#2F2F2F]">
                        {loc.name}
                      </h3>
                      {loc.rera && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#6B7058]/35 bg-[#6B7058]/10 px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B7058]">
                          <ShieldCheck className="h-3 w-3" />
                          {loc.rera}
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6B4F3E]" />
                      <p className="font-sans text-sm leading-[1.6] text-[#2F2F2F]/80">
                        {loc.address}
                      </p>
                    </div>
                  </div>

                  {loc.slug ? (
                    <Link
                      href={`/projects/${loc.slug}`}
                      className="mt-6 inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4F3E] transition-colors hover:text-[#2F2F2F]"
                    >
                      View Project
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <Link
                      href="/projects"
                      className="mt-6 inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4F3E] transition-colors hover:text-[#2F2F2F]"
                    >
                      View on Projects
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
