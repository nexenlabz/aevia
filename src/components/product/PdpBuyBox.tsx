"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { Check, Minus, Plus, Star, Truck, Lock, Shield } from "@/components/ui/Icons";

const pay = ["VISA", "MASTERCARD", "AMEX", "APPLE PAY", "PAYPAL", "HSA / FSA"];

export default function PdpBuyBox({ product }: { product: Product }) {
  const [variant, setVariant] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const v = product.variants[variant];
  const price = v.price;
  const save = product.compareAt ? product.compareAt - price : 0;

  return (
    <div>
      {product.badge && (
        <span className="inline-block rounded-full bg-forest px-3 py-1 text-[0.66rem] uppercase tracking-[0.18em] text-brass-bright">
          {product.badge}
        </span>
      )}
      <p className="mt-4 text-[0.72rem] uppercase tracking-[0.2em] text-brass-deep">
        {product.category}
      </p>
      <h1 className="display mt-2 text-[clamp(2.3rem,5vw,3.4rem)] text-ink">
        {product.name}
      </h1>
      <p className="mt-1 text-lg text-ink-soft">{product.line}</p>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-4 w-4 text-brass" />
          ))}
        </div>
        <span className="text-sm text-ink-soft">
          {product.rating} · {product.reviews} reviews
        </span>
      </div>

      <p className="mt-6 max-w-md text-pretty text-[1.05rem] leading-relaxed text-ink-soft">
        {product.blurb}
      </p>

      {/* Price */}
      <div className="mt-7 flex items-end gap-3">
        <span className="font-display text-4xl text-ink">${price}</span>
        <span className="pb-1 text-sm text-ink-soft">{product.cadence}</span>
        {product.compareAt && (
          <span className="pb-1.5 flex items-center gap-2">
            <s className="text-sm text-ink-soft/60">${product.compareAt}</s>
            <span className="rounded-full bg-jade/12 px-2 py-0.5 text-xs font-medium text-jade">
              Save ${save}
            </span>
          </span>
        )}
      </div>

      {/* Variants */}
      <div className="mt-7">
        <p className="text-sm font-medium text-ink">Choose your format</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {product.variants.map((opt, i) => (
            <button
              key={opt.label}
              onClick={() => setVariant(i)}
              className={`rounded-2xl border p-4 text-left transition ${
                variant === i
                  ? "border-brass bg-brass/5 ring-1 ring-brass"
                  : "border-mist hover:border-brass/50"
              }`}
            >
              <span className="flex items-center justify-between">
                <span className="font-medium text-ink">{opt.label}</span>
                <span className="text-sm text-ink-soft">${opt.price}</span>
              </span>
              <span className="mt-1 block text-xs text-ink-soft">{opt.sub}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Quantity + Add */}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <div className="flex items-center rounded-full border border-mist">
          <button
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-12 w-12 items-center justify-center text-ink-soft transition hover:text-brass-deep"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-8 text-center font-medium text-ink">{qty}</span>
          <button
            aria-label="Increase quantity"
            onClick={() => setQty((q) => q + 1)}
            className="flex h-12 w-12 items-center justify-center text-ink-soft transition hover:text-brass-deep"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <button
          onClick={() => setAdded(true)}
          className={`btn flex-1 ${added ? "btn-forest" : "btn-brass"}`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" /> Added to your plan
            </>
          ) : (
            <>Start with {product.name} — ${price * qty}</>
          )}
        </button>
      </div>

      <Link href="/#consult" className="link-arrow mt-5 inline-flex">
        Prefer to talk first? Book a free 15-min consult
      </Link>

      {/* Trust bullets */}
      <ul className="mt-7 grid gap-2.5 border-t border-mist pt-7 sm:grid-cols-2">
        {product.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2 text-sm text-ink-soft">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-jade" />
            {h}
          </li>
        ))}
      </ul>

      {/* Fulfillment */}
      <div className="mt-7 grid gap-4 rounded-2xl bg-porcelain p-5 sm:grid-cols-3">
        {[
          { icon: Shield, t: "Physician review", s: "within 48 hours" },
          { icon: Truck, t: "Free 2-day shipping", s: "from a U.S. pharmacy" },
          { icon: Lock, t: "HIPAA secure", s: "private & confidential" },
        ].map((f) => (
          <div key={f.t} className="flex items-center gap-3">
            <f.icon className="h-5 w-5 shrink-0 text-brass-deep" />
            <div>
              <p className="text-sm font-medium text-ink">{f.t}</p>
              <p className="text-xs text-ink-soft">{f.s}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Payment */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {pay.map((p) => (
          <span
            key={p}
            className="rounded-md border border-mist bg-white px-2.5 py-1 text-[0.6rem] font-semibold tracking-wider text-ink-soft/70"
          >
            {p}
          </span>
        ))}
      </div>

      <p className="mt-5 text-xs leading-relaxed text-ink-soft/70">
        Prescription products require an online medical evaluation; a licensed
        provider determines if treatment is appropriate. Compounded medications
        are not FDA-approved. This page is an illustrative design concept.
      </p>
    </div>
  );
}
