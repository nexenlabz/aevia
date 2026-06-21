import { Mark } from "@/components/layout/Logo";
import { Reveal } from "@/components/ui/Motion";
import { Check, Close } from "@/components/ui/Icons";

const rows = [
  "Designed & overseen by physicians",
  "Personalized to your labs & goals",
  "Ongoing dose adjustments",
  "Transparent, all-in pricing",
  "U.S. pharmacy · free 2-day shipping",
  "A care team you can message",
  "Conservative, evidence-based dosing",
];

export default function ComparisonTable({ name }: { name: string }) {
  return (
    <section className="bg-porcelain py-20 lg:py-28">
      <div className="wrap wrap-tight">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow centered mx-auto w-fit justify-center">
              The difference
            </span>
            <h2 className="display mt-5 text-[clamp(1.9rem,4vw,3rem)] text-ink">
              Why choose {name} with Aevia.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-[1.75rem] border border-mist bg-white">
            <div className="grid grid-cols-[1fr_auto_auto]">
              {/* header */}
              <div className="bg-paper p-5" />
              <div className="flex w-28 flex-col items-center justify-center gap-1 bg-forest p-5 text-center sm:w-36">
                <Mark className="h-5 w-5 text-brass" />
                <span className="text-xs font-medium uppercase tracking-widest text-brass-bright">
                  Aevia
                </span>
              </div>
              <div className="flex w-24 items-center justify-center bg-paper p-5 text-center sm:w-32">
                <span className="text-xs uppercase tracking-widest text-ink-soft/60">
                  Elsewhere
                </span>
              </div>

              {/* rows */}
              {rows.map((r, i) => (
                <div key={r} className="contents">
                  <div
                    className={`flex items-center p-5 text-sm text-ink ${
                      i % 2 ? "bg-paper/60" : ""
                    }`}
                  >
                    {r}
                  </div>
                  <div
                    className={`flex items-center justify-center bg-forest/[0.04] p-5 ${
                      i % 2 ? "bg-forest/[0.07]" : ""
                    }`}
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brass text-abyss">
                      <Check className="h-4 w-4" />
                    </span>
                  </div>
                  <div
                    className={`flex items-center justify-center p-5 ${
                      i % 2 ? "bg-paper/60" : ""
                    }`}
                  >
                    <Close className="h-4 w-4 text-ink-soft/35" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
