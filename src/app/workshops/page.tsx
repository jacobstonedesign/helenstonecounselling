import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { contact } from "@/lib/site-content";
import { workshops, intro, programmeYear } from "@/lib/workshops-content";

export const metadata: Metadata = {
  title: "Workshops | Helen Stone Counselling",
  description:
    "Continued professional development workshops from Helen Stone Counselling in Bingley.",
  alternates: {
    canonical: "/workshops",
  },
};

export default function WorkshopsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-3xl px-6 py-20">
          <h1 className="font-serif text-4xl text-sage-dark mb-2">
            Continued Professional Development Workshops
          </h1>
          <p className="text-sm font-medium text-sage-dark uppercase tracking-wide mb-8">
            {intro.fee} per day
          </p>

          <div className="space-y-4 text-foreground/80 mb-6">
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <Link href="/#contact" className="text-sage-dark underline underline-offset-2 hover:text-sage">
            Contact Helen to find out more
          </Link>

          {workshops.length > 0 ? (
            <div className="mt-16">
              <h2 className="font-serif text-2xl text-sage-dark mb-8">
                Workshop Programme for {programmeYear}
              </h2>
              <div className="space-y-10">
                {workshops.map((workshop) => (
                  <div key={workshop.title} className="border-b border-sage-light pb-8 last:border-0">
                    <p className="text-sm font-medium text-sage-dark uppercase tracking-wide mb-2">
                      {workshop.date}
                    </p>
                    <h3 className="font-serif text-2xl text-sage-dark mb-3">
                      {workshop.title}
                    </h3>
                    <div className="space-y-3 text-foreground/80">
                      {workshop.description.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-16 space-y-6 text-foreground/80">
              <p>
                Details of the next workshop programme will be published
                here as soon as they&rsquo;re confirmed.
              </p>
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent("Workshop interest")}`}
                className="inline-flex items-center rounded-full bg-sage px-7 py-3 text-white hover:bg-sage-dark transition-colors"
              >
                Email Helen about workshops
              </a>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
