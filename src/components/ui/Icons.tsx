import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export const ArrowRight = (p: P) => (
  <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowUpRight = (p: P) => (
  <svg {...base} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const Check = (p: P) => (
  <svg {...base} {...p}><path d="m20 6-11 11-5-5" /></svg>
);
export const Plus = (p: P) => (
  <svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>
);
export const Minus = (p: P) => (
  <svg {...base} {...p}><path d="M5 12h14" /></svg>
);
export const Star = (p: P) => (
  <svg {...base} fill="currentColor" stroke="none" viewBox="0 0 24 24" {...p}>
    <path d="M12 2.5l2.9 6.05 6.6.78-4.9 4.5 1.3 6.52L12 17.7 6.1 20.85l1.3-6.52-4.9-4.5 6.6-.78z" />
  </svg>
);
export const Leaf = (p: P) => (
  <svg {...base} {...p}><path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 12-4 16-9 16Z" /><path d="M11 20c0-6 2-10 7-12" /></svg>
);
export const Shield = (p: P) => (
  <svg {...base} {...p}><path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6z" /><path d="m9 12 2 2 4-4" /></svg>
);
export const Truck = (p: P) => (
  <svg {...base} {...p}><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="1.6" /><circle cx="17" cy="18" r="1.6" /></svg>
);
export const Lock = (p: P) => (
  <svg {...base} {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
);
export const Chat = (p: P) => (
  <svg {...base} {...p}><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10h8M8 13h5" /></svg>
);
export const Phone = (p: P) => (
  <svg {...base} {...p}><path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
);
export const Play = (p: P) => (
  <svg {...base} fill="currentColor" stroke="none" viewBox="0 0 24 24" {...p}><path d="M8 5v14l11-7z" /></svg>
);
export const Quote = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M10 7H6a3 3 0 0 0-3 3v7h7v-7H6c0-1.7 1.3-3 3-3zM21 7h-4a3 3 0 0 0-3 3v7h7v-7h-4c0-1.7 1.3-3 3-3z" /></svg>
);
export const Menu = (p: P) => (
  <svg {...base} {...p}><path d="M3 7h18M3 12h18M3 17h18" /></svg>
);
export const Close = (p: P) => (
  <svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Cart = (p: P) => (
  <svg {...base} {...p}><path d="M4 5h2l2 11h9l2-7H7" /><circle cx="9" cy="20" r="1.4" /><circle cx="17" cy="20" r="1.4" /></svg>
);
export const Vial = (p: P) => (
  <svg {...base} {...p}><path d="M9 3h6M10 3v7l-3 7a3 3 0 0 0 3 4h4a3 3 0 0 0 3-4l-3-7V3" /><path d="M8 14h8" /></svg>
);
export const Microscope = (p: P) => (
  <svg {...base} {...p}><path d="M6 18h12M9 18a6 6 0 0 0 8-8" /><path d="m9 4 4 2-3 5-4-2z" /><path d="M7 13h3" /></svg>
);
export const Sun = (p: P) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" /></svg>
);
export const Moon = (p: P) => (
  <svg {...base} {...p}><path d="M21 13A8.5 8.5 0 1 1 11 3a6.5 6.5 0 0 0 10 10Z" /></svg>
);
export const Heart = (p: P) => (
  <svg {...base} {...p}><path d="M12 20s-7-4.5-7-9.5A3.5 3.5 0 0 1 12 7a3.5 3.5 0 0 1 7 3.5C19 15.5 12 20 12 20Z" /></svg>
);
export const Sparkle = (p: P) => (
  <svg {...base} {...p}><path d="M12 3v6M12 15v6M3 12h6M15 12h6" /><path d="M12 9a3 3 0 0 0 3 3 3 3 0 0 0-3 3 3 3 0 0 0-3-3 3 3 0 0 0 3-3Z" /></svg>
);
