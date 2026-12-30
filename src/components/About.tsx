import Image from "next/image";
import seated from "@/images/helen-seated.jpg";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 mx-auto max-w-6xl px-6 py-20 grid lg:grid-cols-2 gap-12 items-start">
      <div className="order-2 lg:order-1 relative aspect-4/3 lg:aspect-4/5 overflow-hidden rounded-3xl bg-sage-light lg:sticky lg:top-28">
        <Image
          src={seated}
          alt="Helen Stone seated in her counselling room, listening"
          fill
          quality={90}
          sizes="(min-width: 1024px) 1100px, 120vw"
          placeholder="blur"
          className="object-cover object-[48%_40%]"
        />
      </div>

      <div className="order-1 lg:order-2">
        <h2 className="font-serif text-3xl text-sage-dark mb-6">About Helen</h2>
        <div className="space-y-4 text-foreground/80">
          <p>
            I have been using counselling skills to help people in crisis
            since 1995, I became a fully qualified counsellor in 2003 and a
            psychotherapist in 2017.
          </p>
          <p>
            I was drawn to train as a person centred counsellor because this
            approach helped me enormously when I was going through my own
            crisis many years ago.
          </p>
          <p>
            I feel enormously privileged to have worked with many different
            people, from many different backgrounds. For some, all that was
            needed was a single session; for others, reworking damage from
            the past has taken years. But with each person I have worked
            with, I have witnessed their strength and resourcefulness and
            their instinct to find a way forward. I feel humbled and
            honoured to journey alongside all of those I have worked with
            over the years, and I look forward to working with people for
            many years to come.
          </p>
          <p>
            My hobbies include Authentic Movement, a process of moving from
            the unconscious body and witnessing with real clarity, and
            learning to enjoy life.
          </p>
        </div>
      </div>
    </section>
  );
}
