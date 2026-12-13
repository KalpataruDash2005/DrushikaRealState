"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { ALL_PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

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
      {/* Minimal Persistent Chrome (mix-blend-difference adapts across dark & cream surfaces) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <nav
          aria-label="Global header"
          className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-4 sm:px-8 sm:py-5"
        >
          <Link
            href="/"
            aria-label="Drushika Real Estate Home"
            className="pointer-events-auto flex flex-col rounded-2xl border border-[#D8C4A5]/25 bg-[#25211B]/55 px-4 py-2 text-[#FFFBF4] backdrop-blur-md transition-colors hover:bg-[#25211B]/75 focus:outline-none"
          >
            <span className="font-serif text-lg font-medium uppercase tracking-[0.26em] text-[#F3D69F] sm:text-xl">
              Drushika
            </span>
            <span className="mt-0.5 font-sans text-[9px] font-medium uppercase tracking-[0.3em] text-[#F8F5EC]/85">
              Real Estate
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="pointer-events-auto group inline-flex min-h-[40px] items-center gap-3 rounded-full border border-[#D8C4A5]/25 bg-[#25211B]/55 px-5 py-2 font-sans text-xs font-medium uppercase tracking-[0.24em] text-[#FFFBF4] backdrop-blur-md transition-colors hover:bg-[#25211B]/75 focus:outline-none"
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <span className="flex flex-col gap-1.5">
              <span
                className={cn(
                  "block h-[1.5px] w-6 bg-current transition-transform duration-300",
                  menuOpen && "translate-y-[3.5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-[1.5px] w-4 self-end bg-current transition-all duration-300 group-hover:w-6",
                  menuOpen && "w-6 -translate-y-[4px] -rotate-45"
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
            className="fixed inset-0 z-50 flex justify-end bg-[#25211B]/45 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              aria-label="Primary navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-[#D8C4A5]/80 bg-[#F8F5EC] px-7 py-8 text-[#34352F] shadow-2xl sm:px-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#D8C4A5]/60 pb-5">
                  <span className="font-serif text-xl font-medium uppercase tracking-[0.22em]">
                    Drushika
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C4A5] text-[#34352F] transition-colors hover:bg-[#F3EBDD]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-7 space-y-6">
                  <div>
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#657451]">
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
                          className="block py-1 font-serif text-2xl transition-colors hover:text-[#657451]"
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
                          className="block py-1 font-serif text-2xl transition-colors hover:text-[#657451]"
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
                          className="block py-1 font-serif text-2xl transition-colors hover:text-[#657451]"
                        >
                          Enquire
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-[#D8C4A5]/60 pt-6">
                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#657451]">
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
                              className="group flex items-center justify-between rounded-xl px-2.5 py-2 transition-colors hover:bg-[#F3EBDD]"
                            >
                              <div>
                                <span className="block font-serif text-xl text-[#34352F] group-hover:text-[#657451]">
                                  {String(idx + 1).padStart(2, "0")} · {proj.name}
                                </span>
                                <span className="block font-sans text-xs text-[#34352F]/65">
                                  {proj.location}
                                </span>
                              </div>
                              <ArrowUpRight className="h-4 w-4 text-[#657451] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>

              <p className="mt-8 border-t border-[#D8C4A5]/60 pt-4 font-sans text-xs tracking-wide text-[#34352F]/65">
                Super Corridor · Indore, Madhya Pradesh
              </p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
