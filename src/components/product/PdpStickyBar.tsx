"use client";

import type { Product } from "@/lib/products";

export default function PdpStickyBar({ product }: { product: Product }) {
  const scrollToBuy = () => {
    const lenis = (window as unknown as { lenis?: { scrollTo: (t: string, o?: object) => void } }).lenis;
    if (lenis) lenis.scrollTo("#buy", { offset: -100 });
    else document.querySelector("#buy")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-mist bg-paper/95 px-5 py-3 backdrop-blur-lg lg:hidden">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-display text-lg leading-none text-ink">{product.name}</p>
          <p className="mt-1 text-xs text-ink-soft">
            from ${product.price} {product.cadence}
          </p>
        </div>
        <button onClick={scrollToBuy} className="btn btn-brass !py-3">
          Choose format
        </button>
      </div>
    </div>
  );
}
