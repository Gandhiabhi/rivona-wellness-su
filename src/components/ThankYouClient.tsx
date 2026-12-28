"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Mail, Phone } from "lucide-react";
import { SITE_CONFIG, pushGtmEvent } from "@/lib/site";
import { InstagramFeedSection } from "./InstagramFeedSection";
import { FadeUp } from "./MotionPrimitives";

export function ThankYouClient() {
  const firedRef = useRef(false);

  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;
    pushGtmEvent("form_submission_success", {
      page: "/thank-you",
    });
  }, []);

  return (
    <>
      <section className="bg-[#FBF8F4] pt-40 pb-20 md:pt-48 md:pb-28 border-b border-[#EFE6DA]">
        <div className="rivona-container max-w-3xl text-center">
          <FadeUp className="space-y-6">
            <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#E3CBAB] bg-white text-[#C17B70] shadow-xs">
              <CheckCircle2 className="h-7 w-7" />
            </div>

            <p className="eyebrow">RESERVATION REQUEST RECEIVED</p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#231F1D] leading-[1.1]">
              Thank You for Your Visit Request
            </h1>

            <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#6E635D] leading-relaxed">
              We have received your details. Our spa concierge will contact you
              shortly to confirm your session, verify your preferred time slot,
              and answer any questions.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/"
                className="rounded-full bg-[#C17B70] px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#A8645A]"
              >
                Return to Home
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-[#E3CBAB] bg-white px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#231F1D] transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
              >
                Explore Experiences
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-[#E3CBAB] bg-white px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#6E635D] transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
              >
                Submit Another Request
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Direct Assistance Block */}
      <section className="bg-white py-20 md:py-24">
        <div className="rivona-container max-w-4xl">
          <FadeUp className="rounded-[2rem] border border-[#EFE6DA] bg-[#FBF8F4] p-8 sm:p-12">
            <div className="text-center max-w-xl mx-auto mb-10">
              <p className="eyebrow">DIRECT ASSISTANCE</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-normal text-[#231F1D]">
                Need immediate assistance?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#6E635D] leading-relaxed">
                If you require a same-day appointment or have urgent inquiries,
                please call or message our spa desk directly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="rounded-2xl border border-[#EFE6DA] bg-white p-6 text-center transition-colors hover:border-[#C17B70]"
              >
                <span className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3CBAB] bg-[#FBF8F4] text-[#C17B70]">
                  <Phone className="h-4 w-4" />
                </span>
                <p className="mt-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#6E635D]">
                  Call Concierge
                </p>
                <p className="mt-1 font-display text-xl text-[#231F1D]">
                  {SITE_CONFIG.phone}
                </p>
              </a>

              <a
                href={SITE_CONFIG.emailHref}
                className="rounded-2xl border border-[#EFE6DA] bg-white p-6 text-center transition-colors hover:border-[#C17B70]"
              >
                <span className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3CBAB] bg-[#FBF8F4] text-[#C17B70]">
                  <Mail className="h-4 w-4" />
                </span>
                <p className="mt-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#6E635D]">
                  Email Support
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#231F1D] break-all">
                  {SITE_CONFIG.email}
                </p>
              </a>

              <div className="rounded-2xl border border-[#EFE6DA] bg-white p-6 text-center">
                <span className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3CBAB] bg-[#FBF8F4] text-[#C17B70]">
                  <Clock className="h-4 w-4" />
                </span>
                <p className="mt-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#6E635D]">
                  Operating Hours
                </p>
                <p className="mt-1 text-sm text-[#231F1D]">
                  {SITE_CONFIG.hours}
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <InstagramFeedSection />
    </>
  );
}
