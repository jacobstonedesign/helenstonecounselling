export type Workshop = {
  title: string;
  date: string;
  description: string[];
};

export const intro = {
  fee: "£85",
  paragraphs: [
    "Helen has been facilitating groups since 1993. Workshops are an exciting and safe place to explore issues that influence our practice.",
    "The one day workshops cost £85. Working in interactive groups, the learning emerges from what we bring to the day. The workshops are in-person events in Bingley, West Yorkshire.",
  ],
};

export const programmeYear = "2027";

/**
 * Edit this list to publish workshops — add an entry below and it appears
 * on /workshops automatically. Leave the array empty to show the
 * "coming soon" placeholder instead.
 */
export const workshops: Workshop[] = [
  {
    title: "Getting stuck in.",
    date: "19th March 2027, 10am – 4pm",
    description: [
      "A journey to find out more about getting ‘stuck’ with our clients. Space to find out more about our process and our clients’ process.",
      "In this workshop the concept of ‘the edge’ will be introduced and what this has to do with wider society.",
    ],
  },
  {
    title: "Getting it wrong?",
    date: "23rd April 2027, 10am – 4pm",
    description: [
      "What is happening when we depart from the counselling model we learnt in our training?",
      "In our training we learnt about counselling models and how to counsel. Then we go out into the real world and sometimes we find ourselves doing something different. Away from our supervisors, this workshop gives us space to unpack the ways we adapt to the people we work with and see what is just right about the way we have adapted. Then we can decide if we want to build that into the way we work or whether we want to return to the way we were trained to work.",
    ],
  },
  {
    title: "I’m white, what does that mean to my global majority clients?",
    date: "21st May 2027, 10am – 4pm",
    description: [
      "This workshop provides space for white counsellors to explore what impact the colour of their skin might have on their global majority clients, become more aware of their whiteness and their position in a racialised world.",
    ],
  },
  {
    title: "Edge work and the integrative counsellor",
    date: "18th June 2027, 10am – 4pm",
    description: [
      "When we work as integrative counsellors we are informed by different counselling models. We can find ourselves shifting models because our clients have got to ‘an edge’, for example, a place of self doubt. In this workshop we take space to slow down and bring awareness into the ‘decision’ to shift from one model to another, and explore our options at this point.",
    ],
  },
];
