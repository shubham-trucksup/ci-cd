import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "IronPeak Fitness | Premium Gym & Training",
    template: "%s | IronPeak Fitness",
  },
  description:
    "IronPeak Fitness — expert coaches, modern equipment, group classes and flexible memberships.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <div className="bg-brand-700 px-4 py-2 text-center text-sm font-medium text-white">
          New Year Offer: 40% off all yearly memberships + free personal training session — valid till 31 Jan 2027
        </div>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
