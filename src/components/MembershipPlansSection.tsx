"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { MEMBERSHIP_PLANS } from "@/lib/site";
import { FadeUp, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function MembershipPlansSection() {
  return (
    <section className="bg-[#FBF8F4] py-20 md:py-28 border-t border-[#EFE6DA]">
      <div className="rivona-container">
        <FadeUp className="max-w-2xl mx-auto text-center mb-14 md:mb-18">
          <p className="eyebrow">SPA MEMBERSHIP PLANS</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#231F1D] leading-[1.12]">
            Exclusive Wellness Memberships
          </h2>
          <p className="mt-4 text-base text-[#6E635D] leading-relaxed">
            Turn your spa visits into a dedicated rhythm of relaxation. Enjoy
            elevated wallet credits, complimentary bonus sessions, and exclusive
            member privileges.
          </p>
        </FadeUp>

        <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const isPopular = Boolean(plan.popular);
            return (
              <StaggerItem key={plan.id} className="flex">
                <div
                  className={`relative flex w-full flex-col justify-between rounded-3xl p-8 sm:p-9 transition-all duration-300 ${
                    isPopular
                      ? "bg-white border-2 border-[#C17B70] shadow-[0_20px_50px_rgba(193,123,112,0.12)]"
                      : "bg-white border border-[#EFE6DA] hover:border-[#E3CBAB] shadow-[0_10px_30px_rgba(35,31,29,0.03)]"
                  }`}
                >
                  {isPopular && (
                    <span className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-[#C17B70] px-4 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-white shadow-sm">
                      <Sparkles className="h-3 w-3" />
                      MOST POPULAR
                    </span>
                  )}

                  <div>
                    <div className="pb-6 border-b border-[#EFE6DA]">
                      <h3 className="font-display text-3xl font-normal text-[#231F1D]">
                        {plan.name}
                      </h3>
                      <p className="mt-3 font-display text-2xl sm:text-3xl font-medium text-[#231F1D]">
                        {plan.investment}
                      </p>
                      <span className="mt-3 inline-block rounded-full border border-[#E3CBAB] bg-[#FBF8F4] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C17B70]">
                        {plan.walletCredit}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3.5">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-[#6E635D]"
                        >
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#C17B70]" />
                          <span className="leading-snug text-[#231F1D]">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9 pt-2">
                    <Link
                      href="/contact"
                      className={`group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase transition-all duration-300 ${
                        isPopular
                          ? "bg-[#C17B70] text-white hover:bg-[#A8645A] shadow-sm"
                          : "border border-[#E3CBAB] bg-[#FBF8F4] text-[#231F1D] hover:border-[#C17B70] hover:bg-[#C17B70] hover:text-white"
                      }`}
                    >
                      <span>Enquire Membership</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
