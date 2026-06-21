import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { Vial, Sparkle } from "@/components/ui/Icons";

const timeline = [
  { when: "Week 1–2", what: "Cravings quiet. Sleep deepens. The food noise turns down." },
  { when: "Month 2", what: "Clothes fit differently. Energy steadies. Brain fog lifts." },
  { when: "Month 3+", what: "Body recomposes. Inflammation drops. Habits feel effortless." },
];

export default function Education() {
  return (
    <section className="relative bg-paper py-24 lg:py-32">
      <div className="wrap">
        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <span className="eyebrow">The biology</span>
            <h2 className="display mt-5 max-w-xl text-[clamp(2.2rem,4.4vw,3.6rem)] text-ink">
              After 40, your body&rsquo;s signals begin to{" "}
              <span className="ital text-jade">fade.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-pretty text-lg leading-relaxed text-ink-soft">
              The problem isn&rsquo;t willpower. It&rsquo;s communication — the
              molecular messages that tell your cells to burn fat, repair
              tissue, and recover. We help restore the conversation.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-5 md:grid-cols-3">
          {/* What are peptides */}
          <StaggerItem className="group rounded-[1.75rem] border border-mist bg-white p-8 transition-colors hover:border-brass/40">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-brass-bright">
              <Vial className="h-5 w-5" />
            </span>
            <h3 className="mt-6 font-display text-2xl text-ink">What are peptides?</h3>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
              Natural signaling molecules — short chains of amino acids your body
              already makes. They tell cells what to do: burn fat, build muscle,
              calm inflammation, repair.
            </p>
          </StaggerItem>

          {/* Why it works */}
          <StaggerItem className="group rounded-[1.75rem] border border-mist bg-white p-8 transition-colors hover:border-brass/40">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-brass-bright">
              <Sparkle className="h-5 w-5" />
            </span>
            <h3 className="mt-6 font-display text-2xl text-ink">Why this works</h3>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
              Diets fight your hormones. Supplements rarely reach the cell.
              Peptides speak your body&rsquo;s own language — restoring the
              signal instead of overriding it.
            </p>
          </StaggerItem>

          {/* Timeline */}
          <StaggerItem className="rounded-[1.75rem] bg-forest p-8 text-haze">
            <h3 className="font-display text-2xl text-ivorytext">What to expect</h3>
            <ul className="mt-6 space-y-5">
              {timeline.map((t) => (
                <li key={t.when} className="relative pl-6">
                  <span className="absolute left-0 top-1.5 h-2 w-2 rounded-full bg-brass" />
                  <span className="absolute left-[3px] top-4 h-full w-px bg-white/12 last:hidden" />
                  <p className="text-sm font-medium uppercase tracking-widest text-brass-bright">
                    {t.when}
                  </p>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-haze/85">
                    {t.what}
                  </p>
                </li>
              ))}
            </ul>
          </StaggerItem>
        </Stagger>

        <Reveal delay={0.1}>
          <p className="mt-8 text-xs text-ink-soft/70">
            Individual experiences vary. Every protocol is personalized and
            physician-reviewed.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
