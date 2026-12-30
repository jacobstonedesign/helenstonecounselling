import type { Metadata } from "next";
import SectionPageLayout from "@/components/SectionPageLayout";
import Fees from "@/components/Fees";

export const metadata: Metadata = {
  title: "Fees | Helen Stone Counselling",
  description:
    "Counselling and supervision fees from Helen Stone Counselling in Bingley, including a sliding scale for low income clients and a free first session.",
  alternates: { canonical: "/fees" },
};

export default function FeesPage() {
  return (
    <SectionPageLayout>
      <Fees />
    </SectionPageLayout>
  );
}
