"use client";

import React, { useState } from "react";
import { SITE_CONFIG } from "@/lib/site";

interface BrandLogoProps {
  variant?: "dark" | "light";
  layout?: "navbar" | "footer";
  showSubline?: boolean;
  className?: string;
}

const CREST_PATH = "/images/rivona-crest.png";
const FULL_LOGO_TRIMMED_PATH = "/images/rivona-logo-trimmed.png";

/**
 * Displays the official Rivona crest and wordmark cleanly:
 * - In the footer (`layout="footer"`), renders the trimmed full Rivona logo
 *   artwork inside a crisp white frame with zero duplicate text.
 * - In the navbar (`layout="navbar"`), renders the transparent lotus-sun crest
 *   at generous scale alongside crisp, bold editorial typography.
 */
export function BrandLogo({
  variant = "dark",
  layout = "navbar",
  showSubline = true,
  className = "",
}: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (layout === "footer") {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-2xl border border-[#DFC7A9] bg-white px-6 py-4 shadow-[0_6px_22px_rgba(35,31,29,0.05)] ${className}`}
      >
        {!imgError ? (
          <img
            src={FULL_LOGO_TRIMMED_PATH}
            alt={`${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`}
            className="h-20 sm:h-24 w-auto object-contain contrast-[1.08]"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="flex flex-col leading-none text-center">
            <span className="font-display text-3xl font-semibold tracking-[0.2em] text-[#A8645A]">
              RIVONA
            </span>
            <span className="mt-1.5 text-[10px] font-semibold tracking-[0.24em] text-[#231F1D] uppercase">
              {SITE_CONFIG.tagline}
            </span>
          </span>
        )}
      </span>
    );
  }

  if (variant === "light") {
    return (
      <span className={`inline-flex items-center gap-3.5 ${className}`}>
        {!imgError ? (
          <img
            src={CREST_PATH}
            alt={SITE_CONFIG.brandName}
            className="h-12 w-12 sm:h-14 sm:w-14 object-contain brightness-110 contrast-110 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E3CBAB]/70 font-display text-xl text-[#E3CBAB]">
            R
          </span>
        )}
        <span className="flex flex-col leading-none">
          <span className="font-display text-xl sm:text-2xl font-semibold tracking-[0.18em] text-white">
            RIVONA
          </span>
          {showSubline && (
            <span className="mt-1 text-[10px] font-semibold tracking-[0.24em] text-[#E3CBAB] uppercase">
              {SITE_CONFIG.tagline}
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3.5 ${className}`}>
      {!imgError ? (
        <img
          src={CREST_PATH}
          alt={SITE_CONFIG.brandName}
          className="h-12 w-12 sm:h-14 sm:w-14 object-contain contrast-[1.12] brightness-95"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E3CBAB] bg-transparent font-display text-xl text-[#C17B70]">
          R
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.18em] bg-gradient-to-r from-[#A8645A] via-[#C17B70] to-[#A8645A] bg-clip-text text-transparent">
          RIVONA
        </span>
        {showSubline && (
          <span className="mt-1 text-[10px] font-bold tracking-[0.22em] text-[#231F1D] uppercase">
            {SITE_CONFIG.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
