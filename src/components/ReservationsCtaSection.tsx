"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const CTA_IMAGE = "/images/lobby-arched.jpg";

function RollingButtonLabel({ label }: { label: string }) {
  return (
    <span className="relative block overflow-hidden h-[1.25em] leading-[1.25em]">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
      >
        {label}
      </span>
    </span>
  );
}

export function ReservationsCtaSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });

  // Outer circle: expanding image reveal ring
  const outerScale = useTransform(smoothProgress, [0.15, 0.8], [0.38, 1.65]);
  const outerOpacity = useTransform(smoothProgress, [0.1, 0.45], [0.85, 1]);
  const outerBorderOpacity = useTransform(
    smoothProgress,
    [0.45, 0.78],
    [0.7, 0]
  );
  const scrimOpacity = useTransform(smoothProgress, [0.18, 0.72], [0.15, 0.48]);

  // Inner circle: typography & border halo
  const innerScale = useTransform(smoothProgress, [0.15, 0.8], [0.82, 1.08]);
  const innerBg = useTransform(
    smoothProgress,
    [0.36, 0.52],
    ["rgba(255, 255, 255, 0.88)", "rgba(35, 31, 29, 0.25)"]
  );
  const innerBorder = useTransform(
    smoothProgress,
    [0.36, 0.52],
    ["rgba(227, 203, 171, 0.85)", "rgba(227, 203, 171, 0.55)"]
  );

  // Foreground typography contrast transition around 45% scroll progress
  const eyebrowColor = useTransform(
    smoothProgress,
    [0.4, 0.5],
    ["#C17B70", "#E3CBAB"]
  );
  const headingColor = useTransform(
    smoothProgress,
    [0.4, 0.5],
    ["#231F1D", "#FFFFFF"]
  );
  const subtitleColor = useTransform(
    smoothProgress,
    [0.4, 0.5],
    ["#6E635D", "rgba(251, 248, 244, 0.92)"]
  );

  if (prefersReduced) {
    return (
      <section className="relative bg-white py-24 md:py-32 overflow-x-clip border-t border-[#EFE6DA]">
        <div className="rivona-container flex items-center justify-center">
          <div className="relative flex items-center justify-center w-[95vw] max-w-[780px] aspect-square rounded-full overflow-hidden border border-[#E3CBAB]/70">
            <img
              src={CTA_IMAGE}
              alt="Rivona The House Of Wellness warm arched sanctuary"
              className="rivona-photo absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#231F1D]/45"
            />
            <div className="relative z-10 flex flex-col items-center justify-center text-center w-[82vw] max-w-[460px] aspect-square rounded-full border border-[#E3CBAB]/55 bg-[#231F1D]/25 backdrop-blur-sm px-6 sm:px-10">
              <p className="text-xs tracking-[0.24em] uppercase text-[#E3CBAB]">
                RIVONA THE HOUSE OF WELLNESS · SURAT
              </p>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.08] text-white">
                Give Yourself
                <span className="block italic font-normal">
                  The Time You Deserve
                </span>
              </h2>
              <p className="mt-4 max-w-sm text-sm sm:text-base text-[#FBF8F4]/90 leading-relaxed">
                Sometimes the most productive thing you can do is slow down.
              </p>
              <div className="mt-7">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center rounded-full bg-[#C17B70] hover:bg-[#A8645A] text-white px-8 py-4 text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-300"
                >
                  <RollingButtonLabel label="Reserve Your Experience" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Reserve Your Spa Experience"
      className="relative h-[180vh] bg-white overflow-x-clip border-t border-[#EADCD6]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-[#FFFFFF]">
        {/* Outer Circle (Expanding Image Reveal Ring) */}
        <motion.div
          style={{
            scale: outerScale,
            opacity: outerOpacity,
          }}
          className="absolute z-0 w-[95vw] max-w-[780px] aspect-square rounded-full overflow-hidden will-change-transform"
        >
          <img
            src={CTA_IMAGE}
            alt="Warm arched plaster corridor and serene sanctuary at Rivona The House Of Wellness"
            loading="lazy"
            className="rivona-photo h-full w-full object-cover"
          />

          {/* Dynamic dark warm scrim for high-contrast typography */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: scrimOpacity }}
            className="absolute inset-0 bg-[#231F1D]"
          />

          {/* Subtle hairline border ring that softens as circle fills screen */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: outerBorderOpacity }}
            className="pointer-events-none absolute inset-0 rounded-full border border-[#E3CBAB]"
          />
        </motion.div>

        {/* Inner Circle (Typography & Border Halo) */}
        <motion.div
          style={{
            scale: innerScale,
            backgroundColor: innerBg,
            borderColor: innerBorder,
          }}
          className="relative z-10 w-[82vw] max-w-[460px] aspect-square rounded-full border backdrop-blur-sm flex flex-col items-center justify-center text-center px-6 sm:px-10 will-change-transform"
        >
          <motion.p
            style={{ color: eyebrowColor }}
            className="text-[11px] sm:text-xs font-medium tracking-[0.24em] uppercase"
          >
            RIVONA THE HOUSE OF WELLNESS · SURAT
          </motion.p>

          <motion.h2
            style={{ color: headingColor }}
            className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.08]"
          >
            Give Yourself
            <span className="block italic font-normal">
              The Time You Deserve
            </span>
          </motion.h2>

          <motion.p
            style={{ color: subtitleColor }}
            className="mt-4 max-w-xs sm:max-w-sm text-sm sm:text-base leading-relaxed"
          >
            Sometimes the most productive thing you can do is slow down.
          </motion.p>

          <div className="mt-7 sm:mt-8">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center rounded-full bg-[#C17B70] hover:bg-[#A8645A] text-white px-7 sm:px-8 py-3.5 sm:py-4 text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-300 shadow-[0_12px_30px_rgba(193,123,112,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3CBAB]"
            >
              <RollingButtonLabel label="Reserve Your Experience" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
