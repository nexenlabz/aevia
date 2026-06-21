import Link from "next/link";

export function Mark({
  className = "",
  color = "var(--color-brass)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 44 44"
      className={className}
      aria-hidden="true"
      style={{ color }}
    >
      <circle
        cx="22"
        cy="22"
        r="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.5"
      />
      <path d="M22 34V19.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M22 24.5C16 22.5 13.4 17.5 14.4 12.6C19 13.7 22 18.4 22 24.5Z"
        fill="currentColor"
      />
      <path
        d="M22 24.5C28 22.5 30.6 17.5 29.6 12.6C25 13.7 22 18.4 22 24.5Z"
        fill="currentColor"
        opacity="0.78"
      />
      <circle cx="22" cy="35.4" r="1.5" fill="currentColor" />
    </svg>
  );
}

export default function Logo({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const word = tone === "light" ? "var(--color-ivorytext)" : "var(--color-ink)";
  const mark = tone === "light" ? "var(--color-brass)" : "var(--color-brass-deep)";
  return (
    <Link
      href="/"
      aria-label="Aevia — home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <Mark className="h-8 w-8 transition-transform duration-500 group-hover:rotate-[8deg]" color={mark} />
      <span
        className="font-display text-[1.55rem] leading-none"
        style={{ color: word, letterSpacing: "0.2em", paddingLeft: "0.06em" }}
      >
        AEVIA
      </span>
    </Link>
  );
}
