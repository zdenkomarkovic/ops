import type { Metadata } from "next";
import ParentServices from "@/components/ParentServices";

export const metadata: Metadata = {
  title: "Za roditelje",
  description:
    "Škola motornog razvoja, termin u ambulanti i kućne posete. Zakažite i prijavite se online.",
  alternates: {
    canonical: "https://udruzenjeops.rs/za-roditelje",
  },
};

export default function ZaRoditeljePage() {
  return (
    <main className="pt-24 pb-16">
      <div className="container-custom max-w-6xl px-4">
        <ParentServices />
      </div>
    </main>
  );
}
