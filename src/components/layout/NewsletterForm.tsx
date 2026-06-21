"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [done, setDone] = useState(false);

  return (
    <form
      className="mt-8 max-w-sm"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label className="eyebrow on-dark">Join the practice letter</label>
      {done ? (
        <p className="mt-3 rounded-full border border-brass/30 bg-white/5 px-5 py-3 text-sm text-haze">
          Thank you — you&rsquo;re on the list.
        </p>
      ) : (
        <div className="mt-3 flex items-center gap-2 rounded-full border border-white/12 bg-white/5 p-1.5 pl-5">
          <input
            type="email"
            required
            placeholder="you@email.com"
            aria-label="Email address"
            className="w-full bg-transparent text-sm text-ivorytext placeholder:text-muteddark focus:outline-none"
          />
          <button className="btn btn-brass !px-5 !py-2.5 !text-[0.82rem]" type="submit">
            Subscribe
          </button>
        </div>
      )}
    </form>
  );
}
