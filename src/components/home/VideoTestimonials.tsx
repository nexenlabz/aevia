import { Reveal } from "@/components/ui/Motion";
import { Play } from "@/components/ui/Icons";

type Clip = { img: string; name: string; caption: string; className?: string };

const clips: Clip[] = [
  {
    img: "/images/spa-1.jpg",
    name: "Sarah, 46",
    caption: "From burnt-out to balanced",
    className: "md:col-span-2 md:row-span-2",
  },
  { img: "/images/testimonial-5.jpg", name: "Lena, 52", caption: "On NAD+ for a year" },
  { img: "/images/path-vitality.jpg", name: "Marcus, 51", caption: "31 lbs, and counting" },
  { img: "/images/path-balance.jpg", name: "Priya, 44", caption: "Sleep, finally" },
  { img: "/images/testimonial-6.jpg", name: "Andre, 53", caption: "Training like it's 2014" },
  { img: "/images/spa-2.jpg", name: "Dana, 47", caption: "Her energy came back" },
];

function VideoCard({ clip }: { clip: Clip }) {
  return (
    <button
      className={`group relative overflow-hidden rounded-[1.5rem] ${clip.className ?? "aspect-[4/3] md:aspect-auto"}`}
    >
      <img
        src={clip.img}
        alt={clip.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-abyss/80 via-abyss/10 to-transparent" />
      <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:bg-brass group-hover:text-abyss">
        <Play className="ml-0.5 h-5 w-5" />
      </span>
      <div className="absolute inset-x-5 bottom-5 text-left">
        <p className="font-display text-lg text-ivorytext">{clip.name}</p>
        <p className="text-xs text-haze/85">{clip.caption}</p>
      </div>
    </button>
  );
}

export default function VideoTestimonials() {
  return (
    <section className="bg-porcelain py-24 lg:py-32">
      <div className="wrap">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">In their words</span>
            <h2 className="display mt-5 text-[clamp(2.1rem,4.2vw,3.4rem)] text-ink">
              Hear directly from patients.
            </h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-ink-soft">
              Short stories from people who chose physician-guided care — and
              found their way back to themselves.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid gap-4 md:auto-rows-[210px] md:grid-cols-3">
            {clips.map((c) => (
              <VideoCard key={c.name} clip={c} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
