import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutCurtain } from "@/components/homepage/AboutCurtain";

export const metadata: Metadata = {
  title: "About Drushika Real Estate | Indore Plotted Townships",
  description:
    "Learn about Drushika Real Estate — thoughtfully planned plotted residential communities across Super Corridor and Sanwer Road, Indore.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6EDE2] pt-20">
        <AboutCurtain />
      </main>
      <Footer />
    </>
  );
}
