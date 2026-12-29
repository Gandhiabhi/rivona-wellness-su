"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";
import { ReservationsCtaSection } from "./ReservationsCtaSection";
import { InstagramFeedSection } from "./InstagramFeedSection";
import { EDITORIAL_EASE, FadeUp } from "./MotionPrimitives";

export function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const currentIndex = useMemo(() => {
    if (!lightboxItem) return -1;
    return filteredItems.findIndex((item) => item.id === lightboxItem.id);
  }, [filteredItems, lightboxItem]);

  const handlePrev = () => {
    if (filteredItems.length === 0 || currentIndex < 0) return;
    const prevIndex =
      currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
    setLightboxItem(filteredItems[prevIndex]);
  };

  const handleNext = () => {
    if (filteredItems.length === 0 || currentIndex < 0) return;
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setLightboxItem(filteredItems[nextIndex]);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  return (
    <>
      {/* Hero */}
      <section className="bg-[#FBF8F4] pt-36 pb-16 md:pt-44 md:pb-24 border-b border-[#EFE6DA]">
        <div className="rivona-container">
          <FadeUp className="max-w-3xl space-y-5">
            <p className="eyebrow">PHOTOGRAPHY &amp; ATMOSPHERE</p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-normal text-[#231F1D] leading-[1.08]">
              Sanctuary &amp;{" "}
              <span className="italic text-[#C17B70]">Architecture</span>
            </h1>
            <p className="text-base sm:text-lg text-[#6E635D] leading-relaxed">
              An intimate visual tour inside our quiet plaster alcoves, private
              therapy suites, and botanical tea lounges.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Filter Tabs & Masonry/Grid Gallery */}
      <section className="bg-white py-20 md:py-28">
        <div className="rivona-container">
          <div className="flex justify-center mb-12 md:mb-16">
            <div
              role="tablist"
              aria-label="Gallery Categories"
              className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-[#EFE6DA] bg-[#FBF8F4] p-1.5"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative rounded-full px-5 py-2.5 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-[#6E635D] hover:text-[#231F1D]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="galleryCategoryPill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-[#C17B70] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.figure
                  layout
                  key={item.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  onClick={() => setLightboxItem(item)}
                  className="break-inside-avoid group cursor-pointer overflow-hidden rounded-3xl border border-[#EFE6DA] bg-[#FBF8F4] transition-all duration-300 hover:border-[#E3CBAB] hover:shadow-[0_18px_45px_rgba(35,31,29,0.06)]"
                >
                  <div
                    className={`relative overflow-hidden ${
                      item.aspectClass ?? "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="rivona-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#231F1D] opacity-0 shadow-sm backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                  <figcaption className="p-6 bg-white">
                    <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#C17B70]">
                      {item.category}
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-normal text-[#231F1D]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E635D]">
                      {item.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <ReservationsCtaSection />
      <InstagramFeedSection />

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setLightboxItem(null)}
              className="fixed inset-0 bg-[#231F1D]/85 backdrop-blur-sm"
            />

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl border border-[#E3CBAB]/40 bg-white shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxItem(null)}
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#231F1D] shadow-md transition-colors hover:text-[#C17B70]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative bg-[#231F1D] flex items-center justify-center max-h-[68vh]">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="max-h-[68vh] w-full object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrev();
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#231F1D] shadow-md transition-colors hover:text-[#C17B70]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNext();
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#231F1D] shadow-md transition-colors hover:text-[#C17B70]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white">
                <div>
                  <p className="eyebrow">{lightboxItem.category}</p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl text-[#231F1D]">
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#6E635D]">
                    {lightboxItem.caption}
                  </p>
                </div>
                <p className="shrink-0 text-xs font-medium tracking-[0.16em] uppercase text-[#6E635D]">
                  {currentIndex + 1} / {filteredItems.length}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
