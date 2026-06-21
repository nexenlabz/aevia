import { Reveal } from "@/components/ui/Motion";
import { Heart, Leaf, Moon, Sun } from "@/components/ui/Icons";

const rituals = [
  { icon: Heart, label: "Movement" },
  { icon: Leaf, label: "Nutrition" },
  { icon: Moon, label: "Sleep" },
  { icon: Sun, label: "Habit" },
];

export default function VisionMission() {
  return (
    <section className="relative overflow-hidden py-28 lg:py-36">
      <img
        src="/images/spa-2.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/92 via-abyss/80 to-abyss/92" />
      <div className="wrap wrap-tight relative text-center">
        <Reveal>
          <span className="eyebrow on-dark centered justify-center">Our philosophy</span>
          <p className="display mx-auto mt-7 max-w-3xl text-[clamp(1.7rem,3.6vw,2.9rem)] leading-tight text-ivorytext">
            We treat the whole system — body and mind — and we start at the{" "}
            <span className="ital text-brass">roots.</span> Not to chase a
            quick fix, but to help you build a longer, fuller life.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-y-10 sm:grid-cols-4">
            {rituals.map((r) => (
              <div key={r.label} className="flex flex-col items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-brass/30 text-brass-bright">
                  <r.icon className="h-6 w-6" />
                </span>
                <span className="text-sm uppercase tracking-[0.2em] text-haze/80">
                  {r.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
