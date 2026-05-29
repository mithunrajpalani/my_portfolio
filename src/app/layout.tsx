import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { portfolioConfig } from "@/config/portfolio.config";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: portfolioConfig.name + " | Portfolio",
  description: portfolioConfig.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body
        className="bg-[#0a0a0f] text-white font-sans antialiased overflow-x-hidden"
        style={{ "--accent": portfolioConfig.accentColor } as React.CSSProperties}
      >
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
