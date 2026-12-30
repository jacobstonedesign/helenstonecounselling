import Image from "next/image";
import trees from "@/images/helen-stone-counselling-trees.png";
import duckling from "@/images/helen-stone-counselling-duckling.png";
import trees2 from "@/images/helen-stone-counselling-trees-2.png";
import stillLake from "@/images/helen-stone-anxiety.png";

const approaches = [
  {
    title: "The Person Centred Approach",
    body: "The person centred approach came out of what works in practice. When we experience a safe space where we can think around what is going on for us, a place where our emotions are also welcome, a place where we feel understood and respected, then we become clearer about what we need to talk about, we gain new understanding and find our way forward. The person centred approach is simple and effective. You might come to sessions knowing this is how you would like to work with Helen, or it might simply be how we end up working together.",
    image: trees,
    imageAlt: "Sunlight through the branches of a tree",
  },
  {
    title: "Parts Work",
    body: "For some it can seem like we are doomed to be unhappy because of early complexities in childhood or trauma. The good news is that because we found a way to survive the past, a new future can be built by bringing awareness to the parts of us that helped us survive. The parts that tenaciously protect us are good at spotting what is or might be unsafe. We can grow new ways to take care of ourselves, and the protector parts are relieved to find new ways to be. Along the way we can feel less lonely as we connect to more parts of ourselves and improve our inner team work and develop internal secure attachment. This process can feel like unmasking. This work is influenced by Internal Family Systems and Janina Fisher's work on Internal Secure Attachment.",
    image: duckling,
    imageAlt: "Cupped hands gently holding a small duckling",
  },
  {
    title: "Processwork",
    body: "Processwork brings a quality of interest and curiosity to what is happening in the moment, and this awareness can help us connect to parts of ourselves that we didn't know were there. For example, many of us who are tense will automatically hold tension in our shoulders and arms; by following this tension we can discover two processes, the process of holding and the process of being held. Getting to know this innate wisdom is liberating. Processwork's roots are in Jungian psychology, Taoism, indigenous traditional wisdom, systems theory and even quantum physics, and it sees us in our societal context, so it is particularly useful for unlocking the social beliefs that make you stuck, or that give rise to addictions, psychotic episodes and inner voices.",
    image: trees2,
    imageAlt: "Trees",
  },
  {
    title: "Anxiety and Repeating Thought Loops",
    body: "Anxiety has its origins in a survival response to external threats, like tigers, yet it can become our everyday way of being. Part of this anxiety can be getting stuck in thought loops. Helen brings together information on the physiology of anxiety with useful strategies to reduce it, including physical exercises to help us find calm, tally sheets to help us track what triggers the anxiety, how to bring in our thinking brain to make a proper risk assessment, and practising leaning in to the feelings which precede the thought loops.",
    image: stillLake,
    imageAlt: "A still lake with mountains in the distance",
  },
];

export default function HowHelenWorks() {
  return (
    <section id="how-helen-works" className="scroll-mt-24 mx-auto max-w-5xl px-6 py-20">
      <h2 className="font-serif text-3xl text-sage-dark mb-4">How Helen Works</h2>
      <div className="space-y-4 text-foreground/80 mb-16">
        <p>
          Counselling and psychotherapy have many overlaps, and you don&rsquo;t
          need to know which you are seeking &mdash; Helen is both a
          counsellor and a psychotherapist.
        </p>
        <p>
          At the core of the person centred approach is respect. Respect that
          we are all doing our best in the circumstances, and that if we are
          struggling that is because what we are facing is difficult to
          handle. A supportive relationship where we are not judged gives us
          space to understand ourselves, and frees us up to move forward. To
          further support people I trained in Processwork, working with
          trauma, anxiety, and couples.
        </p>
        <p>
          The power in both Processwork and the person centred approach is
          that they follow you. Some approaches to counselling impose a way
          of working on you &mdash; for example, some will take you into the
          past, whereas others will encourage you to leave the past behind
          and focus on ways forward. Rather than imposing a rigid method,
          Helen&rsquo;s approach changes and evolves with you. Whether that
          is starting with things that happened years ago or focusing on
          building the way forward, that is what we will do.
        </p>
      </div>

      <div className="space-y-16">
        {approaches.map((approach, index) => (
          <div
            key={approach.title}
            className="grid md:grid-cols-2 gap-8 items-center"
          >
            <div
              className={`relative aspect-4/3 overflow-hidden rounded-3xl bg-sage-light ${
                index % 2 === 1 ? "md:order-2" : ""
              }`}
            >
              {approach.image ? (
                <Image
                  src={approach.image}
                  alt={approach.imageAlt ?? ""}
                  fill
                  quality={90}
                  sizes="(min-width: 768px) 500px, 100vw"
                  placeholder="blur"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sage-dark/40 text-sm">
                  Image placeholder
                </div>
              )}
            </div>
            <div>
              <h3 className="font-serif text-2xl text-sage-dark mb-3">
                {approach.title}
              </h3>
              <p className="text-foreground/80">{approach.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
