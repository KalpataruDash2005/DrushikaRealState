"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Info, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { ALL_PROJECTS } from "@/data/projects";
import { COMPANY_INFO } from "@/lib/project-config";
import { EnquiryFormData } from "@/types";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  defaultProject?: string;
  isStacked?: boolean;
}

export function ContactSection({
  defaultProject = "",
  isStacked = false,
}: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [form, setForm] = useState<EnquiryFormData>({
    name: "",
    phone: "",
    project: defaultProject,
    message: "",
  });
  const [errors, setErrors] = useState<Partial<EnquiryFormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<EnquiryFormData> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      nextErrors.message = "Please include a brief enquiry message.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  useEffect(() => {
    if (!isStacked) return;
    const section = sectionRef.current;
    const inner = innerRef.current;
    if (!section || !inner) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const footerEl = document.querySelector("footer");
    if (!footerEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { scale: 1, opacity: 1 },
        {
          scale: 0.965,
          opacity: 0.65,
          ease: "none",
          scrollTrigger: {
            trigger: footerEl,
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isStacked]);

  const content = (
    <section
      id="contact"
      ref={sectionRef}
      className={cn(
        "border-t border-[#D1B89F] bg-[#F6EDE2]",
        isStacked
          ? "py-14 sm:py-16 lg:sticky lg:top-0 lg:z-20 lg:flex lg:min-h-[100svh] lg:items-center lg:py-14 lg:shadow-[0_-18px_45px_rgba(47,47,47,0.12)]"
          : "py-20 sm:py-24 lg:py-28"
      )}
    >
      <div
        ref={innerRef}
        className="mx-auto grid w-full max-w-[1600px] origin-top gap-10 px-5 will-change-transform sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-12"
      >
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Enquire"
            title="Connect with Drushika Real Estate"
            subtitle="Interested in residential plots across our Super Corridor and Sanwer Road townships? Reach out to our Indore office."
          />

          <div className="mt-8 space-y-4 rounded-tr-[32px] border border-[#D1B89F] bg-[#D1B89F]/22 p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#6B4F3E]" />
              <p className="font-sans text-sm leading-[1.6] text-[#2F2F2F]/85">
                {COMPANY_INFO.address}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-[#6B4F3E]" />
              <p className="font-sans text-sm text-[#2F2F2F]/85">
                {COMPANY_INFO.phones.join(" · ")}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-[#6B4F3E]" />
              <p className="font-sans text-sm text-[#2F2F2F]/85">
                {COMPANY_INFO.email}
              </p>
            </div>
          </div>

          <div className="mt-4 border border-[#D1B89F]/80 bg-[#FFFFFF]/55 p-4">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7058]" />
              <p className="font-sans text-xs leading-relaxed text-[#2F2F2F]/75">
                <strong className="font-semibold text-[#2F2F2F]">
                  Frontend Demo Notice:
                </strong>{" "}
                Submitting this form validates your enquiry locally without
                transmitting data to a backend server.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-tl-[40px] border border-[#D1B89F] bg-[#FFFFFF]/75 p-6 sm:p-8">
            {submitted ? (
              <div className="py-6 text-center sm:py-10">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#6B7058]" />
                <h3 className="mt-4 font-serif text-3xl font-medium text-[#2F2F2F]">
                  Enquiry Validated (Demo Preview)
                </h3>
                <p className="mx-auto mt-3 max-w-md font-sans text-sm leading-relaxed text-[#2F2F2F]/80">
                  Thank you, <span className="font-medium">{form.name}</span>.
                  Your enquiry{form.project ? ` for ${form.project}` : ""} was
                  validated locally in this demo interface.
                </p>
                <div className="mt-6">
                  <AnimatedButton
                    variant="secondary"
                    onClick={() => {
                      setForm({
                        name: "",
                        phone: "",
                        project: defaultProject,
                        message: "",
                      });
                      setErrors({});
                      setSubmitted(false);
                    }}
                  >
                    Reset Demo Form
                  </AnimatedButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#2F2F2F]/80"
                    >
                      Full Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Enter your name"
                      className="mt-2 min-h-[44px] w-full border border-[#D1B89F] bg-[#F6EDE2]/65 px-4 py-3 font-sans text-base text-[#2F2F2F] placeholder:text-[#2F2F2F]/45 focus:border-[#6B4F3E] focus:bg-[#FFFFFF] focus:outline-none sm:text-sm"
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-sans text-xs text-[#6B4F3E]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#2F2F2F]/80"
                    >
                      Phone Number
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+91 91119 28668"
                      className="mt-2 min-h-[44px] w-full border border-[#D1B89F] bg-[#F6EDE2]/65 px-4 py-3 font-sans text-base text-[#2F2F2F] placeholder:text-[#2F2F2F]/45 focus:border-[#6B4F3E] focus:bg-[#FFFFFF] focus:outline-none sm:text-sm"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 font-sans text-xs text-[#6B4F3E]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-project"
                    className="block font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#2F2F2F]/80"
                  >
                    Project Interest
                  </label>
                  <select
                    id="enquiry-project"
                    value={form.project}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, project: e.target.value }))
                    }
                    className="mt-2 min-h-[44px] w-full border border-[#D1B89F] bg-[#F6EDE2]/65 px-4 py-3 font-sans text-base text-[#2F2F2F] focus:border-[#6B4F3E] focus:bg-[#FFFFFF] focus:outline-none sm:text-sm"
                  >
                    <option value="">General Plotted Enquiry</option>
                    {ALL_PROJECTS.map((p) => (
                      <option key={p.slug} value={p.name}>
                        {p.officialTitle} — {p.location}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#2F2F2F]/80"
                  >
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share your plot size preference (800–2000 sq ft) or site visit request..."
                    className="mt-2 w-full border border-[#D1B89F] bg-[#F6EDE2]/65 px-4 py-3 font-sans text-sm text-[#2F2F2F] placeholder:text-[#2F2F2F]/45 focus:border-[#6B4F3E] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 font-sans text-xs text-[#6B4F3E]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <AnimatedButton
                  type="submit"
                  variant="primary"
                  className="w-full sm:w-auto"
                >
                  Submit Enquiry (Demo)
                </AnimatedButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );

  if (isStacked) {
    return (
      <>
        {content}
        {/* Dwell spacer keeps ContactSection pinned at top:0 before Footer overlaps it */}
        <div aria-hidden="true" className="pointer-events-none hidden lg:block lg:h-[45svh]" />
      </>
    );
  }

  return content;
}
