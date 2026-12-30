import Image from "next/image";
import garden from "@/images/helen-garden.jpg";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-sage-light">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <p className="text-sage-dark font-medium tracking-wide uppercase text-xs mb-4">
            Person-centred counselling in Bingley
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl leading-tight text-sage-dark">
            Helen Stone is an experienced, empathic and sensitive counsellor.
          </h1>
          <p className="font-serif text-xl sm:text-2xl text-sage-dark/80 mt-2">
            Helen will help you find your way forward.
          </p>
          <p className="mt-6 text-foreground/80 max-w-xl">
            Helen has extensive experience as a counsellor and therapist. To
            ask a question or book your first free session (in person or
            online), please get in touch below.
          </p>
          <div className="mt-8">
            <a
              href="#contact-form"
              className="inline-flex items-center rounded-full bg-sage px-7 py-3 text-white hover:bg-sage-dark transition-colors"
            >
              Contact Helen
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2 relative aspect-3/2 overflow-hidden rounded-3xl bg-sage shadow-xl">
          <Image
            src={garden}
            alt="Helen Stone smiling in her garden"
            fill
            priority
            quality={90}
            sizes="(min-width: 1024px) 600px, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
