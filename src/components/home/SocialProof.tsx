import Counter from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Motion";

const stats = [
  { to: 9200, suffix: "+", label: "Patients guided" },
  { to: 96, suffix: "%", label: "Would recommend" },
  { to: 48, suffix: "h", label: "Avg. physician review" },
];

const values = [
  "Personalized protocols",
  "Ongoing medical oversight",
  "Secure, private telehealth",
];

export default function SocialProof() {
  return (
    <section className="relative overflow-hidden bg-abyss py-24 text-haze lg:py-28">
      <div className="glow-brass pointer-events-none absolute inset-x-0 -bottom-20 h-72 opacity-40" />
      <div className="wrap relative">
        <Reveal>
          <p className="eyebrow on-dark centered mx-auto w-fit justify-center">
            Trusted care
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-12 grid gap-y-12 text-center sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label}>
                <Counter
                  to={s.to}
                  suffix={s.suffix}
                  className="font-display text-[clamp(3.4rem,7vw,5.5rem)] leading-none text-brass"
                />
                <p className="mt-3 text-sm uppercase tracking-[0.18em] text-muteddark">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mx-auto mt-16 h-px max-w-2xl bg-white/10" />

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {values.map((v) => (
              <span
                key={v}
                className="flex items-center gap-2 text-sm tracking-wide text-haze/80"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                {v}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
