import Link from "next/link";
import SectionPageLayout from "@/components/SectionPageLayout";

export default function NotFound() {
  return (
    <SectionPageLayout>
      <section className="mx-auto max-w-2xl px-6 py-32 text-center">
        <h1 className="font-serif text-4xl text-sage-dark mb-4">Page not found</h1>
        <p className="text-foreground/80 mb-8">
          Sorry, the page you&rsquo;re looking for doesn&rsquo;t exist, or
          may have moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center rounded-full bg-sage px-7 py-3 text-white hover:bg-sage-dark transition-colors"
        >
          Back to the homepage
        </Link>
      </section>
    </SectionPageLayout>
  );
}
