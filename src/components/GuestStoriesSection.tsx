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
    <section className="bg-[#FAF5F2] py-20 md:py-28 border-t border-[#EADCD6]">
      <div className="rivona-container max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 md:mb-12">
          <FadeUp>
            <p className="eyebrow">Guest Stories</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#231F1D] leading-[1.12]">
              Moments guests chose to{" "}
              <span className="italic text-[#C17B70]">remember.</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.1} className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous guest story"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#EADCD6] bg-white text-[#231F1D] transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next guest story"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#EADCD6] bg-white text-[#231F1D] transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </FadeUp>
        </div>

        {/* Single Calm Editorial Carousel Card */}
        <div className="rounded-[2rem] border border-[#EADCD6] bg-white p-8 sm:p-12 shadow-[0_14px_45px_rgba(35,31,29,0.04)]">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[#C17B70] text-[#C17B70]"
                />
              ))}
            </div>
            <Quote className="h-7 w-7 text-[#C17B70]/35" />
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
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-[#EADCD6]">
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

          {/* Minimal Pagination Dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {GUEST_STORIES.map((story, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={story.id}
                  type="button"
                  aria-label={`View review by ${story.author}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isSelected
                      ? "w-7 bg-[#C17B70]"
                      : "w-2 bg-[#EADCD6] hover:bg-[#C17B70]/50"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
