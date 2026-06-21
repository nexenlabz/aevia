import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products, relatedProducts } from "@/lib/products";
import PdpGallery from "@/components/product/PdpGallery";
import PdpBuyBox from "@/components/product/PdpBuyBox";
import PdpStickyBar from "@/components/product/PdpStickyBar";
import Accordion from "@/components/product/Accordion";
import ComparisonTable from "@/components/product/ComparisonTable";
import Reviews from "@/components/product/Reviews";
import ProductCard from "@/components/product/ProductCard";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { ArrowRight, Check } from "@/components/ui/Icons";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Protocol not found" };
  return {
    title: `${product.name} — ${product.line}`,
    description: product.blurb,
    openGraph: { title: `${product.name} · Aevia`, description: product.blurb },
  };
}

const orderSteps = [
  {
    n: "01",
    title: "Begin & complete intake",
    body: "Choose your format and complete a confidential medical intake online — about ten minutes.",
  },
  {
    n: "02",
    title: "Physician prescribes",
    body: "A licensed provider reviews your intake within 48 hours and tailors your protocol.",
  },
  {
    n: "03",
    title: "Receive & begin",
    body: "A U.S. pharmacy ships your kit free, with a dosing guide and your care team on call.",
  },
];

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = relatedProducts(slug, 3);

  return (
    <>
      {/* Top / gallery + buy */}
      <section id="buy" className="bg-paper pb-20 pt-[120px] lg:pt-[140px]">
        <div className="wrap">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-ink-soft">
            <Link href="/" className="transition hover:text-brass-deep">Home</Link>
            <span>/</span>
            <Link href="/shop" className="transition hover:text-brass-deep">Protocols</Link>
            <span>/</span>
            <span className="text-ink">{product.name}</span>
          </nav>

          <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <PdpGallery images={product.gallery} name={product.name} />
            <PdpBuyBox product={product} />
          </div>
        </div>
      </section>

      {/* Benefits band */}
      <section className="relative overflow-hidden bg-forest py-20 text-haze lg:py-28">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <span className="eyebrow on-dark">What you can expect</span>
            <h2 className="display mt-5 max-w-md text-[clamp(1.9rem,4vw,3rem)] text-ivorytext">
              Clinically supported benefits.
            </h2>
            <ul className="mt-9 space-y-4">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 border-b border-white/10 pb-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brass text-abyss">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[1.02rem] leading-relaxed text-haze/90">{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[2rem] border border-white/10">
              <img
                src={product.gallery[3] ?? product.image}
                alt={`${product.name} ritual`}
                className="aspect-[4/3] w-full object-cover lg:aspect-[5/6]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* The science */}
      <section className="bg-paper py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">The science</span>
              <h2 className="display mt-5 text-[clamp(1.9rem,4vw,3rem)] text-ink">
                How {product.name} works.
              </h2>
              <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-mist">
                <img
                  src={product.gallery[2] ?? "/images/botanical-1.jpg"}
                  alt=""
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div className="space-y-8">
            {product.science.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="border-t border-mist pt-7">
                  <span className="font-display text-3xl text-brass/70">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-2xl text-ink">{s.title}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-ink-soft">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}

            <Reveal>
              <div className="rounded-[1.5rem] bg-porcelain p-7">
                <h3 className="eyebrow">In your kit</h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {product.included.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-sm text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-jade" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-ink-soft">
                  <span className="font-medium text-ink">Dosing.</span> {product.dosing}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Order steps */}
      <section className="bg-porcelain py-20 lg:py-28">
        <div className="wrap">
          <Reveal>
            <div className="max-w-xl">
              <span className="eyebrow">Getting started</span>
              <h2 className="display mt-5 text-[clamp(1.9rem,4vw,3rem)] text-ink">
                From here to your first kit.
              </h2>
            </div>
          </Reveal>
          <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
            {orderSteps.map((s) => (
              <StaggerItem key={s.n}>
                <span className="font-display text-4xl text-brass/70">{s.n}</span>
                <h3 className="mt-5 font-display text-2xl text-ink">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{s.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <ComparisonTable name={product.name} />
      <Reviews product={product} />

      {/* FAQ */}
      <section className="bg-porcelain py-20 lg:py-28">
        <div className="wrap wrap-tight">
          <Reveal>
            <span className="eyebrow">Questions</span>
            <h2 className="display mt-5 text-[clamp(1.9rem,4vw,3rem)] text-ink">
              {product.name} — answered.
            </h2>
          </Reveal>
          <div className="mt-10">
            <Accordion items={product.faqs} />
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-paper py-20 lg:py-28">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <Reveal>
              <span className="eyebrow">Pairs well with</span>
              <h2 className="display mt-5 text-[clamp(1.9rem,4vw,3rem)] text-ink">
                Complete your protocol.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/shop" className="link-arrow hidden sm:inline-flex">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <StaggerItem key={p.slug}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <PdpStickyBar product={product} />
    </>
  );
}
