import type { Metadata } from "next";
import SectionPageLayout from "@/components/SectionPageLayout";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact | Helen Stone Counselling",
  description:
    "Contact Helen Stone Counselling in Bingley to book a free initial consultation, in person or online.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <SectionPageLayout>
      <Contact />
    </SectionPageLayout>
  );
}
