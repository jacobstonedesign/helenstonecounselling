import type { Metadata } from "next";
import SectionPageLayout from "@/components/SectionPageLayout";
import Supervision from "@/components/Supervision";

export const metadata: Metadata = {
  title: "Supervision | Helen Stone Counselling",
  description:
    "Person centred supervision for counsellors and psychotherapists with Helen Stone, trained by Irene Fairhurst.",
  alternates: { canonical: "/counselling-supervision" },
};

export default function CounsellingSupervisionPage() {
  return (
    <SectionPageLayout>
      <Supervision />
    </SectionPageLayout>
  );
}
