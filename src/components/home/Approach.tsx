import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";

const pillars = [
  {
    n: "01",
    title: "Thoughtful evaluation",
    body: "A secure medical intake and, where useful, lab work — so decisions are grounded in your context, not a quiz.",
  },
  {
    n: "02",
    title: "Guided protocols",
    body: "Tailored dosing reviewed by a physician — never experimental, never one-size-fits-all.",
  },
  {
    n: "03",
    title: "Ongoing clinical support",
    body: "Your care team stays with you — adjusting, answering, and refining as your body responds.",
  },
  {
    n: "04",
    title: "Preventive & ethical",
    body: "Conservative, evidence-based, long-term care. We say no when it isn&rsquo;t right for you.",
  },
];

export default function Approach() {
  return (
    <section className="bg-porcelain py-24 lg:py-32">
      <div className="wrap">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">The practice</span>
            <h2 className="display mt-5 text-[clamp(2.1rem,4.2vw,3.4rem)] text-ink">
              A measured way to work with your body.
            </h2>
          </div>
        </Reveal>

        <Stagger className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] border border-mist bg-mist sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <StaggerItem
              key={p.n}
              className="group flex h-full flex-col bg-paper p-8 transition-colors hover:bg-white"
            >
              <span className="font-display text-4xl text-brass/70 transition-colors group-hover:text-brass">
                {p.n}
              </span>
              <h3 className="mt-8 font-display text-2xl text-ink">{p.title}</h3>
              <p
                className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft"
                dangerouslySetInnerHTML={{ __html: p.body }}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
