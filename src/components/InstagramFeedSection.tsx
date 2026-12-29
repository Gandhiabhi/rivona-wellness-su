"use client";

import React from "react";
import { Instagram, ArrowUpRight } from "lucide-react";
import { INSTAGRAM_STRIP_IMAGES, SITE_CONFIG } from "@/lib/site";
import { FadeUp } from "./MotionPrimitives";

export function InstagramFeedSection() {
  return (
    <section className="bg-white py-16 md:py-20 border-t border-[#EFE6DA]">
      <div className="rivona-container">
        <FadeUp className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3CBAB] bg-[#FBF8F4] text-[#C17B70]">
              <Instagram className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#6E635D]">
                Follow us:
              </p>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-2xl text-[#231F1D] transition-colors hover:text-[#C17B70]"
              >
                {SITE_CONFIG.social.instagramHandle}
              </a>
            </div>
          </div>

          <a
            href={SITE_CONFIG.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#E3CBAB] bg-[#FBF8F4] px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#231F1D] transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
          >
            <span>Open Instagram</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </FadeUp>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_STRIP_IMAGES.map((item) => (
            <a
              key={item.src}
              href={SITE_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl border border-[#EFE6DA] bg-[#FBF8F4]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="rivona-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-[#231F1D]/0 transition-colors duration-300 group-hover:bg-[#231F1D]/20" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
