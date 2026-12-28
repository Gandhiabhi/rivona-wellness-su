"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { GUEST_STORIES } from "@/lib/site";
import { EDITORIAL_EASE, FadeUp } from "./MotionPrimitives";

export function GuestStoriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? GUEST_STORIES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % GUEST_STORIES.length);
  };

  const activeStory = GUEST_STORIES[activeIndex];

  return (
    <section className="bg-[#FBF8F4] py-20 md:py-28 border-t border-[#EFE6DA]">
      <div className="rivona-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <FadeUp>
            <p className="eyebrow">Testimonials</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#231F1D] leading-[1.12]">
              Guest Stories
            </h2>
            <p className="mt-3 text-base text-[#6E635D]">
              Moments our guests chose to remember.
            </p>
          </FadeUp>

          <FadeUp delay={0.1} className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous guest story"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E3CBAB] bg-white text-[#231F1D] transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next guest story"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E3CBAB] bg-white text-[#231F1D] transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </FadeUp>
        </div>

        {/* Featured Editorial Carousel Card */}
        <div className="mb-8 rounded-3xl border border-[#EFE6DA] bg-white p-8 sm:p-12 shadow-[0_14px_45px_rgba(35,31,29,0.03)]">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[#C17B70] text-[#C17B70]"
                />
              ))}
            </div>
            <Quote className="h-7 w-7 text-[#E3CBAB]" />
          </div>

          <div className="min-h-[120px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStory.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                className="w-full"
              >
                <blockquote className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-normal italic leading-[1.35] text-[#231F1D]">
                  “{activeStory.quote}”
                </blockquote>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-[#EFE6DA]">
                  <p className="text-sm font-semibold tracking-wide text-[#231F1D]">
                    {activeStory.author}
                  </p>
                  <p className="text-xs tracking-[0.14em] uppercase text-[#6E635D]">
                    {activeStory.label}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* All 4 Guest Review Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GUEST_STORIES.map((story, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={story.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left rounded-2xl border p-6 transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? "border-[#C17B70] bg-white shadow-[0_12px_30px_rgba(193,123,112,0.08)]"
                    : "border-[#EFE6DA] bg-white/80 hover:border-[#E3CBAB] hover:bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#C17B70] text-[#C17B70]"
                      />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-[#231F1D]">
                    “{story.quote}”
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#EFE6DA]">
                  <p className="text-xs font-semibold text-[#231F1D]">
                    {story.author}
                  </p>
                  <p className="mt-1 text-[11px] text-[#6E635D]">
                    {story.label}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
