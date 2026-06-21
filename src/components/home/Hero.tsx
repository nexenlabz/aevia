"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Star } from "@/components/ui/Icons";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
});

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-abyss pb-16 pt-36 lg:pt-32">
      {/* ambient layers */}
      <div className="glow-brass pointer-events-none absolute inset-x-0 -top-10 h-[65vh] opacity-70" />
      <img
        src="/images/botanical-2.jpg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -left-48 bottom-[-10%] h-[85%] w-auto opacity-[0.12] mix-blend-screen blur-[2px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-12%] top-[8%] h-[420px] w-[420px] rounded-full border border-brass/15 [animation:spin-slow_60s_linear_infinite]"
      />

      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div className="max-w-xl">
          <motion.span {...rise(0.05)} className="eyebrow on-dark">
            Physician-guided longevity
          </motion.span>

          <motion.h1
            {...rise(0.12)}
            className="display mt-6 text-[clamp(2.9rem,7vw,5.2rem)] text-ivorytext"
          >
            The science of
            <br />
            living well,{" "}
            <span className="ital text-brass">longer.</span>
          </motion.h1>

          <motion.p
            {...rise(0.22)}
            className="mt-7 max-w-md text-pretty text-lg leading-relaxed text-haze/85"
          >
            Personalized peptide & metabolic protocols — formulated by
            physicians, dispensed by U.S. pharmacies, and delivered to your
            door.
          </motion.p>

          <motion.div {...rise(0.32)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/#pathways" className="btn btn-brass group">
              Begin your assessment
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link href="/shop" className="btn btn-ghost text-haze">
              Explore protocols
            </Link>
          </motion.div>

          <motion.div {...rise(0.42)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            {["Physician-formulated", "Third-party tested", "Free 15-min consult"].map(
              (t) => (
                <span key={t} className="flex items-center gap-2 text-sm text-haze/70">
                  <Check className="h-4 w-4 text-brass" />
                  {t}
                </span>
              ),
            )}
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[460px]"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
            <img
              src="/images/hero.jpg"
              alt="A patient living well — calm, radiant, in natural light"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-abyss/55 via-transparent to-transparent" />
          </div>

          {/* floating rating pill */}
          <div className="absolute -left-5 top-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-pine/80 px-4 py-3 backdrop-blur-md [animation:floaty_7s_ease-in-out_infinite]">
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3.5 w-3.5 text-brass" />
              ))}
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-ivorytext">4.9 / 5</p>
              <p className="text-[0.7rem] text-muteddark">9,200+ patients</p>
            </div>
          </div>

          {/* floating protocol card */}
          <div className="absolute -bottom-6 -right-4 w-56 rounded-2xl border border-white/10 bg-paper p-3 shadow-2xl [animation:floaty_9s_ease-in-out_infinite]">
            <div className="flex items-center gap-3">
              <img
                src="/images/product-1.jpg"
                alt="Renew protocol"
                className="h-14 w-14 rounded-xl object-cover"
              />
              <div>
                <p className="text-[0.7rem] uppercase tracking-widest text-brass-deep">
                  Most chosen
                </p>
                <p className="font-display text-lg leading-tight text-ink">Renew</p>
                <p className="text-xs text-ink-soft">GLP-1 · from $329/mo</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-[0.65rem] uppercase tracking-[0.3em] text-muteddark">
          Scroll
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-brass to-transparent" />
      </div>
    </section>
  );
}
