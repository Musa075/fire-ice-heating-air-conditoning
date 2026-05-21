import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyMobileCTA from "@/components/layout/StickyMobileCTA";
import FloatingCallButton from "@/components/layout/FloatingCallButton";
import ExitIntentPopup from "@/components/layout/ExitIntentPopup";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Fire & Ice Heating and Air Conditioning | Columbus HVAC Experts",
    template: "%s | Fire & Ice Heating and Air Conditioning"
  },
  description: "Fire & Ice Heating and Air Conditioning offers premium, fast-response heating and cooling services in Columbus, OH. Emergency AC & furnace repair, installations, and financing available.",
  metadataBase: new URL("https://fireandicecolumbus.example.com"),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Fire & Ice Heating and Air Conditioning | Columbus HVAC",
    description: "Your trusted heating & cooling specialists in Columbus, Ohio. 4.9-star rated, licensed & insured HVAC installation and repair.",
    url: "https://fireandicecolumbus.example.com",
    siteName: "Fire & Ice Heating and Air Conditioning",
    locale: "en_US",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-inter text-slate-700 bg-white pb-16 lg:pb-0">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <StickyMobileCTA />
        <FloatingCallButton />
        <ExitIntentPopup />
      </body>
    </html>
  );
}
