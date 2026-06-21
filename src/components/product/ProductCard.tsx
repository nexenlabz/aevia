import Link from "next/link";
import type { Product } from "@/lib/products";
import { ArrowRight, Star } from "@/components/ui/Icons";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-[1.6rem] border border-mist bg-white transition-all duration-500 hover:-translate-y-1 hover:border-brass/40 hover:shadow-[0_30px_60px_-30px_rgba(11,42,34,0.4)]"
    >
      <div className="relative aspect-[5/4] overflow-hidden bg-porcelain">
        <img
          src={product.image}
          alt={`${product.name} — ${product.line}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-forest px-3 py-1 text-[0.66rem] uppercase tracking-[0.18em] text-brass-bright">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.68rem] uppercase tracking-[0.2em] text-brass-deep">
          {product.category}
        </p>
        <div className="mt-2 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl text-ink">{product.name}</h3>
          <span className="flex items-center gap-1 text-xs text-ink-soft">
            <Star className="h-3.5 w-3.5 text-brass" />
            {product.rating}
          </span>
        </div>
        <p className="mt-1 text-sm text-ink-soft">{product.line}</p>
        <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-ink-soft/90">
          {product.blurb}
        </p>

        <div className="mt-6 flex items-center justify-between">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-2xl text-ink">${product.price}</span>
            <span className="text-xs text-ink-soft">/mo</span>
            {product.compareAt && (
              <s className="text-xs text-ink-soft/60">${product.compareAt}</s>
            )}
          </p>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-brass-bright transition-colors duration-500 group-hover:bg-brass group-hover:text-abyss">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
