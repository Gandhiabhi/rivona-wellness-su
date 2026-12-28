import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { InstagramFeedSection } from "@/components/InstagramFeedSection";

export default function NotFound() {
  return (
    <>
      <section className="bg-white pt-44 pb-24 md:pt-52 md:pb-32">
        <div className="rivona-container max-w-2xl text-center space-y-6">
          <p className="eyebrow">404 · SANCTUARY PAUSE</p>
          <h1 className="font-display text-5xl sm:text-6xl font-normal text-[#231F1D] leading-[1.08]">
            This Quiet Room{" "}
            <span className="italic text-[#C17B70]">Doesn&apos;t Exist</span>
          </h1>
          <p className="text-base sm:text-lg text-[#6E635D] leading-relaxed">
            The page you&apos;re looking for may have moved or taken a gentle
            detour. Let us guide you back to the sanctuary.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#C17B70] px-7 py-3.5 text-xs font-medium tracking-[0.15em] uppercase text-white transition-colors hover:bg-[#A8645A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Home</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[#E3CBAB] bg-[#FBF8F4] px-7 py-3.5 text-xs font-medium tracking-[0.15em] uppercase text-[#231F1D] transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C17B70]" />
              <span>Explore Experiences</span>
            </Link>
          </div>
        </div>
      </section>

      <InstagramFeedSection />
    </>
  );
}
