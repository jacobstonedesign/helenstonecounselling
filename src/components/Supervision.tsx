import Image from "next/image";
import steppingStones from "@/images/helen-stone-counselling-stepping-stones.png";

export default function Supervision() {
  return (
    <section id="supervision" className="scroll-mt-24 mx-auto max-w-5xl px-6 py-20">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-sage-light">
          <Image
            src={steppingStones}
            alt="Stepping stones leading out across a calm lake at sunset"
            fill
            quality={90}
            sizes="(min-width: 768px) 500px, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>

        <div className="space-y-4 text-foreground/80">
          <h2 className="font-serif text-3xl text-sage-dark mb-2">
            Supervision for Counsellors
          </h2>
          <p>
            Good quality supervision underpins our practice as counsellors.
            We need a place where we can both celebrate our strengths and
            challenge ourselves so that we can give our best to our clients.
            Helen aims to enter into a collaborative relationship with you,
            so you have a space where you can speak freely, explore and
            question your practice.
          </p>
          <p>
            Helen trained as a supervisor with Irene Fairhurst, who worked
            alongside Carl Rogers when he came to the UK. Her Processwork
            training has further augmented her supervision skills.
          </p>
          <p className="font-medium text-sage-dark">Supervision fees: £60 an hour.</p>
        </div>
      </div>
    </section>
  );
}
