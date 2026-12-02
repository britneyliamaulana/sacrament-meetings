export const instant = false;
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vercel.com/wdd8/sacrament-meetings/deployments"),
  title: {
    default: "Sacrament Meeting Planner",
    template: "%s | Sacrament Meeting Planner",
  },
  description:
    "Plan, organize, and review sacrament meeting programs for your ward.",
  openGraph: {
    title: "Sacrament Meeting Planner",
    description:
      "Plan, organize, and review sacrament meeting programs for your ward.",
    siteName: "Sacrament Meeting Planner",
    type: "website",
    images: [
      {
        url: "/temple-hero.jpg",
        alt: "Sacrament Meeting Planner",
      },
    ],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}