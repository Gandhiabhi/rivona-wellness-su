"use client";

import React from "react";
import { SpaceGallerySection } from "./SpaceGallerySection";
import { GuestStoriesSection } from "./GuestStoriesSection";
import { ReservationsCtaSection } from "./ReservationsCtaSection";
import { FadeUp, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const BELIEFS = [
  {
    title: "Thoughtful Care",
    description:
      "Every treatment begins with understanding your individual needs.",
  },
  {
    title: "Quiet Comfort",
    description: "Our spaces are designed to help you slow down.",
  },
  {
    title: "Attention to Detail",
    description: "Luxury lives in the smallest moments.",
  },
  {
    title: "Wellness with Purpose",
    description:
      "Every experience should leave you feeling better than when you arrived.",
  },
];

export function AboutClient() {
  return (
    <>
      {/* 1. Hero */}
      <section className="bg-[#FBF8F4] pt-36 pb-20 md:pt-44 md:pb-28 border-b border-[#EFE6DA]">
        <div className="rivona-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <FadeUp className="lg:col-span-7 space-y-6">
              <p className="eyebrow">OUR STORY</p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-normal text-[#231F1D] leading-[1.08]">
                A quieter idea of{" "}
                <span className="italic text-[#C17B70]">luxury.</span>
              </h1>
              <p className="max-w-2xl text-base sm:text-lg text-[#6E635D] leading-relaxed">
                Rivona The House Of Wellness began with a belief that wellness
                should feel personal, unhurried, and deeply rooted in natural
                materials.
              </p>
              <p className="font-display text-2xl italic text-[#C17B70] pt-1">
                This is where your journey begins.
              </p>
            </FadeUp>

            <FadeUp delay={0.12} className="lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-[#EFE6DA] bg-white aspect-[4/4] group shadow-[0_18px_45px_rgba(35,31,29,0.05)]">
                <img
                  src="/images/lobby-arched.jpg"
                  alt="Arched sanctuary corridor at Rivona The House Of Wellness"
                  className="rivona-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 2. Our Philosophy */}
      <section className="bg-white py-20 md:py-28">
        <div className="rivona-container">
          <FadeUp className="max-w-3xl mb-14 md:mb-16">
            <p className="eyebrow">OUR PHILOSOPHY</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#231F1D] leading-[1.12]">
              Every visit should feel like a pause from everyday life.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#6E635D] leading-relaxed">
              We believe true wellness isn&apos;t rushed. It&apos;s found in
              thoughtful care, peaceful surroundings, and moments that allow you
              to reconnect with yourself.
            </p>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BELIEFS.map((belief, idx) => (
              <StaggerItem key={belief.title}>
                <div className="h-full rounded-3xl border border-[#EFE6DA] bg-[#FBF8F4] p-7 transition-all duration-300 hover:border-[#E3CBAB] hover:bg-white">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E3CBAB] bg-white font-display text-sm text-[#C17B70]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-normal text-[#231F1D]">
                    {belief.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#6E635D]">
                    {belief.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. What We Do & Director Message */}
      <section className="bg-[#FBF8F4] py-20 md:py-28 border-t border-[#EFE6DA]">
        <div className="rivona-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <FadeUp className="lg:col-span-8 space-y-6">
              <p className="eyebrow">WHAT WE DO</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-[#231F1D] leading-[1.22]">
                Rivona The House Of Wellness wasn&apos;t created to offer simple
                therapies — it was created because modern life rarely gives us
                permission to slow down.
              </h2>

              <div className="pt-6 border-t border-[#E3CBAB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-display text-2xl italic text-[#231F1D]">
                    Mr. Bharat Kumar
                  </p>
                  <p className="mt-1 text-xs tracking-[0.2em] uppercase text-[#C17B70]">
                    Company Director
                  </p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.12} className="lg:col-span-4 flex justify-center">
              <div className="w-full max-w-[280px] rounded-3xl border border-[#EFE6DA] bg-white p-8 flex flex-col items-center justify-center text-center">
                {/* Delicate botanical line art SVG */}
                <svg
                  viewBox="0 0 180 180"
                  fill="none"
                  aria-hidden="true"
                  className="h-40 w-40 text-[#C17B70]"
                >
                  <path
                    d="M90 155C90 110 90 60 90 25"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M90 120C68 112 52 94 46 72C68 74 84 92 90 120Z"
                    stroke="#C17B70"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M90 105C112 97 128 79 134 57C112 59 96 77 90 105Z"
                    stroke="#E3CBAB"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M90 78C74 70 62 56 58 39C74 42 86 55 90 78Z"
                    stroke="#C17B70"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M90 62C104 54 114 42 117 28C103 30 94 42 90 62Z"
                    stroke="#E3CBAB"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r="76"
                    stroke="#EFE6DA"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                </svg>
                <p className="mt-3 text-[11px] tracking-[0.2em] uppercase text-[#6E635D]">
                  Earth-Rooted Rituals
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 4. The Space */}
      <SpaceGallerySection />

      {/* 5. Guest Stories */}
      <GuestStoriesSection />

      {/* 6. Reservations CTA */}
      <ReservationsCtaSection />
    </>
  );
}
