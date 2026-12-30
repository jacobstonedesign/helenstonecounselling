import type { Metadata } from "next";
import SectionPageLayout from "@/components/SectionPageLayout";
import TraumaDebriefing from "@/components/TraumaDebriefing";

export const metadata: Metadata = {
  title: "Trauma Debriefing | Helen Stone Counselling",
  description:
    "Trauma debriefing in Bingley using Traumatic Incident Reduction (TIR), a structured approach to processing distressing or traumatic events.",
  alternates: { canonical: "/trauma-debriefing" },
};

export default function TraumaDebriefingPage() {
  return (
    <SectionPageLayout>
      <TraumaDebriefing />
    </SectionPageLayout>
  );
}
