import { Mark } from "@/components/layout/Logo";

const items = [
  "Physician-formulated",
  "Third-party tested",
  "U.S.-licensed pharmacies",
  "HIPAA secure",
  "9,200+ patients guided",
  "HSA / FSA eligible",
  "Free 2-day shipping",
  "Transparent pricing",
];

export default function TrustBar() {
  const row = [...items, ...items];
  return (
    <section className="marquee overflow-hidden border-y border-white/8 bg-pine py-5">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i} className="flex items-center">
            <span className="px-7 text-sm uppercase tracking-[0.18em] text-haze/80">
              {t}
            </span>
            <Mark className="h-3.5 w-3.5 opacity-70" />
          </span>
        ))}
      </div>
    </section>
  );
}
