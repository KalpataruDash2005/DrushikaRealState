import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact & Enquiry | Drushika Real Estate",
  description:
    "Connect with Drushika Real Estate in Indore for residential plot enquiries across Super Corridor and Sanwer Road.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6EDE2] pt-20">
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
