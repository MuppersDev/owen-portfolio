import { ReactNode } from "react";
import { MotionConfig } from "@/components/fx/Motion";
import ScrollProgress from "@/components/fx/ScrollProgress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/ui/Footer";

interface SiteLayoutProps {
  children: ReactNode;
}

export default function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <ScrollProgress />
        <Navbar />

        <main className="night">{children}</main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
