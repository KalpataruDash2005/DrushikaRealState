"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, FileDown, MapPin, ShieldCheck } from "lucide-react";
import { ProjectConfig } from "@/types";
import { ALL_PROJECTS } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactSection } from "@/components/sections/ContactSection";
import { ProjectScrollCanvas } from "./ProjectScrollCanvas";

interface ProjectExperiencePageProps {
  project: ProjectConfig;
}

export function ProjectExperiencePage({ project }: ProjectExperiencePageProps) {

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const useLenis = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine)"
    ).matches;

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (useLenis) {
      lenis = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    let resizeTimer = 0;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 180);
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project.slug]);

  const otherProjects = ALL_PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#F6EDE2]">
        {/* Immediate Full-Viewport Scroll-Controlled Video Walkthrough */}
        <ProjectScrollCanvas project={project} />

        {/* Project Overview & Staggered Bento Highlights */}
        <section className="border-t border-[#D1B89F] bg-[#D1B89F]/25 py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D1B89F] bg-[#F6EDE2] px-3.5 py-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#6B4F3E]" />
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F2F2F]">
                      {project.location}
                    </span>
                  </div>

                  {project.reraNumber ? (
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#6B7058]/40 bg-[#6B7058]/10 px-3.5 py-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#6B7058]" />
                      <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F2F2F]">
                        RERA: {project.reraNumber}
                      </span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D1B89F] bg-[#F6EDE2]/80 px-3.5 py-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#6B4F3E]" />
                      <span className="font-sans text-[11px] font-medium tracking-[0.06em] text-[#2F2F2F]/75">
                        RERA: Registration Details Unavailable
                      </span>
                    </div>
                  )}
                </div>

                <SectionHeading
                  eyebrow="Project Features"
                  title={project.officialTitle}
                  subtitle={project.officialOverview ?? project.overview}
                  className="mt-5"
                />

                {project.brochureUrl && (
                  <div className="mt-6">
                    <a
                      href={project.brochureUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#6B4F3E] bg-[#F6EDE2] px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4F3E] transition-colors hover:bg-[#6B4F3E] hover:text-[#F6EDE2]"
                    >
                      <FileDown className="h-4 w-4" />
                      Download Official Brochure (PDF)
                    </a>
                  </div>
                )}

                <ul className="mt-8 space-y-3.5">
                  {(project.officialAmenities ?? project.amenities).map((amenity) => (
                    <li key={amenity} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6B7058]" />
                      <span className="font-sans text-sm leading-[1.6] text-[#2F2F2F]/85 sm:text-base">
                        {amenity}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {project.galleryImages.map((src, idx) => (
                  <motion.div
                    key={src}
                    initial={{ opacity: 0.99, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className={`overflow-hidden border border-[#D1B89F] bg-[#F6EDE2] p-2 ${
                      idx === 0
                        ? "rounded-t-[80px] sm:col-span-2"
                        : idx === 1
                          ? "rounded-tl-[48px]"
                          : "rounded-tr-[48px]"
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#D1B89F]/25 ${
                        idx === 0
                          ? "aspect-[16/9] rounded-t-[72px]"
                          : idx === 1
                            ? "aspect-[16/10] rounded-tl-[40px]"
                            : "aspect-[16/10] rounded-tr-[40px]"
                      }`}
                    >
                      <Image
                        src={src}
                        alt={`${project.name} highlight ${idx + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 45vw"
                        className="object-cover"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Verified Project Specifications, Connectivity & Registration */}
        {(project.exactAddress ||
          project.connectivity?.length ||
          project.infrastructureSpecs?.length) && (
          <section className="border-t border-[#D1B89F] bg-[#F6EDE2] py-16 sm:py-20">
            <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-12">
              <div className="grid gap-8 md:grid-cols-3">
                <div className="rounded-tr-[28px] border border-[#D1B89F] bg-[#FFFFFF]/70 p-7">
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B7058]">
                    Location &amp; Registration
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#2F2F2F]">
                    Site &amp; RERA Details
                  </h3>
                  {project.developmentType && (
                    <p className="mt-3 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#6B4F3E]">
                      {project.developmentType}
                    </p>
                  )}
                  <p className="mt-3 font-sans text-sm leading-[1.65] text-[#2F2F2F]/85">
                    {project.exactAddress ?? project.location}
                  </p>
                  <p className="mt-4 border-t border-[#D1B89F]/70 pt-3 font-sans text-xs font-semibold text-[#2F2F2F]">
                    {project.reraNumber
                      ? `MP RERA: ${project.reraNumber}`
                      : "MP RERA: Registration Details Unavailable"}
                  </p>
                </div>

                {project.connectivity && project.connectivity.length > 0 && (
                  <div className="rounded-tr-[28px] border border-[#D1B89F] bg-[#FFFFFF]/70 p-7">
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B7058]">
                      Connectivity
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#2F2F2F]">
                      Location Advantages
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {project.connectivity.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7058]" />
                          <span className="font-sans text-sm leading-[1.6] text-[#2F2F2F]/85">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.infrastructureSpecs &&
                  project.infrastructureSpecs.length > 0 && (
                    <div className="rounded-tr-[28px] border border-[#D1B89F] bg-[#FFFFFF]/70 p-7">
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B7058]">
                        Development Specs
                      </p>
                      <h3 className="mt-2 font-serif text-2xl font-medium text-[#2F2F2F]">
                        Layout &amp; Infrastructure
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {project.infrastructureSpecs.map((spec) => (
                          <li key={spec} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7058]" />
                            <span className="font-sans text-sm leading-[1.6] text-[#2F2F2F]/85">
                              {spec}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            </div>
          </section>
        )}

        {/* Explore Other Projects */}
        <section className="border-t border-[#D1B89F] bg-[#F6EDE2] py-16 sm:py-24">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-12">
            <SectionHeading
              eyebrow="Continue Exploring"
              title="Other Drushika Townships"
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {otherProjects.map((other) => (
                <Link
                  key={other.slug}
                  href={`/projects/${other.slug}`}
                  className="group flex flex-col justify-between rounded-tr-[28px] border border-[#D1B89F] bg-[#FFFFFF]/70 p-6 transition-all hover:-translate-y-1 hover:border-[#6B4F3E]"
                >
                  <div>
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B7058]">
                      {other.location}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#2F2F2F]">
                      {other.name}
                    </h3>
                  </div>
                  <div className="mt-6 flex items-center justify-between font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4F3E]">
                    <span>View Walkthrough</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContactSection defaultProject={project.name} />
      </main>

      <Footer />
    </>
  );
}
