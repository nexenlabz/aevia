import Link from "next/link";
import { Mark } from "@/components/layout/Logo";
import { ArrowRight } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-abyss px-6 text-center text-haze">
      <div className="glow-brass pointer-events-none absolute inset-x-0 top-0 h-80 opacity-60" />
      <Mark className="relative h-12 w-12 text-brass" />
      <p className="eyebrow on-dark centered mt-8 justify-center">Page not found</p>
      <h1 className="display relative mt-6 text-[clamp(3rem,9vw,6rem)] text-ivorytext">
        This page <span className="ital text-brass">wandered off.</span>
      </h1>
      <p className="relative mt-5 max-w-md text-haze/80">
        The protocol you&rsquo;re looking for may have moved. Let&rsquo;s get you
        back to something restorative.
      </p>
      <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="btn btn-brass group">
          Back home
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <Link href="/shop" className="btn btn-ghost text-haze">
          Explore protocols
        </Link>
      </div>
    </section>
  );
}
