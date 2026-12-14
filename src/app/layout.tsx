import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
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
      className={`${ebGaramond.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen overflow-x-clip bg-[#F4F0E5] font-sans text-[#25251F] selection:bg-[#B68B68]/35 selection:text-[#25251F]">
        {children}
      </body>
    </html>
  );
}
