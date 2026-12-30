import type { Metadata } from "next";
import SectionPageLayout from "@/components/SectionPageLayout";
import { contact } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy | Helen Stone Counselling",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <SectionPageLayout>
      <section className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="font-serif text-4xl text-sage-dark mb-4">Privacy Policy</h1>
        <p className="text-sm text-foreground/60 mb-10">Last updated: October 2026</p>

        <div className="space-y-8 text-foreground/80">
          <div>
            <h2 className="font-serif text-xl text-sage-dark mb-3">Who we are</h2>
            <p>
              This website is operated by Helen Stone, trading as Helen Stone
              Counselling, {contact.location}. For any questions about this
              policy or your data, contact{" "}
              <a href={`mailto:${contact.email}`} className="text-sage-dark hover:underline">
                {contact.email}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-sage-dark mb-3">
              What this policy covers
            </h2>
            <p>
              This policy explains how this website collects and uses
              personal data &mdash; it does not cover information you share
              with Helen during counselling or supervision sessions, which is
              held separately and governed by her professional confidentiality
              obligations as a registered counsellor and psychotherapist.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-sage-dark mb-3">
              Information we collect
            </h2>
            <p>
              When you use the contact form on this site, we collect the
              name, email address and message you provide. We don&rsquo;t
              collect any other personal data, and the site does not use
              analytics or tracking cookies of its own.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-sage-dark mb-3">
              How we use it
            </h2>
            <p>
              Information submitted through the contact form is used only to
              respond to your enquiry. Our legal basis for processing it is
              legitimate interest &mdash; responding to a message you have
              chosen to send us.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-sage-dark mb-3">
              Who we share it with
            </h2>
            <p>
              Contact form submissions are delivered to Helen&rsquo;s email
              using Resend, an email delivery service acting as our data
              processor. We don&rsquo;t sell or share your information with
              anyone else. This page also embeds a Google Map; when it loads,
              Google may set its own cookies or collect data, governed by{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage-dark hover:underline"
              >
                Google&rsquo;s privacy policy
              </a>
              , not this one.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-sage-dark mb-3">
              How long we keep it
            </h2>
            <p>
              We keep enquiry messages only for as long as needed to respond
              to you and for normal business record-keeping, after which they
              are deleted.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-sage-dark mb-3">
              Your rights
            </h2>
            <p>
              Under UK GDPR, you have the right to access, correct, or
              request deletion of your personal data, to restrict or object
              to how it&rsquo;s used, and to request a copy of it in a
              portable format. To exercise any of these rights, contact us
              using the details above. You also have the right to complain
              to the{" "}
              <a
                href="https://ico.org.uk/make-a-complaint/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage-dark hover:underline"
              >
                Information Commissioner&rsquo;s Office (ICO)
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-sage-dark mb-3">
              Changes to this policy
            </h2>
            <p>
              We may update this policy from time to time; any changes will
              be posted on this page.
            </p>
          </div>
        </div>
      </section>
    </SectionPageLayout>
  );
}
