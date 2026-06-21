import type { Metadata } from "next";
import Link from "next/link";
import { products, pathways } from "@/lib/products";
import ProductCard from "@/components/product/ProductCard";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { ArrowRight } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Protocols — Physician-guided longevity",
  description:
    "Explore Aevia's physician-formulated protocols for weight, energy, recovery, and hormone balance.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ path?: string }>;
}) {
  const { path } = await searchParams;
  const active = pathways.find((p) => p.key === path)?.key;
  const list = active ? products.filter((p) => p.pathway === active) : products;

  return (
    <>
      {/* Header band */}
      <section className="relative overflow-hidden bg-abyss pb-16 pt-[150px] text-haze lg:pt-[180px]">
        <div className="glow-brass pointer-events-none absolute inset-x-0 top-0 h-72 opacity-60" />
        <img
          src="/images/botanical-1.jpg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute -right-32 top-10 h-[80%] w-auto opacity-[0.10] mix-blend-screen blur-[2px]"
        />
        <div className="wrap relative">
          <Reveal>
            <span className="eyebrow on-dark">The protocols</span>
            <h1 className="display mt-5 max-w-2xl text-[clamp(2.4rem,5.5vw,4rem)] text-ivorytext">
              Medicine, personalized to your{" "}
              <span className="ital text-brass">biology.</span>
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-haze/80">
              Every protocol is physician-formulated, third-party tested, and
              dispensed by U.S. pharmacies. Choose a path — a doctor confirms
              what&rsquo;s right for you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter + grid */}
      <section className="bg-paper py-16 lg:py-20">
        <div className="wrap">
          {/* Filter chips */}
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/shop"
              className={`rounded-full border px-5 py-2.5 text-sm transition ${
                !active
                  ? "border-forest bg-forest text-ivorytext"
                  : "border-mist text-ink-soft hover:border-brass/50"
              }`}
            >
              All protocols
            </Link>
            {pathways.map((p) => (
              <Link
                key={p.key}
                href={`/shop?path=${p.key}`}
                className={`rounded-full border px-5 py-2.5 text-sm transition ${
                  active === p.key
                    ? "border-forest bg-forest text-ivorytext"
                    : "border-mist text-ink-soft hover:border-brass/50"
                }`}
              >
                {p.title}
              </Link>
            ))}
          </div>

          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <StaggerItem key={p.slug}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Consult CTA */}
      <section className="bg-porcelain py-20 lg:py-24">
        <div className="wrap wrap-tight">
          <div className="overflow-hidden rounded-[1.75rem] bg-forest px-8 py-12 text-center text-haze md:px-16 md:py-16">
            <span className="eyebrow on-dark centered mx-auto w-fit justify-center">
              Not sure where to start?
            </span>
            <h2 className="display mx-auto mt-5 max-w-xl text-[clamp(1.8rem,3.6vw,2.8rem)] text-ivorytext">
              Let a physician point the way.
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-haze/80">
              Book a complimentary 15-minute discovery call — no pressure, no
              obligation, just guidance.
            </p>
            <Link href="/#consult" className="btn btn-brass mt-8 group">
              Book your free consult
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
