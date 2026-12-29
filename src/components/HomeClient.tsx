"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroVideoBackground } from "./HeroVideoBackground";
import { WellnessFeaturesSection } from "./WellnessFeaturesSection";
import { MembershipPlansSection } from "./MembershipPlansSection";
import { SpaceGallerySection } from "./SpaceGallerySection";
import { GuestStoriesSection } from "./GuestStoriesSection";
import { ReservationsCtaSection } from "./ReservationsCtaSection";
import { FadeUp, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import { getFeaturedServices } from "@/data/services";

const EXPERT_BULLETS = [
  "Treat yourself to the most relaxing hour of your life!",
  "Tailored therapies shaped around your skin's unique needs",
  "Organic botanical actives & cold-pressed mineral oils",
];

export function HomeClient() {
  const featuredServices = getFeaturedServices();

  return (
    <>
      {/* 1. Seamless YouTube Video Hero */}
      <HeroVideoBackground />

      {/* 2. Our Story */}
      <section className="bg-white py-20 md:py-28">
        <div className="rivona-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <FadeUp className="lg:col-span-6 space-y-6">
              <p className="eyebrow">Our Story</p>
              <h2 className="font-display text-4xl sm:text-5xl font-normal text-[#231F1D] leading-[1.12]">
                Welcome to the Home of{" "}
                <span className="italic text-[#C17B70]">
                  Tranquility, Relaxation and Respite.
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#6E635D] leading-relaxed">
                Rivona The House Of Wellness is a quiet urban sanctuary built on a
                single belief â€” the body heals best when nurtured by what the
                earth provides. Mineral clays, botanical herbs, and cold-pressed
                essential oils, tailored to your body in the first five minutes
                of your visit.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#E3CBAB] bg-[#FBF8F4] px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#231F1D] transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
                >
                  <span>Discover Our Philosophy</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </FadeUp>

            <FadeUp delay={0.12} className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-7 overflow-hidden rounded-3xl border border-[#EFE6DA] bg-[#FBF8F4] aspect-[4/5] group">
                  <img
                    src="/images/reception-interior.jpg"
                    alt="Rivona The House Of Wellness warm backlit stone reception desk"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="col-span-5 space-y-4">
                  <div className="overflow-hidden rounded-3xl border border-[#EFE6DA] bg-[#FBF8F4] aspect-square group">
                    <img
                      src="/images/wellness-shelves.jpg"
                      alt="Botanical oils and natural mineral formulations at Rivona"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="rounded-3xl border border-[#EFE6DA] bg-[#FBF8F4] p-5">
                    <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#C17B70]">
                      Shiv Dharati Wellness
                    </p>
                    <p className="mt-2 font-display text-xl italic text-[#231F1D] leading-snug">
                      Earth-inspired botanical rituals tailored to your pace.
                    </p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 2.5 Our Features (7-Chakras & Repeat Clients) */}
      <WellnessFeaturesSection />

      {/* 3. Featured Services Showcase Grid (Top 5 Experiences) */}
      <section className="bg-white py-20 md:py-28 border-t border-[#EFE6DA]">
        <div className="rivona-container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
            <FadeUp>
              <p className="eyebrow">Signature Experiences</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#231F1D] leading-[1.12]">
                Curated Rituals for{" "}
                <span className="italic text-[#C17B70]">Body &amp; Stillness</span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#C17B70] px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-white transition-all duration-300 hover:bg-[#A8645A]"
              >
                <span>Explore All Experiences</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </FadeUp>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {featuredServices.map((service, index) => {
              const spanClass =
                index < 2 ? "md:col-span-3" : "md:col-span-2";
              const aspectClass =
                index < 2 ? "aspect-[16/10]" : "aspect-[4/3]";

              return (
                <StaggerItem key={service.slug} className={spanClass}>
                  <Link
                    href={`/services?service=${service.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#EFE6DA] bg-[#FBF8F4]/75 transition-all duration-300 hover:border-[#E3CBAB] hover:bg-white hover:shadow-[0_18px_45px_rgba(35,31,29,0.06)]"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#FBF8F4] ${aspectClass}`}
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <h3 className="font-display text-2xl sm:text-[1.75rem] font-normal text-[#231F1D] group-hover:text-[#C17B70] transition-colors">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-xs font-medium tracking-[0.06em] text-[#6E635D]">
                          {service.priceSummary}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#EFE6DA] flex items-center justify-between">
                        <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#C17B70]">
                          View More
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#C17B70] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. Experts (Split Editorial Section) */}
      <section className="bg-white py-20 md:py-28 border-t border-[#EFE6DA]">
        <div className="rivona-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <FadeUp className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative overflow-hidden rounded-[2rem] border border-[#EFE6DA] bg-[#FBF8F4] aspect-[4/4] group">
                <img
                  src="/images/sculpted-ceiling-suite.jpg"
                  alt="Skin care and relaxation sanctuary suite at Rivona The House Of Wellness"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute bottom-4 left-4 rounded-full border border-[#EFE6DA] bg-white/90 backdrop-blur-md px-4 py-1.5 shadow-xs">
                  <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#C17B70]">
                    Botanical Precision Â· Trace Minerals &amp; Oils
                  </p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.12} className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <p className="eyebrow">WE ARE EXPERTS</p>
              <h2 className="font-display text-4xl sm:text-5xl font-normal text-[#231F1D] leading-[1.12]">
                Skin care procedures and relaxing massage
              </h2>
              <p className="text-base sm:text-lg text-[#6E635D] leading-relaxed">
                We offer a variety of facial services to suit your individual
                skin care needs. Our estheticians use only the finest botanical
                formulations based on trace minerals, essential oils, and organic
                plant extracts.
              </p>

              <ul className="space-y-3.5 pt-2">
                {EXPERT_BULLETS.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#231F1D]"
                  >
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#C17B70]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#C17B70] px-7 py-3.5 text-xs font-medium tracking-[0.15em] uppercase text-white transition-all duration-300 hover:bg-[#A8645A]"
                >
                  <span>Explore Treatments</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 5. Spa Membership Plans */}
      <MembershipPlansSection />

      {/* 6. The Space */}
      <SpaceGallerySection />

      {/* 7. Guest Stories */}
      <GuestStoriesSection />

      {/* 8. Reservations CTA */}
      <ReservationsCtaSection />
    </>
  );
}
