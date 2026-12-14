"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { ALL_PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollYRef = useRef(0);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= 48) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAnchorClick = (hash: string) => {
    setMenuOpen(false);
    if (!isHome) return;
    const target = document.getElementById(hash.replace("#", ""));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Full-Width Editorial Header Bar (Crisp dark translucent olive) */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b border-[#E8D5B5]/25 bg-[#1F2214]/72 antialiased backdrop-blur-sm transition-all duration-300 ease-out",
          hidden && !menuOpen
            ? "-translate-y-full opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100"
        )}
      >
        <nav
          aria-label="Global header"
          className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 sm:px-10 lg:px-12"
        >
          {/* Left: Official Drushika Logo + Brand Wordmark */}
          <Link
            href="/"
            aria-label="Drushika Real Estate Home"
            className="flex shrink-0 items-center gap-3 focus:outline-none"
          >
            <Image
              src="/images/drushika-logo.webp"
              alt="Drushika Real Estate emblem"
              width={40}
              height={40}
              priority
              className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
            />
            <span className="flex flex-col">
              <span className="font-serif text-lg font-medium uppercase leading-none tracking-[0.22em] text-[#F6EDE2]">
                Drushika
              </span>
              <span className="mt-1 font-sans text-[8.5px] font-medium uppercase leading-none tracking-[0.28em] text-[#D1B89F]">
                Real Estate
              </span>
            </span>
          </Link>

          {/* Center / Right Navigation Links (Desktop) */}
          <ul className="hidden items-center gap-7 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#F6EDE2]/90 lg:flex">
            {[
              { label: "Home", href: "/", hash: "#hero" },
              { label: "Projects", href: "/#chapter-01", hash: "#chapter-01" },
              { label: "About", href: "/#about", hash: "#about" },
              { label: "Gallery", href: "/projects/dahira-residency", hash: "" },
              { label: "Contact", href: "/#contact", hash: "#contact" },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={(e) => {
                    if (isHome && item.hash) {
                      e.preventDefault();
                      handleAnchorClick(item.hash);
                    }
                  }}
                  className="transition-colors hover:text-[#D1B89F]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Far Right: Enquire Now CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-4">
            <Link
              href="/#contact"
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  handleAnchorClick("#contact");
                }
              }}
              className="hidden items-center gap-2 rounded-full border border-[#D1B89F]/60 px-5 py-2 font-sans text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#F6EDE2] transition-colors hover:bg-[#D1B89F] hover:text-[#2F2F2F] sm:inline-flex"
            >
              Enquire Now
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="group inline-flex items-center gap-2 py-1 font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#F6EDE2] transition-colors hover:text-[#D1B89F] focus:outline-none lg:hidden"
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              <span className="flex flex-col gap-[3.5px]">
                <span
                  className={cn(
                    "block h-[1.25px] w-4 bg-current transition-transform duration-300",
                    menuOpen && "translate-y-[2.3px] rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "block h-[1.25px] w-2.5 self-end bg-current transition-all duration-300 group-hover:w-4",
                    menuOpen && "w-4 -translate-y-[2.3px] -rotate-45"
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Architectural Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#2F2F2F]/40 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              aria-label="Primary navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-[#D1B89F] bg-[#F6EDE2] px-7 py-8 text-[#2F2F2F] shadow-2xl sm:px-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#D1B89F] pb-5">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/drushika-logo.webp"
                      alt="Drushika Real Estate emblem"
                      width={34}
                      height={34}
                      className="h-8 w-8 shrink-0 object-contain"
                    />
                    <span className="font-serif text-xl font-medium uppercase tracking-[0.22em]">
                      Drushika
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D1B89F] text-[#2F2F2F] transition-colors hover:bg-[#D1B89F]/30"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-7 space-y-6">
                  <div>
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6B7058]">
                      Experience
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      <li>
                        <Link
                          href="/#hero"
                          onClick={(e) => {
                            if (isHome) {
                              e.preventDefault();
                              handleAnchorClick("#hero");
                            } else {
                              setMenuOpen(false);
                            }
                          }}
                          className="block py-1 font-serif text-2xl transition-colors hover:text-[#6B4F3E]"
                        >
                          Entrance
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/#about"
                          onClick={(e) => {
                            if (isHome) {
                              e.preventDefault();
                              handleAnchorClick("#about");
                            } else {
                              setMenuOpen(false);
                            }
                          }}
                          className="block py-1 font-serif text-2xl transition-colors hover:text-[#6B4F3E]"
                        >
                          About Drushika
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/#contact"
                          onClick={(e) => {
                            if (isHome) {
                              e.preventDefault();
                              handleAnchorClick("#contact");
                            } else {
                              setMenuOpen(false);
                            }
                          }}
                          className="block py-1 font-serif text-2xl transition-colors hover:text-[#6B4F3E]"
                        >
                          Enquire
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-[#D1B89F] pt-6">
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6B7058]">
                      Five Project Chapters
                    </p>
                    <ul className="mt-3 space-y-2">
                      {ALL_PROJECTS.map((proj, idx) => {
                        const chapterHash = `#chapter-${String(idx + 1).padStart(2, "0")}`;
                        return (
                          <li key={proj.slug}>
                            <Link
                              href={`/${chapterHash}`}
                              onClick={(e) => {
                                if (isHome) {
                                  e.preventDefault();
                                  handleAnchorClick(chapterHash);
                                } else {
                                  setMenuOpen(false);
                                }
                              }}
                              className="group flex items-center justify-between px-2.5 py-2 transition-colors hover:bg-[#D1B89F]/25"
                            >
                              <div>
                                <span className="block font-serif text-xl text-[#2F2F2F] group-hover:text-[#6B4F3E]">
                                  {String(idx + 1).padStart(2, "0")} · {proj.name}
                                </span>
                                <span className="block font-sans text-xs text-[#2F2F2F]/65">
                                  {proj.location}
                                </span>
                              </div>
                              <ArrowUpRight className="h-4 w-4 text-[#6B4F3E] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>

              <p className="mt-8 border-t border-[#D1B89F] pt-4 font-sans text-xs tracking-wide text-[#2F2F2F]/65">
                Super Corridor · Indore, Madhya Pradesh
              </p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
