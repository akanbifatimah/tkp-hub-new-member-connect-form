"use client";

import { useEffect, useRef } from "react";
import { CHURCH } from "@/lib/form-config";

export function SuccessCelebration({ firstName }: { firstName: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => headingRef.current?.focus(), []);

  return (
    <div className="flex flex-col items-center px-2 py-6 text-center sm:py-10">
      <div className="mb-8 grid size-28 place-items-center rounded-full bg-linear-to-br from-gold-300 via-gold-500 to-gold-600 shadow-glow">
        <svg viewBox="0 0 52 52" className="size-14" aria-hidden>
          <path d="M14 27 l8 8 l17 -18" fill="none" stroke="#4a0b0e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <p className="text-[13px] font-extrabold tracking-[0.25em] text-gold-600 uppercase">Welcome to the family</p>
      <h2 ref={headingRef} tabIndex={-1} className="mt-3 font-display text-4xl font-semibold text-maroon-900 outline-none sm:text-5xl">
        Thank you, {firstName}!
      </h2>
      <p className="mx-auto mt-4 max-w-md text-[16px] leading-relaxed text-maroon-800/80">
        We&apos;re so glad you worshipped with us. Someone from our team will be in touch soon to help you get connected at{" "}
        {CHURCH.name}.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={CHURCH.website}
          className="rounded-full bg-maroon-700 px-6 py-3 font-bold text-cream-100 shadow-[0_10px_24px_-10px_rgb(110_13_18/0.8)] transition hover:bg-maroon-800"
        >
          Visit our website
        </a>
        <a
          href={CHURCH.socials.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-maroon-700/20 bg-white/70 px-6 py-3 font-bold text-maroon-800 transition hover:border-gold-500"
        >
          Watch us on YouTube
        </a>
      </div>
    </div>
  );
}
