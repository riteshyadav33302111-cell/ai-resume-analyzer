import type { Metadata } from "next";
import { Geist } from "next/font/google";

import "./globals.css";

import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Resume Analyzer | Improve Your Resume",
  description:
    "Analyze your resume with AI and get practical feedback to improve your resume, ATS compatibility, and overall presentation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-screen bg-[#F7F9F5]">
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}