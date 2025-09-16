import type { ReactNode } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import WhatsAppButton from "../sections/whatsapp";

interface PageWrapperProps {
  children: ReactNode;
  className?: string;
}

export function PageWrapper({ children, className = "" }: PageWrapperProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className={`flex-1 pt-16 ${className}`}>{children}</main>
      <WhatsAppButton />
      <Footer />
    </div>
  );
}
