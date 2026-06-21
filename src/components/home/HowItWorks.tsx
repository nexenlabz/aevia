import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { ArrowRight } from "@/components/ui/Icons";

const steps = [
  {
    n: "01",
    title: "Choose your path",
    body: "Tell us what matters most — weight, energy, recovery, or hormones. It takes about two minutes.",
  },
  {
    n: "02",
    title: "Free discovery call",
    body: "A complimentary 15-minute consult with a specialist. No pressure, no obligation.",
  },
  {
    n: "03",
    title: "Secure medical intake",
    body: "Complete a confidential, HIPAA-protected intake. A physician reviews it within 48 hours.",
  },
  {
    n: "04",
    title: "Fulfillment & support",
    body: "A U.S. pharmacy ships your protocol free. Your care team stays with you, every step.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-porcelain py-24 lg:py-32">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="eyebrow">How it works</span>
            <h2 className="display mt-5 max-w-xl text-[clamp(2.1rem,4.2vw,3.4rem)] text-ink">
              Doctor-guided care, made{" "}
              <span className="ital text-jade">simple.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/#consult" className="btn btn-forest">
              Start your assessment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-brass/40 to-transparent lg:block" />
          <Stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <StaggerItem key={s.n} className="relative">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-brass/40 bg-paper font-display text-xl text-brass-deep">
                  {s.n}
                </span>
                <h3 className="mt-6 font-display text-2xl text-ink">{s.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                  {s.body}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
