import { contact } from "@/lib/site-content";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 mx-auto max-w-6xl px-6 py-20">
      <h2 className="font-serif text-3xl text-sage-dark mb-6">Get in touch</h2>
      <p className="text-foreground/80 mb-10 max-w-2xl">
        If you have any questions, or would like to arrange your free
        initial consultation, please get in touch using the form, or
        contact Helen directly.
      </p>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <div className="mb-8 overflow-hidden rounded-2xl border border-sage-light aspect-4/3">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.location)}&z=12&output=embed`}
              title={`Map showing ${contact.location}`}
              className="h-full w-full grayscale contrast-125"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <dl className="space-y-4 font-serif">
            <div>
              <dt className="text-sage-dark font-medium">Phone</dt>
              <dd>
                <a href={contact.phoneHref} className="text-foreground/80 hover:text-sage-dark">
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sage-dark font-medium">Email</dt>
              <dd>
                <a href={`mailto:${contact.email}`} className="text-foreground/80 hover:text-sage-dark">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sage-dark font-medium">Location</dt>
              <dd className="text-foreground/80">
                {contact.location} &mdash; accessible by public transport
                <br />
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sage-dark underline underline-offset-2 hover:text-sage"
                >
                  Get directions
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div id="contact-form" className="scroll-mt-24">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
