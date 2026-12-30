const timeline = [
  { year: "1993", label: "Training in Person Centred Counselling Skills, followed by extensive help line experience" },
  { year: "2003", label: "Advanced Diploma in Therapeutic Counselling" },
  { year: "2006", label: "Traumatic Incident Reduction Training with the Traumatic Incident Reduction Association" },
  { year: "2007", label: "Post Graduate Certificate in Education" },
  { year: "2010", label: "Workshop with Margaret Warner, Working with difficult, fragile and psychotic process" },
  { year: "2011", label: "Diploma in Person Centred Supervision with Irene Fairhurst (who worked with Carl Rogers)" },
  { year: "2023", label: "Masters level Diploma in Process Oriented Psychotherapy (Processwork) and Facilitation with Individuals, Relationships and Groups" },
  { year: "2025", label: "Masters in Humanistic Counselling" },
];

const experience = [
  "Abortion", "abuse", "addiction", "adoption", "affairs and betrayals",
  "agoraphobia", "anger management difficulties", "anxiety",
  "Asperger's syndrome and the autism spectrum", "bereavement",
  "bipolar disorder / manic depression", "bullying", "cancer",
  "couples counselling", "dementia", "depression", "diagnosis of HIV/AIDS",
  "dissociation", "domestic violence", "eating disorders",
  "exploring their sexuality", "emotional abuse", "family issues",
  "feeling they are disappearing or wearing a mask",
  "finding their purpose in life", "gender dysphoria", "grief",
  "infertility", "loneliness", "low self confidence", "low self esteem",
  "miscarriage", "obsessive thought loops", "panic", "personality disorder",
  "physical abuse", "post-traumatic stress disorder", "postnatal depression",
  "pregnancy and birth", "psychosis", "redundancy", "relationship issues",
  "schizophrenia", "seeking more joy", "self harm", "separation and divorce",
  "sexual abuse", "sexuality", "spirituality", "stress",
  "suicidal thoughts", "trans issues", "trauma", "unhappiness",
  "work related stress and worrying",
];

export default function Qualifications() {
  return (
    <section id="qualifications" className="scroll-mt-24 bg-sage-light py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-serif text-3xl text-sage-dark mb-6">
              Qualifications &amp; training
            </h2>
            <p className="text-foreground/80 mb-8">
              Helen is a registered member of the UK Council for
              Psychotherapy and Processwork UK, working as a counsellor and
              psychotherapist with individuals and couples.
            </p>
            <ol className="space-y-6 border-l border-sage/40 pl-6">
              {timeline.map((item) => (
                <li key={item.year} className="relative">
                  <span className="absolute -left-[27px] top-1 h-2.5 w-2.5 rounded-full bg-sage" />
                  <p className="text-sm font-medium text-sage-dark">{item.year}</p>
                  <p className="text-foreground/80">{item.label}</p>
                </li>
              ))}
            </ol>

            <p className="text-foreground/80 mt-8">
              Helen worked at Leeds Mind and at Solace, a charity for
              survivors of persecution and exile, as a volunteer counsellor.
              She ran groups offering Mindfulness and Dialectical Behaviour
              Techniques for the para-suicidal, and groups for men with
              anger issues, and incorporates parts work informed by Janina
              Fisher&rsquo;s work on healing fragmented selves of trauma
              survivors.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-3xl text-sage-dark mb-6">
              Additional continued professional development
            </h2>
            <p className="text-foreground/80 mb-8">
              Bridging worlds &mdash; working with extreme states, living
              with HIV, heterosexism and homophobia, gender dysphoria, White
              Aware Antiracist Network and other work to develop awareness
              of my whiteness and unspoken whiteness norms, so I see the
              world more accurately.
            </p>

            <h3 className="font-serif text-xl text-sage-dark mb-4">
              Experience
            </h3>
            <p className="text-foreground/80 mb-4">
              Helen has experience working with people experiencing:
            </p>
            <ul className="flex flex-wrap gap-2 mb-8">
              {experience.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-white/70 px-3 py-1.5 text-sm text-foreground/80"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 border-l-4 border-sage pl-6 md:pl-8">
          <blockquote className="space-y-5 font-serif italic text-base md:text-lg text-sage-dark leading-relaxed">
            <p>
              When we have missed out on stability and caring in our
              childhood, or when we have experienced neglect or trauma, the
              atmosphere of care and empathy in sessions is part of what
              supports us to recognise the parts of us that helped us
              survive, and the parts of us who can change the future.
            </p>
            <p>
              Some of us aren&rsquo;t quite sure why we are coming at first,
              but we just know we need someone to talk to. Whatever it is
              you are coming to talk about, Helen will welcome you. We can
              feel that our issues are too big or too small, or that we
              won&rsquo;t be able to find the words to speak about things,
              and yet when we have someone who wants to listen to us,
              someone who accepts us for who we are, then somehow the words
              just come.
            </p>
            <p>
              Many people meet prejudice in society, subtle signals that
              they aren&rsquo;t welcome, and counselling can be a respite
              from the storm of discrimination &mdash; a place where you can
              simply be you.
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
