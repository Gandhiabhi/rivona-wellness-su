"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SPACE_TILES } from "@/lib/site";
import { FadeUp, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function SpaceGallerySection() {
  return (
    <section className="bg-white py-20 md:py-28 border-t border-[#EADCD6]">
      <div className="rivona-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <FadeUp>
            <p className="eyebrow">The Space</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#231F1D] leading-[1.12]">
              Six rooms.{" "}
              <span className="italic text-[#C17B70]">One long exhale.</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.1}>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 rounded-full border border-[#EADCD6] bg-[#FAF5F2] px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#231F1D] transition-all duration-300 hover:border-[#C17B70] hover:text-[#C17B70]"
            >
              <span>Tour the Sanctuary</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </FadeUp>
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {SPACE_TILES.map((tile) => (
            <StaggerItem key={tile.id} className={tile.gridClass}>
              <Link
                href="/gallery"
                className="group relative block h-full w-full overflow-hidden rounded-3xl border border-[#EADCD6] bg-[#FAF5F2]"
              >
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="lazy"
                  className="rivona-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#231F1D]/60 via-[#231F1D]/20 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-between gap-2.5">
                  <div className="min-w-0">
                    <p className="text-[9px] tracking-[0.2em] uppercase text-[#E3CBAB]">
                      Sanctuary Room
                    </p>
                    <h3 className="mt-0.5 font-display text-base sm:text-lg font-normal text-white leading-tight truncate">
                      {tile.title}
                    </h3>
                  </div>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-xs transition-all duration-300 group-hover:bg-[#C17B70] group-hover:border-[#C17B70]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
