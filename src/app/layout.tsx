import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.drushikarealestate.com'),
  title: 'Drushika Real Estate | Residential Plotted Developments in Indore',
  description:
    'Official website of Drushika Real Estate. Gated residential plotted townships and planned communities in and around Indore’s Super Corridor.',
  alternates: {
    canonical: 'https://www.drushikarealestate.com/',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.drushikarealestate.com/',
    title: 'Drushika Real Estate | Residential Plotted Developments in Indore',
    description:
      'Official website of Drushika Real Estate. Gated residential plotted townships and planned communities in and around Indore’s Super Corridor.',
  },
  icons: {
    icon: '/assets/images/drushika-logo.webp',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
