import type React from "react";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Open_Sans } from "next/font/google";
import { ScrollProgress } from "@/components/animations/scroll-progress";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "600", "700"],
});

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Adexcell - Premium Digital Solutions & Web Development",
  description:
    "Adexcell is a premium digital agency specializing in web development, software development, app development, digital marketing, and WordPress services. Transform your vision into reality.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`font-sans ${montserrat.variable} ${openSans.variable} antialiased`}>
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
