const fees = [
  {
    title: "Individual & couples counselling",
    price: "£60",
    unit: "per hour",
    note: "A sliding scale of £30–£60 is available for clients on a low income.",
  },
  {
    title: "Supervision",
    price: "£60",
    unit: "per hour",
    note: "For practising and trainee counsellors.",
  },
  {
    title: "First session",
    price: "Free",
    unit: "complimentary consultation",
    note: "In person or online, with no obligation to continue.",
  },
];

export default function Fees() {
  return (
    <section id="fees" className="scroll-mt-24 bg-sage-light py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-3xl text-sage-dark mb-10 text-center">Fees</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {fees.map((fee) => (
            <div key={fee.title} className="rounded-2xl bg-white p-8 text-center">
              <p className="text-base font-medium text-sage-dark uppercase tracking-wide mb-3">
                {fee.title}
              </p>
              <p className="font-serif text-4xl text-sage-dark">{fee.price}</p>
              <p className="text-sm text-foreground/60 mb-4">{fee.unit}</p>
              <p className="text-base text-foreground/70">{fee.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-2xl mx-auto space-y-4 text-foreground/80 text-center">
          <p>
            Sessions over video call are available, with the option of
            switching to phone if the service is disrupted. You are in
            charge of how long you want to have counselling for, whether
            you choose to have a single session or long term counselling.
          </p>
          <p>
            <span className="font-medium text-sage-dark">Accessibility:</span>{" "}
            there is a small step into the property. Zoom sessions will be
            offered if accessing the room is difficult.
          </p>
        </div>
      </div>
    </section>
  );
}
