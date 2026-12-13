"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { ProjectConfig } from "@/types";
import { ALL_PROJECTS } from "@/data/projects";
import { ProjectFrameLoader } from "@/lib/frame-loader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactSection } from "@/components/sections/ContactSection";
import { ProjectLoaderStage } from "./ProjectLoaderStage";
import { ProjectIntroStage } from "./ProjectIntroStage";
import { ProjectScrollCanvas } from "./ProjectScrollCanvas";

interface ProjectExperiencePageProps {
  project: ProjectConfig;
}

type StagePhase = "loading" | "intro" | "ready";

export function ProjectExperiencePage({ project }: ProjectExperiencePageProps) {
  const [phase, setPhase] = useState<StagePhase>("loading");
  const [loadProgress, setLoadProgress] = useState(0);
  const [loader, setLoader] = useState<ProjectFrameLoader | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const instance = new ProjectFrameLoader(project.slug, project.totalFrames, 64);
    let cancelled = false;

    const rafSet = window.requestAnimationFrame(() => {
      setLoader(instance);
      setPhase("loading");
      setLoadProgress(0);
    });

    instance
      .preloadInitial((loaded, total) => {
        if (cancelled) return;
        const pct = Math.round((loaded / Math.max(total, 1)) * 100);
        setLoadProgress(pct);
      })
      .then(() => {
        if (cancelled) return;
        setLoadProgress(100);
        setPhase("intro");
      });

    // Safety fallback if network stalls
    const safety = window.setTimeout(() => {
      if (!cancelled) {
        setPhase((prev) => (prev === "loading" ? "intro" : prev));
      }
    }, 5500);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafSet);
      window.clearTimeout(safety);
      instance.dispose();
    };
  }, [project.slug, project.totalFrames]);

  const handleIntroComplete = useCallback(() => {
    setPhase("ready");
  }, []);

  const otherProjects = ALL_PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <>
      <ProjectLoaderStage
        visible={phase === "loading"}
        projectName={project.officialTitle}
        location={project.location}
        progress={loadProgress}
      />
      <ProjectIntroStage
        visible={phase === "intro"}
        projectName={project.officialTitle}
        location={project.location}
        introVideo={project.introVideo}
        onComplete={handleIntroComplete}
      />

      <Navbar />

      <main className="flex-1 bg-[#F8F5EC]">
        {/* Immediate Full-Viewport Scroll-Controlled CAD Walkthrough */}
        <ProjectScrollCanvas project={project} loader={loader} />

        {/* Project Overview & Staggered Bento Highlights */}
        <section className="border-t border-[#D8C4A5]/60 bg-[#F3EBDD] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D8C4A5] bg-[#F8F5EC] px-3.5 py-1">
                  <MapPin className="h-3.5 w-3.5 text-[#657451]" />
                  <span className="font-sans text-xs font-medium text-[#34352F]">
                    {project.location}
                  </span>
                </div>

                <SectionHeading
                  eyebrow="Project Features"
                  title={project.officialTitle}
                  subtitle={project.overview}
                  className="mt-4"
                />

                <ul className="mt-8 space-y-3.5">
                  {project.amenities.map((amenity) => (
                    <li key={amenity} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#657451]" />
                      <span className="font-sans text-sm leading-relaxed text-[#34352F]/85 sm:text-base">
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
                    className={`overflow-hidden rounded-2xl border border-[#D8C4A5]/80 bg-[#FFFFFF] p-2.5 shadow-sm ${
                      idx === 0 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-xl bg-[#F8F5EC] ${
                        idx === 0 ? "aspect-[16/9]" : "aspect-[16/10]"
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

        {/* Explore Other Projects */}
        <section className="border-t border-[#D8C4A5]/60 bg-[#F8F5EC] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <SectionHeading
              eyebrow="Continue Exploring"
              title="Other Drushika Townships"
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {otherProjects.map((other) => (
                <Link
                  key={other.slug}
                  href={`/projects/${other.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#D8C4A5]/80 bg-[#FFFFFF] p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#657451]/60"
                >
                  <div>
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#657451]">
                      {other.location}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#34352F]">
                      {other.name}
                    </h3>
                  </div>
                  <div className="mt-5 flex items-center justify-between font-sans text-xs font-medium text-[#394C37]">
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
