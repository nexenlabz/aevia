"use client";

import { useRef } from "react";
import { Reveal } from "@/components/ui/Motion";
import { ArrowRight, Star } from "@/components/ui/Icons";

const results = [
  {
    img: "/images/testimonial-2.jpg",
    metric: "31 lbs",
    sub: "down in 12 months",
    quote:
      "After 50, the weight wouldn't move. Renew quieted the cravings and it finally clicked. I feel like myself again.",
    name: "Marcus T.",
    age: "51",
    protocol: "Renew · GLP-1",
  },
  {
    img: "/images/testimonial-1.jpg",
    metric: "No 3pm crash",
    sub: "steady energy, all day",
    quote:
      "I didn't realize how foggy I'd become. Two months on Vital and my focus came back — and stayed.",
    name: "Dana R.",
    age: "47",
    protocol: "Vital · NAD+",
  },
  {
    img: "/images/testimonial-3.jpg",
    metric: "8 hrs sleep",
    sub: "for the first time in years",
    quote:
      "Elevate gave me my nights back. Deeper sleep changed everything — my mood, my training, my patience.",
    name: "Priya N.",
    age: "44",
    protocol: "Elevate · GH",
  },
  {
    img: "/images/testimonial-4.jpg",
    metric: "28 lbs",
    sub: "down, and holding",
    quote:
      "What I love most is the support. Someone actually adjusts the plan with me. It never feels like a vending machine.",
    name: "Jeni J.",
    age: "49",
    protocol: "Renew · GLP-1",
  },
  {
    img: "/images/testimonial-6.jpg",
    metric: "Half the recovery",
    sub: "between hard sessions",
    quote:
      "Restore is the difference between sore-for-days and back-at-it. My training volume is the highest it's been in a decade.",
    name: "Andre K.",
    age: "53",
    protocol: "Restore · SS-31",
  },
];

export default function Transformations() {
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    scroller.current?.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  return (
    <section id="results" className="bg-paper py-24 lg:py-32">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="eyebrow">Real people, real results</span>
            <h2 className="display mt-5 max-w-xl text-[clamp(2.1rem,4.2vw,3.4rem)] text-ink">
              The proof is in the{" "}
              <span className="ital text-jade">living.</span>
            </h2>
          </Reveal>
          <div className="flex gap-3">
            <button
              aria-label="Previous"
              onClick={() => scroll(-1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-mist text-ink transition hover:border-brass hover:text-brass-deep"
            >
              <ArrowRight className="h-4 w-4 rotate-180" />
            </button>
            <button
              aria-label="Next"
              onClick={() => scroll(1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-mist text-ink transition hover:border-brass hover:text-brass-deep"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scroller}
        className="no-bar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 pb-4 md:px-10"
      >
        {results.map((r) => (
          <article
            key={r.name}
            className="w-[300px] shrink-0 snap-start overflow-hidden rounded-[1.6rem] border border-mist bg-white sm:w-[360px]"
          >
            <div className="relative h-56 overflow-hidden bg-porcelain">
              <img
                src={r.img}
                alt={r.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-abyss/80 px-3 py-1 text-[0.66rem] uppercase tracking-widest text-brass-bright backdrop-blur">
                {r.protocol}
              </span>
            </div>
            <div className="p-7">
              <div className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 text-brass" />
                ))}
              </div>
              <p className="mt-4 font-display text-3xl text-ink">{r.metric}</p>
              <p className="text-sm text-brass-deep">{r.sub}</p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
                &ldquo;{r.quote}&rdquo;
              </p>
              <p className="mt-5 text-sm font-medium text-ink">
                {r.name}{" "}
                <span className="font-normal text-ink-soft">· age {r.age}</span>
              </p>
            </div>
          </article>
        ))}
        <div className="w-2 shrink-0 md:w-6" aria-hidden />
      </div>

      <div className="wrap">
        <p className="mt-6 text-xs text-ink-soft/70">
          Individual experiences vary. Results are illustrative and personalized
          to each patient.
        </p>
      </div>
    </section>
  );
}
