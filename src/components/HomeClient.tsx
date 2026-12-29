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
import { getServiceBySlug, type SpaService } from "@/data/services";

const HOME_SIGNATURE_SLUGS = [
  "deep-tissue-massage",
  "traditional-thai-massage",
  "aromatherapy-massage",
];

export function HomeClient() {
  const signatureServices = HOME_SIGNATURE_SLUGS.map((slug) =>
    getServiceBySlug(slug)
  ).filter((s): s is SpaService => Boolean(s));

  return (
    <>
      {/* 1. Seamless YouTube Video Hero */}
      <HeroVideoBackground />

      {/* 2. Our Story (Clean, Uncluttered Split) */}
      <section className="bg-white py-20 md:py-28">
        <div className="rivona-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <FadeUp className="lg:col-span-6 space-y-6">
              <p className="eyebrow">Our Story</p>
              <h2 className="font-display text-4xl sm:text-5xl font-normal text-[#231F1D] leading-[1.12]">
                A Quiet Urban Sanctuary for{" "}
                <span className="italic text-[#C17B70]">
                  Deep Rest &amp; Renewal.
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#6E635D] leading-relaxed">
                Rivona The House Of Wellness is built on a simple belief — the
                body heals best when unhurried, guided by warm botanical oils
                and tailored massage rituals from your very first minute.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#EADCD6] bg-[#FAF5F2] px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#231F1D] transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
                >
                  <span>Discover Our Philosophy</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </FadeUp>

            <FadeUp delay={0.12} className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-[#EADCD6] bg-[#FAF5F2] aspect-[16/11] group shadow-[0_18px_45px_rgba(35,31,29,0.05)]">
                <img
                  src="/images/reception-interior.jpg"
                  alt="Rivona The House Of Wellness backlit stone reception sanctuary"
                  className="rivona-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 3. Our Features (7-Chakras & 97% Repeat Clients) */}
      <WellnessFeaturesSection />

      {/* 4. Signature Experiences (Clean 3-Card Row) */}
      <section className="bg-white py-20 md:py-28 border-t border-[#EADCD6]">
        <div className="rivona-container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-14">
            <FadeUp>
              <p className="eyebrow">Signature Experiences</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#231F1D] leading-[1.12]">
                Curated Massage{" "}
                <span className="italic text-[#C17B70]">Rituals</span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#C17B70] px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-white transition-all duration-300 hover:bg-[#A8645A]"
              >
                <span>Explore All 26 Experiences</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </FadeUp>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {signatureServices.map((service) => (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services?service=${service.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#EADCD6] bg-[#FAF5F2]/60 transition-all duration-300 hover:border-[#C17B70]/50 hover:bg-white hover:shadow-[0_18px_45px_rgba(35,31,29,0.06)]"
                >
                  <div className="relative w-full overflow-hidden bg-[#FAF5F2] aspect-[4/3]">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="rivona-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-2xl font-normal text-[#231F1D] group-hover:text-[#C17B70] transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-xs font-medium tracking-[0.06em] text-[#6E635D]">
                        {service.priceSummary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EADCD6] flex items-center justify-between">
                      <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#C17B70]">
                        View More
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#C17B70] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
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
