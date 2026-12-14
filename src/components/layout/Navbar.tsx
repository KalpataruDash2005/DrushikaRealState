"use client";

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
      {/* Premium Slim Pill Auto-Hiding Header */}
      <header
        className={cn(
          "pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-4 transition-all duration-300 ease-out will-change-transform",
          hidden && !menuOpen
            ? "-translate-y-[145%] opacity-0"
            : "translate-y-0 opacity-100"
        )}
      >
        <nav
          aria-label="Global header"
          className="pointer-events-auto inline-flex items-center gap-4 rounded-full border border-[#B68B68]/35 bg-[#25251F]/88 px-5 py-1.5 text-[#F4F0E5] shadow-[0_8px_24px_rgba(20,20,16,0.22)] backdrop-blur-md sm:gap-6 sm:px-6 sm:py-2"
        >
          <Link
            href="/"
            aria-label="Drushika Real Estate Home"
            className="flex items-baseline gap-2 focus:outline-none"
          >
            <span className="font-serif text-[15px] font-medium uppercase leading-none tracking-[0.2em] text-[#F4F0E5] sm:text-base">
              Drushika
            </span>
            <span className="font-sans text-[8px] font-medium uppercase leading-none tracking-[0.24em] text-[#B68B68]">
              Real Estate
            </span>
          </Link>

          <span className="h-3.5 w-[1px] bg-[#B68B68]/30" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="group inline-flex items-center gap-2 py-0.5 font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#F4F0E5] transition-colors hover:text-[#B68B68] focus:outline-none"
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
            className="fixed inset-0 z-50 flex justify-end bg-[#25251F]/50 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              aria-label="Primary navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-[#B68B68]/45 bg-[#F4F0E5] px-7 py-8 text-[#25251F] shadow-2xl sm:px-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#B68B68]/40 pb-5">
                  <span className="font-serif text-xl font-medium uppercase tracking-[0.22em]">
                    Drushika
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B68B68]/60 text-[#25251F] transition-colors hover:bg-[#ECE6D8]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-7 space-y-6">
                  <div>
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#4D593D]">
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
                          className="block py-1 font-serif text-2xl transition-colors hover:text-[#626D4B]"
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
                          className="block py-1 font-serif text-2xl transition-colors hover:text-[#626D4B]"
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
                          className="block py-1 font-serif text-2xl transition-colors hover:text-[#626D4B]"
                        >
                          Enquire
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-[#B68B68]/40 pt-6">
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#4D593D]">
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
                              className="group flex items-center justify-between px-2.5 py-2 transition-colors hover:bg-[#ECE6D8]"
                            >
                              <div>
                                <span className="block font-serif text-xl text-[#25251F] group-hover:text-[#626D4B]">
                                  {String(idx + 1).padStart(2, "0")} · {proj.name}
                                </span>
                                <span className="block font-sans text-xs text-[#25251F]/65">
                                  {proj.location}
                                </span>
                              </div>
                              <ArrowUpRight className="h-4 w-4 text-[#626D4B] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>

              <p className="mt-8 border-t border-[#B68B68]/40 pt-4 font-sans text-xs tracking-wide text-[#25251F]/65">
                Super Corridor · Indore, Madhya Pradesh
              </p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
