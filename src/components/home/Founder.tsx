import { Reveal } from "@/components/ui/Motion";
import { site } from "@/lib/site";
import { Check } from "@/components/ui/Icons";

const points = [
  {
    title: "Preventive, not reactive",
    body: "We look upstream — at the signals and systems that shape how you age — long before symptoms force the conversation.",
  },
  {
    title: "Personalized, not one-size-fits-all",
    body: "Your labs, history, and goals shape a protocol built for your biology. No templates, no guesswork.",
  },
];

export default function Founder() {
  return (
    <section id="founder" className="relative overflow-hidden bg-forest py-24 text-haze lg:py-32">
      <img
        src="/images/botanical-3.jpg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 object-cover opacity-[0.06]"
      />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr]">
        {/* Portrait */}
        <Reveal>
          <div className="relative mx-auto max-w-[420px]">
            <div className="overflow-hidden rounded-[2rem] border border-white/10">
              <img
                src="/images/doctor.jpg"
                alt={site.founder.name}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-abyss/90 px-6 py-5 backdrop-blur">
              <p className="font-display text-xl text-ivorytext">{site.founder.name}</p>
              <p className="mt-1 text-sm text-brass-bright">{site.founder.role}</p>
              <p className="mt-1 text-xs text-muteddark">{site.founder.credential}</p>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <span className="eyebrow on-dark">Guided by physicians</span>
            <h2 className="display mt-5 max-w-xl text-[clamp(2.1rem,4.2vw,3.4rem)] text-ivorytext">
              Care that treats root causes, not just{" "}
              <span className="ital text-brass">symptoms.</span>
            </h2>
            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-haze/80">
              Aevia was founded on a simple conviction: medicine should help you
              build health, not just manage decline. Every protocol is designed
              and overseen by licensed physicians who stay with you for the long
              run.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={0.1 + i * 0.1}>
                <div className="border-t border-white/12 pt-5">
                  <span className="flex items-center gap-2 font-display text-xl text-ivorytext">
                    <Check className="h-5 w-5 text-brass" />
                    {p.title}
                  </span>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-haze/75">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <p className="ital mt-10 font-display text-3xl text-brass">Elena Voss</p>
            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-muteddark">
              Founder &amp; Medical Director
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
