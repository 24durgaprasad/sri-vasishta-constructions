import type { Metadata } from "next";
import { Playfair_Display, Manrope, Montserrat } from "next/font/google";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display-google",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans-google",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-head-google",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sri Vasishta Constructions",
  description: "RERA-approved homes and commercial spaces.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${manrope.variable} ${montserrat.variable}`}
    >
      <body className="font-sans">
        <OrganizationJsonLd />
        <SmoothScroll>{children}</SmoothScroll>
        <FloatingActions />
      </body>
    </html>
  );
}
