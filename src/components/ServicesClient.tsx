"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Coffee, Sparkles, X } from "lucide-react";
import {
  SERVICE_CATEGORIES,
  SPA_SERVICES,
  getServiceBySlug,
  getServicesByCategory,
  type ServiceCategory,
  type SpaService,
} from "@/data/services";
import { MembershipPlansSection } from "./MembershipPlansSection";
import { ReservationsCtaSection } from "./ReservationsCtaSection";
import { InstagramFeedSection } from "./InstagramFeedSection";
import { EDITORIAL_EASE, FadeUp } from "./MotionPrimitives";

function normalizeCategoryParam(raw: string | null): ServiceCategory {
  if (!raw) return "BASIC THERAPY";
  const upper = raw.trim().toUpperCase();
  const match = SERVICE_CATEGORIES.find((c) => c === upper);
  return match ?? "BASIC THERAPY";
}

export function ServicesClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const prefersReduced = useReducedMotion();

  const categoryParam = searchParams.get("category");
  const serviceParam = searchParams.get("service");

  const [activeCategory, setActiveCategory] = useState<ServiceCategory>(() => {
    if (serviceParam) {
      const found = getServiceBySlug(serviceParam);
      if (found) return found.category;
    }
    return normalizeCategoryParam(categoryParam);
  });

  const [selectedService, setSelectedService] = useState<SpaService | null>(
    () => (serviceParam ? getServiceBySlug(serviceParam) ?? null : null)
  );

  // Sync URL query params -> state
  useEffect(() => {
    if (serviceParam) {
      const found = getServiceBySlug(serviceParam);
      if (found) {
        setActiveCategory(found.category);
        setSelectedService(found);
        return;
      }
    }
    if (categoryParam) {
      setActiveCategory(normalizeCategoryParam(categoryParam));
    }
  }, [categoryParam, serviceParam]);

  // Close modal on Escape and lock body scroll when modal open
  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleCloseModal();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  const visibleServices = useMemo(
    () => getServicesByCategory(activeCategory),
    [activeCategory]
  );

  const handleCategoryChange = (cat: ServiceCategory) => {
    setActiveCategory(cat);
    const params = new URLSearchParams();
    params.set("category", cat);
    router.replace(`/services?${params.toString()}`, { scroll: false });
  };

  const handleOpenModal = (service: SpaService) => {
    setSelectedService(service);
    const params = new URLSearchParams();
    params.set("category", service.category);
    params.set("service", service.slug);
    router.replace(`/services?${params.toString()}`, { scroll: false });
  };

  const handleCloseModal = () => {
    setSelectedService(null);
    const params = new URLSearchParams();
    params.set("category", activeCategory);
    router.replace(`/services?${params.toString()}`, { scroll: false });
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-[#FBF8F4] pt-36 pb-16 md:pt-44 md:pb-24 border-b border-[#EFE6DA]">
        <div className="rivona-container">
          <FadeUp className="max-w-3xl space-y-5">
            <p className="eyebrow">CURATED RITUALS</p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-normal text-[#231F1D] leading-[1.08]">
              Experiences with{" "}
              <span className="italic text-[#C17B70]">Purpose</span>
            </h1>
            <p className="text-base sm:text-lg text-[#6E635D] leading-relaxed">
              Every ritual at Rivona The House Of Wellness is thoughtfully designed
              to restore balance, quiet the mind, and awaken the senses.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Category Filter & Service Cards */}
      <section className="bg-white py-20 md:py-28">
        <div className="rivona-container">
          <FadeUp className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <p className="eyebrow">THERAPY CATEGORIES</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#231F1D] leading-[1.12]">
              Choose Your Healing Journey
            </h2>
          </FadeUp>

          {/* Animated Sliding Pill Tabs */}
          <div className="flex justify-center mb-12 md:mb-16">
            <div
              role="tablist"
              aria-label="Therapy Categories"
              className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-[#EFE6DA] bg-[#FBF8F4] p-1.5"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const count = SPA_SERVICES.filter(
                  (s) => s.category === category
                ).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`relative rounded-full px-5 py-2.5 text-[11px] sm:text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-[#6E635D] hover:text-[#231F1D]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="servicesCategoryPill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-[#C17B70] shadow-xs"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <span>{category}</span>
                      <span
                        className={`text-[10px] ${
                          isActive ? "text-white/80" : "text-[#C17B70]"
                        }`}
                      >
                        ({count})
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Services Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {visibleServices.map((service) => (
                <article
                  key={service.slug}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#EFE6DA] bg-white transition-all duration-300 hover:border-[#E3CBAB] hover:shadow-[0_18px_45px_rgba(35,31,29,0.06)]"
                >
                  <div
                    onClick={() => handleOpenModal(service)}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#FBF8F4] cursor-pointer"
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="rivona-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="font-display text-2xl sm:text-[1.75rem] font-normal text-[#231F1D]">
                        {service.title}
                      </h3>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {service.rates.map((rate) => (
                          <span
                            key={rate.label}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#EFE6DA] bg-[#FBF8F4] px-3 py-1 text-xs font-medium text-[#231F1D]"
                          >
                            <span className="text-[#6E635D]">{rate.label}:</span>
                            <span className="text-[#C17B70] font-semibold">
                              {rate.price}
                            </span>
                          </span>
                        ))}
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#6E635D]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#EFE6DA] flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleOpenModal(service)}
                        className="flex-1 rounded-full border border-[#E3CBAB] bg-[#FBF8F4] px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#231F1D] transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
                      >
                        Explore
                      </button>
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#C17B70] px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#A8645A]"
                      >
                        <span>Reserve</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Membership Plans */}
      <MembershipPlansSection />

      {/* Reservations CTA */}
      <ReservationsCtaSection />

      {/* Instagram Feed */}
      <InstagramFeedSection />

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-[#231F1D]/60 backdrop-blur-xs"
            />

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-[2rem] border border-[#EFE6DA] bg-white shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close therapy details"
                onClick={handleCloseModal}
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EFE6DA] bg-white/95 text-[#231F1D] shadow-sm transition-colors hover:border-[#C17B70] hover:text-[#C17B70]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col">
                <div className="relative w-full aspect-[16/10] max-h-[340px] overflow-hidden bg-[#FBF8F4]">
                  <img
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="rivona-photo h-full w-full object-cover object-center"
                  />
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div>
                    <p className="eyebrow">THERAPY DETAILS</p>
                    <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                      <h2
                        id="service-modal-title"
                        className="font-display text-3xl sm:text-4xl font-normal text-[#231F1D]"
                      >
                        {selectedService.title}
                      </h2>
                      <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#6E635D]">
                        {selectedService.category}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-[#6E635D]">
                    {selectedService.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-[#EFE6DA]">
                    {/* Available Sessions & Rates */}
                    <div className="space-y-3">
                      <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#231F1D]">
                        Available Sessions &amp; Rates
                      </p>
                      <div className="space-y-2.5">
                        {selectedService.rates.map((rate) => (
                          <div
                            key={rate.label}
                            className="rounded-2xl border border-[#EFE6DA] bg-[#FBF8F4] px-4 py-2.5 flex items-center justify-between"
                          >
                            <span className="text-xs font-medium text-[#6E635D]">
                              {rate.label}
                            </span>
                            <span className="font-display text-xl font-semibold text-[#C17B70]">
                              {rate.price}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Key Highlights */}
                    <div className="space-y-3">
                      <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#231F1D]">
                        Key Highlights
                      </p>
                      <ul className="space-y-2">
                        {selectedService.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm text-[#231F1D]"
                          >
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[#C17B70]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tea Note */}
                  <div className="rounded-2xl border border-[#E3CBAB] bg-[#FBF8F4] px-4 py-3 flex items-center gap-3 text-xs text-[#6E635D]">
                    <Coffee className="h-4 w-4 shrink-0 text-[#C17B70]" />
                    <span>
                      Includes complimentary herbal tea session after therapy.
                    </span>
                  </div>

                  <div className="pt-1">
                    <Link
                      href={`/contact?service=${selectedService.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C17B70] px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase text-white transition-colors hover:bg-[#A8645A]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Reserve Your Experience</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
