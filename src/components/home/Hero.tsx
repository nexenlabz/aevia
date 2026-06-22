"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "@/components/ui/Icons";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
});

const stats = [
  { n: "9,200+", l: "patients guided" },
  { n: "4.9★", l: "average rating" },
  { n: "48h", l: "physician review" },
];

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-abyss">
      {/* Cinematic image — full-bleed on mobile, right panel on desktop */}
      <div className="absolute inset-0 lg:left-[52%]">
        <motion.img
          src="/images/hero.jpg"
          alt="A patient living well — radiant and assured"
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
          className="h-full w-full object-cover object-center"
        />
        {/* legibility scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/75 to-abyss/45 lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-abyss via-abyss/35 to-transparent lg:block" />
        <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-abyss/55 to-transparent lg:block" />
      </div>

      {/* ambient */}
      <div className="glow-brass pointer-events-none absolute -left-20 top-0 h-[70vh] w-[60vw] opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-[40%] top-[12%] hidden h-[460px] w-[460px] rounded-full border border-brass/12 [animation:spin-slow_70s_linear_infinite] lg:block"
      />

      {/* Content */}
      <div className="wrap relative flex min-h-[100svh] flex-col justify-center pb-20 pt-36 lg:pt-28">
        <div className="max-w-2xl">
          <motion.span {...rise(0.05)} className="eyebrow on-dark">
            Physician-guided longevity
          </motion.span>

          <motion.h1
            {...rise(0.12)}
            className="display mt-7 text-[clamp(3.4rem,8.5vw,6.5rem)] text-ivorytext"
          >
            Grow older.
            <br />
            <span className="ital text-brass">Not old.</span>
          </motion.h1>

          <motion.p
            {...rise(0.26)}
            className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-haze/85"
          >
            Physician-formulated peptide &amp; metabolic protocols, personalized
            to your biology — and delivered to your door.
          </motion.p>

          <motion.div {...rise(0.36)} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/#pathways" className="btn btn-brass group">
              Find your protocol
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link href="/#consult" className="link-arrow on-dark text-[0.95rem]">
              Talk to a physician first
            </Link>
          </motion.div>

          {/* Stat strip */}
          <motion.div
            {...rise(0.48)}
            className="mt-12 flex max-w-md items-center gap-5 border-t border-white/10 pt-7 sm:gap-7"
          >
            {stats.map((s, i) => (
              <div key={s.l} className="flex items-center gap-5 sm:gap-7">
                {i > 0 && <span className="h-9 w-px bg-white/12" />}
                <div>
                  <p className="font-display text-2xl leading-none text-brass">{s.n}</p>
                  <p className="mt-1.5 text-[0.72rem] uppercase tracking-wider text-muteddark">
                    {s.l}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating protocol card (desktop, over the seam) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
        className="absolute bottom-[12%] left-[54%] z-10 hidden w-60 rounded-2xl border border-white/10 bg-paper/95 p-3 shadow-2xl backdrop-blur [animation:floaty_9s_ease-in-out_infinite] xl:block"
      >
        <Link href="/products/renew-glp1" className="flex items-center gap-3">
          <img
            src="/images/product-1.jpg"
            alt="Renew protocol"
            className="h-14 w-14 rounded-xl object-cover"
          />
          <div>
            <p className="text-[0.66rem] uppercase tracking-widest text-brass-deep">
              Most chosen
            </p>
            <p className="font-display text-lg leading-tight text-ink">Renew</p>
            <p className="text-xs text-ink-soft">GLP-1 · from $329/mo</p>
          </div>
        </Link>
      </motion.div>

      {/* Floating rating chip (desktop) */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.85 }}
        className="absolute right-[6%] top-[20%] z-10 hidden items-center gap-3 rounded-2xl border border-white/10 bg-pine/70 px-4 py-3 backdrop-blur-md [animation:floaty_7s_ease-in-out_infinite] xl:flex"
      >
        <div className="flex">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-3.5 w-3.5 text-brass" />
          ))}
        </div>
        <p className="text-xs text-ivorytext">Trusted by thousands</p>
      </motion.div>

      {/* scroll cue */}
      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-[0.62rem] uppercase tracking-[0.3em] text-muteddark">Scroll</span>
        <span className="h-9 w-px bg-gradient-to-b from-brass to-transparent" />
      </div>
    </section>
  );
}
