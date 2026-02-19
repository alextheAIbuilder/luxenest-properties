import type { Metadata } from "next";
import { Italiana, Montserrat } from "next/font/google";
import "./globals.css";

const italiana = Italiana({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-italiana",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LuxeNest Properties | Extraordinary Homes for Extraordinary Lives",
  description:
    "LuxeNest Properties — the premier luxury real estate brokerage. Discover exceptional estates, penthouses, and private residences curated for the discerning buyer.",
  keywords: "luxury real estate, luxury homes, estate, penthouse, brokerage",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${italiana.variable} ${montserrat.variable}`}>
      <body className="font-montserrat bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
