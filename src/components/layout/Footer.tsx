import Link from "next/link";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import { footerNav, site, social } from "@/lib/site";
import { ArrowUpRight } from "@/components/ui/Icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-abyss text-haze">
      <div className="glow-brass pointer-events-none absolute inset-x-0 top-0 h-px opacity-60" />
      <div className="wrap py-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_2fr]">
          {/* Brand + newsletter */}
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-sm font-display text-2xl leading-snug text-ivorytext">
              The science of living well, <span className="ital text-brass">longer.</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muteddark">
              Physician-guided longevity — personalized protocols, formulated by
              doctors and dispensed by U.S. pharmacies.
            </p>

            <NewsletterForm />
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((col) => (
              <div key={col.title}>
                <h4 className="eyebrow on-dark">{col.title}</h4>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-muteddark transition-colors hover:text-brass"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="my-12 h-px w-full bg-white/8" />

        {/* Bottom bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-xs text-muteddark">
            © 2026 {site.name}. A design concept — not a medical provider; no
            products are sold. Illustrative only; not evaluated by the FDA.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {social.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                className="text-xs uppercase tracking-widest text-muteddark transition hover:text-haze"
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>

        {/* NexenLabz credit — the portfolio signature */}
        <Link
          href="https://nexenlabz.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 flex items-center justify-center gap-2 rounded-2xl border border-white/8 bg-white/[0.03] py-4 text-center transition hover:border-brass/40 hover:bg-white/[0.05]"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-muteddark transition group-hover:text-haze">
            Designed &amp; built by
          </span>
          <span className="text-sm font-medium tracking-wide text-brass">NexenLabz</span>
          <ArrowUpRight className="h-4 w-4 text-brass transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </footer>
  );
}
