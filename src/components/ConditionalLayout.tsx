"use client";

import { usePathname } from "next/navigation";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingShapes from "@/components/FloatingShapes";

const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"] });
const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
});

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio");

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-[1]">
        <FloatingShapes />
      </div>
      <div className="relative z-[2]">
        <Navigation />
        {/* stranica kongresa ima sopstveni stil */}
        <div
          className={
            pathname === "/kongres-genesis-2027"
              ? undefined
              : `stil ${dmSans.className} ${playfair.variable}`
          }
        >
          {children}
        </div>
        <div className={`stil ${dmSans.className} ${playfair.variable}`}>
          <Footer />
        </div>
      </div>
    </>
  );
}
