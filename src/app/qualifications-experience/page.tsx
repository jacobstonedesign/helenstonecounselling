import type { Metadata } from "next";
import SectionPageLayout from "@/components/SectionPageLayout";
import Qualifications from "@/components/Qualifications";

export const metadata: Metadata = {
  title: "Qualifications | Helen Stone Counselling",
  description:
    "Helen Stone's qualifications, training and experience as a counsellor and psychotherapist, including her work with trauma, anxiety and couples.",
  alternates: { canonical: "/qualifications-experience" },
};

export default function QualificationsPage() {
  return (
    <SectionPageLayout>
      <Qualifications />
    </SectionPageLayout>
  );
}
