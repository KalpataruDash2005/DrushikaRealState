import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.drushikarealestate.com"),
  title: "Drushika Real Estate | Thoughtfully Planned Plotted Living",
  description:
    "Discover thoughtfully planned plots and a lifestyle inspired by nature, heritage, and open spaces at Drushika Real Estate.",
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1F2214",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-screen overflow-x-clip bg-[#F6EDE2] font-sans text-[#2F2F2F] selection:bg-[#D1B89F]/55 selection:text-[#2F2F2F]">
        {children}
      </body>
    </html>
  );
}
