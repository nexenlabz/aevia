import { Reveal } from "@/components/ui/Motion";
import { Check, Quote } from "@/components/ui/Icons";

const reasons = [
  {
    title: "Physician-guided care",
    body: "Real doctors design and oversee every protocol — not an algorithm.",
  },
  {
    title: "Personalized protocols",
    body: "Built around your labs, history, and goals. Adjusted as you respond.",
  },
  {
    title: "Preventive, long-term focus",
    body: "We optimize for the next decade, not a 30-day before-and-after.",
  },
  {
    title: "Ongoing support",
    body: "A care team that stays with you — message them anytime.",
  },
  {
    title: "Ethical & evidence-based",
    body: "Conservative dosing, transparent pricing, and honest expectations.",
  },
];

export default function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-forest py-24 text-haze lg:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <div className="relative mx-auto max-w-[440px]">
            <div className="overflow-hidden rounded-[2rem] border border-white/10">
              <img
                src="/images/hero-alt.jpg"
                alt="A serene mountain vista at dawn — the long view"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -right-4 -top-4 hidden h-20 w-20 items-center justify-center rounded-full border border-brass/30 bg-abyss/80 text-brass backdrop-blur sm:flex">
              <Quote className="h-7 w-7" />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow on-dark">Why Aevia</span>
            <h2 className="display mt-5 max-w-lg text-[clamp(2.1rem,4.2vw,3.4rem)] text-ivorytext">
              Built for people who take the long view.
            </h2>
          </Reveal>

          <div className="mt-10 space-y-5">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={0.05 + i * 0.07}>
                <div className="flex gap-4 border-b border-white/10 pb-5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brass text-abyss">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-ivorytext">{r.title}</h3>
                    <p className="mt-1 text-[0.93rem] leading-relaxed text-haze/75">
                      {r.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <p className="ital mt-9 max-w-md font-display text-2xl leading-snug text-brass">
              &ldquo;Thoughtful care for people who take their long-term health
              seriously.&rdquo;
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
