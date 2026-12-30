import type { Metadata } from "next";
import SectionPageLayout from "@/components/SectionPageLayout";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About | Helen Stone Counselling",
  description:
    "Learn about Helen Stone, an experienced person centred counsellor and psychotherapist based in Bingley, West Yorkshire.",
  alternates: { canonical: "/about-helen" },
};

export default function AboutHelenPage() {
  return (
    <SectionPageLayout>
      <About />
    </SectionPageLayout>
  );
}
