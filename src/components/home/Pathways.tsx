import Link from "next/link";
import { pathways } from "@/lib/products";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { ArrowRight } from "@/components/ui/Icons";

export default function Pathways() {
  return (
    <section id="pathways" className="bg-paper py-24 lg:py-32">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="eyebrow">Find your path</span>
            <h2 className="display mt-5 max-w-xl text-[clamp(2.1rem,4.2vw,3.4rem)] text-ink">
              Where would you like to{" "}
              <span className="ital text-jade">begin?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-pretty leading-relaxed text-ink-soft">
              Start with what matters most. Your answers shape a protocol built
              for your biology — reviewed by a physician before anything ships.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2">
          {pathways.map((p, i) => (
            <StaggerItem key={p.key}>
              <Link
                href={`/shop?path=${p.key}`}
                className="group relative block h-[360px] overflow-hidden rounded-[1.75rem] md:h-[420px]"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyss/85 via-abyss/25 to-transparent" />
                <span className="absolute left-7 top-7 font-display text-2xl text-white/30">
                  0{i + 1}
                </span>
                <div className="absolute inset-x-7 bottom-7">
                  <h3 className="font-display text-[1.7rem] leading-tight text-ivorytext">
                    {p.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-haze/85">
                    {p.copy}
                  </p>
                  <span className="link-arrow on-dark mt-4 inline-flex text-sm">
                    {p.cta}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
