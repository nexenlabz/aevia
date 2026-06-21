"use client";

import { useState } from "react";

export default function PdpGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="lg:sticky lg:top-28">
      <div className="overflow-hidden rounded-[1.75rem] border border-mist bg-porcelain">
        <img
          key={active}
          src={images[active]}
          alt={`${name} — view ${active + 1}`}
          className="aspect-[4/5] w-full object-cover transition-opacity duration-500"
        />
      </div>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {images.map((img, i) => (
          <button
            key={img + i}
            onClick={() => setActive(i)}
            aria-label={`View ${i + 1}`}
            className={`overflow-hidden rounded-xl border transition ${
              active === i
                ? "border-brass ring-1 ring-brass"
                : "border-mist hover:border-brass/50"
            }`}
          >
            <img
              src={img}
              alt=""
              className="aspect-square w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
