
"use client";

import { useState } from "react";

export const FOUNDER_PHOTO_SRC = "/images/owner/divesh-jangid.jpg";

export default function FounderPhoto({
  name,
  role,
}: {
  name: string;
  role: string;
}) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading"
  );

  return (
    <figure className="relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink">

        {/* Fallback */}
        {status !== "loaded" && (
          <div
            role="img"
            aria-label={`${name}, ${role}: photo coming soon`}
            className="absolute inset-0"
          >
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-orange-400/20 blur-[60px]" />
            <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full border border-orange-400/10" />
            <div className="absolute -bottom-12 left-8 h-44 w-44 rounded-full border border-orange-400/[0.06]" />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/35">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                </svg>
              </div>
            </div>
          </div>
        )}

        {/* Founder Image */}
        {status !== "error" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={FOUNDER_PHOTO_SRC}
            alt={`${name}, ${role}`}
            width={800}
            height={1000}
            decoding="sync"
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("error")}
            className="absolute inset-0 h-full w-full object-cover object-top opacity-100"
          />
        )}

        {/* Bottom Gradient */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/75 to-transparent" />

        {/* Founder Details */}
        <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-7">
          <p className="text-[10px] uppercase tracking-[0.25em] text-orange-400">
            {role}
          </p>
          <p className="mt-1.5 text-xl font-medium tracking-tight text-white">
            {name}
          </p>
        </figcaption>

      </div>
    </figure>
  );
}
