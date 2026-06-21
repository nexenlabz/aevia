import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "@/components/product/ProductCard";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { ArrowRight } from "@/components/ui/Icons";

const featured = ["renew-glp1", "vital-nad", "elevate-gh"];

export default function Protocols() {
  const list = featured
    .map((s) => products.find((p) => p.slug === s)!)
    .filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-pine py-24 lg:py-32">
      <div className="glow-brass pointer-events-none absolute inset-x-0 top-0 h-64 opacity-50" />
      <div className="wrap relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="eyebrow on-dark">Signature protocols</span>
            <h2 className="display mt-5 max-w-xl text-[clamp(2.1rem,4.2vw,3.4rem)] text-ivorytext">
              Medicine, made personal.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/shop" className="link-arrow on-dark">
              View all protocols
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {list.map((p) => (
            <StaggerItem key={p.slug}>
              <ProductCard product={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
