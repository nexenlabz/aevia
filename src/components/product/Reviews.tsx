import type { Product } from "@/lib/products";
import { Reveal } from "@/components/ui/Motion";
import { Check, Star } from "@/components/ui/Icons";

const reviews = [
  {
    name: "Sheri C.",
    date: "2 weeks ago",
    title: "Genuinely life-changing",
    body: "Lost over 40 lbs and I'm maintaining it. My blood pressure dropped, my joints stopped aching, and the support team actually responds. I've never had care like this.",
  },
  {
    name: "Marcus T.",
    date: "1 month ago",
    title: "It quieted the noise",
    body: "After 50, nothing worked. The cravings just... stopped. For the first time in years I'm not fighting my own body to stay on track.",
  },
  {
    name: "Dana R.",
    date: "1 month ago",
    title: "Energy I forgot I had",
    body: "Two months in and the afternoon crash is gone. My provider adjusted my dose twice to get it right. Felt heard the whole way.",
  },
  {
    name: "Anonymous",
    date: "2 months ago",
    title: "Simple and honest",
    body: "Transparent pricing, no surprises, and easy to use. They told me what to realistically expect — and it's tracking exactly that.",
  },
];

const breakdown = [
  { stars: 5, pct: 92 },
  { stars: 4, pct: 6 },
  { stars: 3, pct: 2 },
  { stars: 2, pct: 0 },
  { stars: 1, pct: 0 },
];

export default function Reviews({ product }: { product: Product }) {
  return (
    <section id="reviews" className="bg-paper py-20 lg:py-28">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Summary */}
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">Patient reviews</span>
              <div className="mt-5 flex items-end gap-4">
                <span className="font-display text-6xl text-ink">{product.rating}</span>
                <div className="pb-2">
                  <div className="flex">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-4 w-4 text-brass" />
                    ))}
                  </div>
                  <p className="mt-1 text-sm text-ink-soft">
                    {product.reviews} verified reviews
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                {breakdown.map((b) => (
                  <div key={b.stars} className="flex items-center gap-3">
                    <span className="w-3 text-xs text-ink-soft">{b.stars}</span>
                    <Star className="h-3 w-3 text-brass" />
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-mist">
                      <span
                        className="block h-full rounded-full bg-brass"
                        style={{ width: `${b.pct}%` }}
                      />
                    </span>
                    <span className="w-9 text-right text-xs text-ink-soft">
                      {b.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* List */}
          <div className="grid gap-5 sm:grid-cols-2">
            {reviews.map((r, i) => (
              <Reveal key={r.name + i} delay={i * 0.06}>
                <article className="flex h-full flex-col rounded-[1.5rem] border border-mist bg-white p-6">
                  <div className="flex">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5 text-brass" />
                    ))}
                  </div>
                  <h3 className="mt-3 font-display text-lg text-ink">{r.title}</h3>
                  <p className="mt-2 flex-1 text-[0.92rem] leading-relaxed text-ink-soft">
                    &ldquo;{r.body}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs">
                    <span className="font-medium text-ink">{r.name}</span>
                    <span className="flex items-center gap-1 text-jade">
                      <Check className="h-3.5 w-3.5" /> Verified
                    </span>
                  </div>
                  <span className="mt-1 text-xs text-ink-soft/60">{r.date}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
