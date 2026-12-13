import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Drushika Real Estate | Thoughtfully Planned Plotted Living",
  description:
    "Discover thoughtfully planned plots and a lifestyle inspired by nature, heritage, and open spaces at Drushika Real Estate.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-screen overflow-x-clip bg-[#F8F5EC] font-sans text-[#34352F] selection:bg-[#D8C4A5]/60 selection:text-[#34352F]">
        {children}
      </body>
    </html>
  );
}
