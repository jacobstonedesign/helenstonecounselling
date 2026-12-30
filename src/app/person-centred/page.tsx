import type { Metadata } from "next";
import SectionPageLayout from "@/components/SectionPageLayout";
import HowHelenWorks from "@/components/HowHelenWorks";

export const metadata: Metadata = {
  title: "How Helen Works | Helen Stone Counselling",
  description:
    "How Helen Stone works with clients using the person centred approach, Parts Work, Processwork, and strategies for anxiety and repeating thought loops.",
  alternates: { canonical: "/person-centred" },
};

export default function PersonCentredPage() {
  return (
    <SectionPageLayout>
      <HowHelenWorks />
    </SectionPageLayout>
  );
}
