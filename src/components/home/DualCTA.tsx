import Link from "next/link";
import { Reveal } from "@/components/ui/Motion";
import { ArrowRight, Chat, Phone } from "@/components/ui/Icons";

export default function DualCTA() {
  return (
    <section id="consult" className="relative overflow-hidden bg-paper py-24 lg:py-32">
      <img
        src="/images/botanical-1.jpg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/2 h-[120%] w-auto -translate-y-1/2 opacity-[0.07]"
      />
      <div className="wrap wrap-tight relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow centered mx-auto w-fit justify-center">
              No pressure, ever
            </span>
            <h2 className="display mt-5 text-[clamp(2.2rem,4.6vw,3.6rem)] text-ink">
              Get guidance before you{" "}
              <span className="ital text-jade">decide.</span>
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft">
              Talk to a specialist or ask anything you like — there&rsquo;s no
              obligation until a physician confirms a protocol is right for you.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col rounded-[1.75rem] bg-forest p-9 text-haze">
              <span className="flex h-13 w-13 items-center justify-center rounded-full bg-white/8 p-3.5 text-brass-bright">
                <Phone className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl text-ivorytext">
                Speak with a specialist
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-haze/80">
                Book a complimentary 15-minute discovery call. We&rsquo;ll listen
                to your goals and talk through whether Aevia is a fit — no script,
                no sales pressure.
              </p>
              <Link href="#" className="btn btn-brass mt-7 w-fit group">
                Book your free call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-[1.75rem] border border-mist bg-white p-9">
              <span className="flex h-13 w-13 items-center justify-center rounded-full bg-porcelain p-3.5 text-jade">
                <Chat className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl text-ink">
                Get answers instantly
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-ink-soft">
                Ask the Aevia assistant about protocols, pricing, safety, or what
                to expect. Available any time, with a human on call when you want
                one.
              </p>
              <Link href="#" className="btn btn-forest mt-7 w-fit group">
                Chat with Aevia
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
