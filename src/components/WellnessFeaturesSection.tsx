"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Award,
  CalendarCheck,
  Droplets,
  Flower2,
  Heart,
  Leaf,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { FadeUp } from "./MotionPrimitives";

interface FeatureItem {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

const LEFT_FEATURES: FeatureItem[] = [
  {
    title: "7-Chakra Alignment",
    subtitle: "Energy & Mind Balance",
    icon: Sparkles,
  },
  {
    title: "Relaxing Ambience",
    subtitle: "Feel the Difference",
    icon: Flower2,
  },
  {
    title: "Easy Booking",
    subtitle: "Effortless & Private",
    icon: CalendarCheck,
  },
];

const RIGHT_FEATURES: FeatureItem[] = [
  {
    title: "Natural Botanical Oils",
    subtitle: "Cold-Pressed & Pure",
    icon: Droplets,
  },
  {
    title: "Master Therapists",
    subtitle: "Certified & Experienced",
    icon: Award,
  },
  {
    title: "Personalized Care",
    subtitle: "Tailored to Your Body",
    icon: SlidersHorizontal,
  },
];

const MINI_HIGHLIGHTS = [
  {
    label: "Clean & Hygienic",
    icon: ShieldCheck,
  },
  {
    label: "Luxury Suites",
    icon: Leaf,
  },
  {
    label: "Deep Relief",
    icon: Heart,
  },
];

const TOTAL_SEGMENTS = 26;
const TARGET_ACTIVE_SEGMENTS = 25; // ~97%
const TARGET_PERCENT = 97;

function getActiveSegmentColor(index: number): string {
  if (index < 8) return "#A8645A";
  if (index < 16) return "#C17B70";
  if (index < 21) return "#D49B8E";
  return "#E3CBAB";
}

function SegmentedSatisfactionGauge() {
  const prefersReduced = useReducedMotion();
  const gaugeRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(gaugeRef, { once: true, amount: 0.2 });

  const [litCount, setLitCount] = useState<number>(
    prefersReduced ? TARGET_ACTIVE_SEGMENTS : 0
  );
  const [displayPercent, setDisplayPercent] = useState<number>(
    prefersReduced ? TARGET_PERCENT : 0
  );
  const [sweepIndex, setSweepIndex] = useState<number>(-1);

  useEffect(() => {
    if (prefersReduced) {
      setLitCount(TARGET_ACTIVE_SEGMENTS);
      setDisplayPercent(TARGET_PERCENT);
      return;
    }

    if (!isInView) return;

    let currentStep = 0;
    let sweepTimer: number | undefined;

    const fillTimer = window.setInterval(() => {
      currentStep += 1;
      setLitCount(currentStep);
      const nextPct = Math.min(
        TARGET_PERCENT,
        Math.round((currentStep / TARGET_ACTIVE_SEGMENTS) * TARGET_PERCENT)
      );
      setDisplayPercent(nextPct);

      if (currentStep >= TARGET_ACTIVE_SEGMENTS) {
        window.clearInterval(fillTimer);
        let pos = 0;
        sweepTimer = window.setInterval(() => {
          setSweepIndex(pos);
          pos = (pos + 1) % (TARGET_ACTIVE_SEGMENTS + 8);
        }, 90);
      }
    }, 55);

    return () => {
      window.clearInterval(fillTimer);
      if (sweepTimer !== undefined) window.clearInterval(sweepTimer);
    };
  }, [isInView, prefersReduced]);

  const cx = 150;
  const cy = 150;
  const radius = 108;
  // Span 216 degrees from -198deg (bottom-left) to +18deg (bottom-right)
  const startAngleDeg = -198;
  const endAngleDeg = 18;
  const stepDeg = (endAngleDeg - startAngleDeg) / (TOTAL_SEGMENTS - 1);

  return (
    <div ref={gaugeRef} className="relative mx-auto w-full max-w-[340px] pt-2 pb-1">
      <svg
        viewBox="0 0 300 190"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="97% Repeat Clients satisfaction gauge"
      >
        {Array.from({ length: TOTAL_SEGMENTS }).map((_, index) => {
          const angleDeg = startAngleDeg + index * stepDeg;
          const angleRad = (angleDeg * Math.PI) / 180;
          const x = cx + radius * Math.cos(angleRad);
          const y = cy + radius * Math.sin(angleRad);
          const rotateDeg = angleDeg + 90;

          const isLit = index < litCount;
          const isPulse =
            isLit &&
            !prefersReduced &&
            sweepIndex >= 0 &&
            Math.abs(sweepIndex - index) <= 1;
          const fill = isLit ? getActiveSegmentColor(index) : "#DDD2C5";

          return (
            <g
              key={index}
              transform={`translate(${x.toFixed(2)}, ${y.toFixed(
                2
              )}) rotate(${rotateDeg.toFixed(2)})`}
            >
              <rect
                x={-5.5}
                y={-15}
                width={11}
                height={30}
                rx={5.5}
                fill={fill}
                style={{
                  opacity: isLit ? 1 : 0.65,
                  transform: isPulse
                    ? "scaleY(1.16)"
                    : isLit
                    ? "scaleY(1)"
                    : "scaleY(0.84)",
                  transformOrigin: "center",
                  transition:
                    "fill 220ms ease, opacity 220ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </g>
          );
        })}
      </svg>

      {/* Center Percentage Readout */}
      <div className="absolute inset-x-0 bottom-5 flex flex-col items-center text-center pointer-events-none">
        <span className="font-display text-5xl sm:text-[3.5rem] font-normal text-[#231F1D] leading-none tabular-nums">
          {displayPercent}%
        </span>
        <span className="mt-2 text-xs sm:text-sm font-medium text-[#6E635D]">
          Repeat Clients
        </span>
        <span className="mt-0.5 text-xs font-semibold text-[#C17B70] tabular-nums">
          {displayPercent}%
        </span>
      </div>
    </div>
  );
}

function FeatureColumnItem({ item }: { item: FeatureItem }) {
  const Icon = item.icon;
  return (
    <div className="flex flex-col items-center text-center group">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D8BC9B] bg-white text-[#C17B70] shadow-2xs transition-all duration-300 group-hover:bg-[#C17B70] group-hover:text-white group-hover:border-[#C17B70]">
        <Icon className="h-4.5 w-4.5" />
      </span>
      <h3 className="mt-3 text-sm sm:text-[15px] font-semibold text-[#231F1D] leading-snug">
        {item.title}
      </h3>
      <p className="mt-1 text-xs text-[#6E635D] leading-snug">
        {item.subtitle}
      </p>
    </div>
  );
}

export function WellnessFeaturesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-[#FBF8F4] py-20 md:py-28 border-t border-[#EFE6DA]">
      <div className="w-full max-w-[1460px] mx-auto px-4 sm:px-6 md:px-10">
        {/* Section Header */}
        <FadeUp className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#DFC7A9] bg-white px-4 py-1.5 text-xs font-medium tracking-[0.16em] uppercase text-[#231F1D] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#C17B70]" />
            <span>Our Features</span>
          </span>

          <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-normal text-[#231F1D] leading-[1.1]">
            Stillness, Care &amp;{" "}
            <span className="italic text-[#C17B70]">Balance</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#6E635D] leading-relaxed">
            From certified therapists to personalized massage rituals, we are
            here to help your body release tension and restore natural flow.
            Enjoy thoughtful care, cold-pressed botanical oils, and a serene spa
            experience tailored just for you.
          </p>
        </FadeUp>

        {/* Wider, Higher-Contrast Two-Card Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-stretch">
          {/* Left Wide Card: 6 Massage Features + 7-Chakra Animated Light Ring */}
          <FadeUp className="lg:col-span-7 flex">
            <div className="w-full min-h-[460px] lg:min-h-[510px] rounded-[2rem] border border-[#DCC3A4] bg-[#F3E9DC] p-7 sm:p-9 md:p-10 shadow-[0_22px_55px_rgba(35,31,29,0.08)] grid grid-cols-1 md:grid-cols-[1fr_1.35fr_1fr] gap-7 md:gap-6 items-center">
              {/* Left 3 Features */}
              <div className="grid grid-cols-3 md:grid-cols-1 gap-4 md:gap-8">
                {LEFT_FEATURES.map((item) => (
                  <FeatureColumnItem key={item.title} item={item} />
                ))}
              </div>

              {/* Centerpiece Card with 7-Chakra Image & Rotating Light Ring */}
              <div className="relative flex items-center justify-center rounded-3xl border border-[#DFC7A9] bg-white px-4 py-12 sm:py-14 min-h-[340px] sm:min-h-[400px] overflow-hidden shadow-[0_10px_30px_rgba(35,31,29,0.04)]">
                {/* Soft ambient warm glow behind circle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#E3CBAB]/35 blur-2xl"
                />

                {/* Circular Emblem + Animated Moving Light Ring */}
                <div className="relative h-52 w-52 sm:h-60 sm:w-60 flex items-center justify-center">
                  {/* Static subtle outer guide ring */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 rounded-full border border-[#E3CBAB]/60"
                  />

                  {/* Rotating Luminous Light Ring */}
                  <motion.div
                    aria-hidden="true"
                    animate={prefersReduced ? undefined : { rotate: 360 }}
                    transition={
                      prefersReduced
                        ? undefined
                        : {
                            duration: 7,
                            repeat: Infinity,
                            ease: "linear",
                          }
                    }
                    className="pointer-events-none absolute -inset-2.5 rounded-full"
                  >
                    {/* Conic sweeping light beam masked to a crisp 3px ring */}
                    <div
                      className="h-full w-full rounded-full"
                      style={{
                        background:
                          "conic-gradient(from 0deg, transparent 0deg, transparent 225deg, rgba(227,203,171,0.5) 280deg, #C17B70 330deg, #FFF7EC 352deg, transparent 360deg)",
                        WebkitMask:
                          "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2.5px))",
                        mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2.5px))",
                      }}
                    />

                    {/* Soft glowing halo tail */}
                    <div
                      className="absolute inset-0 rounded-full blur-[5px] opacity-85"
                      style={{
                        background:
                          "conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(193,123,112,0.6) 335deg, rgba(255,244,224,0.95) 354deg, transparent 360deg)",
                        WebkitMask:
                          "radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 1px))",
                        mask: "radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 1px))",
                      }}
                    />

                    {/* Bright orbiting light spark at leading edge */}
                    <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#FFF7EC] shadow-[0_0_12px_4px_rgba(193,123,112,0.85)]" />
                  </motion.div>

                  {/* Counter-rotating faint inner champagne ring */}
                  <motion.div
                    aria-hidden="true"
                    animate={prefersReduced ? undefined : { rotate: -360 }}
                    transition={
                      prefersReduced
                        ? undefined
                        : {
                            duration: 12,
                            repeat: Infinity,
                            ease: "linear",
                          }
                    }
                    className="pointer-events-none absolute -inset-1 rounded-full border border-dashed border-[#E3CBAB]/80"
                  />

                  {/* Inner Circular 7-Chakras Image */}
                  <div className="relative z-10 h-full w-full rounded-full overflow-hidden border-2 border-[#E3CBAB] bg-[#FBF8F4] shadow-[0_10px_30px_rgba(193,123,112,0.18)]">
                    <img
                      src="/images/seven-chakras-massage.jpg"
                      alt="Seven chakras holistic massage and energy alignment illustration"
                      className="h-full w-full object-cover scale-[1.03]"
                    />
                  </div>
                </div>
              </div>

              {/* Right 3 Features */}
              <div className="grid grid-cols-3 md:grid-cols-1 gap-4 md:gap-8">
                {RIGHT_FEATURES.map((item) => (
                  <FeatureColumnItem key={item.title} item={item} />
                ))}
              </div>
            </div>
          </FadeUp>

          {/* Right Card: Our Happy Clients & Sequential Repeat-Client Meter */}
          <FadeUp delay={0.12} className="lg:col-span-5 flex">
            <div className="w-full min-h-[460px] lg:min-h-[510px] rounded-[2rem] border border-[#DCC3A4] bg-[#F3E9DC] p-7 sm:p-9 md:p-10 flex flex-col justify-between shadow-[0_22px_55px_rgba(35,31,29,0.08)]">
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-3xl sm:text-[2rem] font-normal text-[#231F1D] leading-tight">
                    Our Happy Clients
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#6E635D]">
                    Come Back Again &amp; Again
                  </p>
                </div>

                <Link
                  href="/contact"
                  aria-label="Reserve your next massage session"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D8BC9B] bg-white text-[#231F1D] shadow-2xs transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
                >
                  <CalendarCheck className="h-4.5 w-4.5" />
                </Link>
              </div>

              {/* Segmented Radial Arc Gauge (animates 0% -> 87% sequentially on scroll) */}
              <div className="my-6">
                <SegmentedSatisfactionGauge />
              </div>

              {/* Bottom 3 Pill Highlights */}
              <div className="grid grid-cols-3 gap-3 sm:gap-3.5">
                {MINI_HIGHLIGHTS.map((highlight) => {
                  const Icon = highlight.icon;
                  return (
                    <div
                      key={highlight.label}
                      className="rounded-2xl border border-[#DFC7A9] bg-white p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-2xs transition-colors hover:border-[#C17B70]/60"
                    >
                      <Icon className="h-4.5 w-4.5 text-[#C17B70]" />
                      <p className="text-xs sm:text-[13px] font-medium text-[#231F1D] leading-snug">
                        {highlight.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
